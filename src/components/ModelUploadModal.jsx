import React, { useEffect, useRef, useState } from 'react';
import { BRAND_NAME, INSTAGRAM_DM_URL } from '../config';
import { formatBytes } from '../services/cloudinary';
import { copyToClipboard } from '../utils/clipboard';
import { useToast } from '../context/ToastContext';

function parseSTL(buffer) {
  const len = buffer.byteLength;
  if (len < 84) throw new Error('Invalid STL file');
  const dv = new DataView(buffer);
  const triCount = dv.getUint32(80, true);
  const isBinary = triCount > 0 && Math.abs(84 + triCount * 50 - len) <= 4;
  const tris = [];
  let minX = Infinity, minY = Infinity, minZ = Infinity;
  let maxX = -Infinity, maxY = -Infinity, maxZ = -Infinity;

  if (isBinary) {
    const stride = Math.max(1, Math.floor(triCount / 4500));
    for (let i = 0; i < triCount; i += stride) {
      const off = 84 + i * 50;
      if (off + 48 > len) break;
      const v1 = [dv.getFloat32(off + 12, true), dv.getFloat32(off + 16, true), dv.getFloat32(off + 20, true)];
      const v2 = [dv.getFloat32(off + 24, true), dv.getFloat32(off + 28, true), dv.getFloat32(off + 32, true)];
      const v3 = [dv.getFloat32(off + 36, true), dv.getFloat32(off + 40, true), dv.getFloat32(off + 44, true)];
      for (const v of [v1, v2, v3]) {
        minX = Math.min(minX, v[0]); maxX = Math.max(maxX, v[0]);
        minY = Math.min(minY, v[1]); maxY = Math.max(maxY, v[1]);
        minZ = Math.min(minZ, v[2]); maxZ = Math.max(maxZ, v[2]);
      }
      tris.push([v1, v2, v3]);
    }
    return { tris, total: triCount, bounds: { minX, maxX, minY, maxY, minZ, maxZ } };
  }

  const txt = new TextDecoder('utf-8').decode(buffer);
  const re = /vertex\s+([-+\d.eE]+)\s+([-+\d.eE]+)\s+([-+\d.eE]+)/g;
  const verts = [];
  let m;
  while ((m = re.exec(txt)) !== null) {
    const v = [parseFloat(m[1]), parseFloat(m[2]), parseFloat(m[3])];
    minX = Math.min(minX, v[0]); maxX = Math.max(maxX, v[0]);
    minY = Math.min(minY, v[1]); maxY = Math.max(maxY, v[1]);
    minZ = Math.min(minZ, v[2]); maxZ = Math.max(maxZ, v[2]);
    verts.push(v);
  }
  const total = Math.floor(verts.length / 3);
  if (!total) throw new Error('No triangles found in STL');
  const stride = Math.max(1, Math.floor(total / 4500));
  for (let i = 0; i < total; i += stride) tris.push([verts[i * 3], verts[i * 3 + 1], verts[i * 3 + 2]]);
  return { tris, total, bounds: { minX, maxX, minY, maxY, minZ, maxZ } };
}

function sampleCrystal() {
  const pts = [
    [0, 1.15, 0], [0.82, 0.28, 0], [0, 0.28, 0.82], [-0.82, 0.28, 0], [0, 0.28, -0.82],
    [0.62, -0.78, 0], [0, -0.78, 0.62], [-0.62, -0.78, 0], [0, -0.78, -0.62], [0, -1.05, 0],
  ];
  const faces = [
    [0,1,2],[0,2,3],[0,3,4],[0,4,1],
    [1,5,6],[1,6,2],[2,6,7],[2,7,3],[3,7,8],[3,8,4],[4,8,5],[4,5,1],
    [9,6,5],[9,7,6],[9,8,7],[9,5,8],
  ];
  return faces.map(([a, b, c]) => [pts[a], pts[b], pts[c]]);
}

export default function ModelUploadModal({ isOpen, onClose }) {
  const canvasRef = useRef(null);
  const inputRef = useRef(null);
  const dragRef = useRef({ active: false, x: 0, y: 0 });
  const { addToast } = useToast();

  const [mesh, setMesh] = useState([]);
  const [meta, setMeta] = useState({ name: '', type: '', size: 0, dims: null, triText: '', blendVer: '' });
  const [rot, setRot] = useState({ x: -0.45, y: 0.65 });
  const [zoom, setZoom] = useState(1);
  const [wireframe, setWireframe] = useState(false);
  const [material, setMaterial] = useState('Matte PLA+ (0.16mm Precision)');
  const [notes, setNotes] = useState('');

  useEffect(() => {
    if (!isOpen || !canvasRef.current) return;
    const canvas = canvasRef.current;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const w = canvas.clientWidth || 440;
    const h = canvas.clientHeight || 340;
    canvas.width = Math.round(w * dpr);
    canvas.height = Math.round(h * dpr);
    const ctx = canvas.getContext('2d');
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, w, h);
    if (!mesh.length) return;

    const cosY = Math.cos(rot.y), sinY = Math.sin(rot.y);
    const cosX = Math.cos(rot.x), sinX = Math.sin(rot.x);
    const fov = Math.min(w, h) * 0.44 * zoom;
    const cx = w / 2, cy = h / 2 + 8;

    const projected = mesh.map((tri) => {
      const r = tri.map(([x, y, z]) => {
        const x1 = x * cosY - z * sinY, z1 = x * sinY + z * cosY;
        return [x1, y * cosX - z1 * sinX, y * sinX + z1 * cosX];
      });
      const ux = r[1][0] - r[0][0], uy = r[1][1] - r[0][1], uz = r[1][2] - r[0][2];
      const vx = r[2][0] - r[0][0], vy = r[2][1] - r[0][1], vz = r[2][2] - r[0][2];
      const nx = uy * vz - uz * vy, ny = uz * vx - ux * vz, nz = ux * vy - uy * vx;
      const nLen = Math.hypot(nx, ny, nz) || 1;
      const light = Math.max(0.18, Math.min(1, Math.abs((nx * 0.35 + ny * 0.65 + nz * 0.68) / nLen)));
      const pts2d = r.map(([x, y, z]) => { const p = 3.6 / (3.6 - z); return [cx + x * fov * p, cy - y * fov * p]; });
      return { pts2d, zAvg: (r[0][2] + r[1][2] + r[2][2]) / 3, light };
    });

    projected.sort((a, b) => a.zAvg - b.zAvg);
    projected.forEach(({ pts2d, light }) => {
      ctx.beginPath();
      ctx.moveTo(pts2d[0][0], pts2d[0][1]);
      ctx.lineTo(pts2d[1][0], pts2d[1][1]);
      ctx.lineTo(pts2d[2][0], pts2d[2][1]);
      ctx.closePath();
      if (wireframe) {
        ctx.strokeStyle = `rgba(255,255,255,${(0.35 + light * 0.6).toFixed(2)})`;
        ctx.lineWidth = 0.85;
        ctx.stroke();
      } else {
        const s = Math.round(170 + light * 85);
        ctx.fillStyle = `rgb(${s},${s},${Math.min(255, s + 6)})`;
        ctx.fill();
        ctx.strokeStyle = 'rgba(0,0,0,0.18)';
        ctx.lineWidth = 0.55;
        ctx.stroke();
      }
    });
  }, [isOpen, mesh, rot, zoom, wireframe]);

  if (!isOpen) return null;

  const handleFile = async (file) => {
    if (!file) return;
    const ext = file.name.split('.').pop().toLowerCase();
    if (ext !== 'stl' && ext !== 'blend') { addToast('Upload a .STL or .BLEND file', 'error'); return; }
    if (ext === 'blend') {
      let ver = 'Blender Project File';
      try {
        const head = new TextDecoder('ascii').decode(await file.slice(0, 16).arrayBuffer());
        const m = head.match(/BLENDER[_-][vV](\d)(\d{2})/);
        if (m) ver = `Blender v${m[1]}.${m[2]} Scene`;
      } catch {}
      setMesh([]);
      setMeta({ name: file.name, type: 'BLEND', size: file.size, dims: null, triText: ver, blendVer: ver });
      addToast(`Loaded ${file.name}`, 'success');
      return;
    }
    try {
      const parsed = parseSTL(await file.arrayBuffer());
      const { minX, maxX, minY, maxY, minZ, maxZ } = parsed.bounds;
      const cx = (minX + maxX) / 2, cy = (minY + maxY) / 2, cz = (minZ + maxZ) / 2;
      const dx = maxX - minX, dy = maxY - minY, dz = maxZ - minZ;
      const sc = 2 / Math.max(dx, dy, dz, 0.001);
      setMesh(parsed.tris.map((t) => t.map((v) => [(v[0] - cx) * sc, (v[2] - cz) * sc, (v[1] - cy) * sc])));
      setMeta({ name: file.name, type: 'STL', size: file.size, dims: { x: dx, y: dy, z: dz }, triText: `${parsed.total.toLocaleString('en-IN')} tris`, blendVer: '' });
      setZoom(1);
      addToast(`3D preview ready for ${file.name}`, 'success');
    } catch (e) {
      addToast(e.message || 'Could not parse STL', 'error');
    }
  };

  const handleInsta = async () => {
    const summary = meta.name
      ? `Model: ${meta.name} (${meta.type}, ${formatBytes(meta.size)})${meta.dims ? ` · Size: ${meta.dims.x.toFixed(0)}×${meta.dims.y.toFixed(0)}×${meta.dims.z.toFixed(0)} mm` : ''}`
      : 'Custom 3D Model (.STL / .BLEND)';
    await copyToClipboard(`Hi ${BRAND_NAME}! I'd like to finalize/modify a 3D print.\n${summary}\nPreferred Material: ${material}${notes ? `\nNotes: ${notes}` : ''}`);
    addToast('Model details copied! Paste & attach your file in our Instagram DM', 'success', 4000);
    window.open(INSTAGRAM_DM_URL, '_blank', 'noopener,noreferrer');
  };

  return (
    <div onClick={onClose} className="fixed inset-0 z-50 bg-black/75 flex items-center justify-center p-4 overflow-y-auto">
      <div onClick={(e) => e.stopPropagation()} className="studio-card relative w-full max-w-4xl rounded-3xl overflow-hidden grid grid-cols-1 lg:grid-cols-12">
        <button type="button" onClick={onClose} className="absolute top-3.5 right-3.5 z-20 w-9 h-9 rounded-xl th-bg-deep th-text-on-primary font-bold">×</button>
        <div className="lg:col-span-7 th-bg-deep p-5 flex flex-col justify-between">
          <div className="chamber-glass relative w-full h-72 sm:h-96 rounded-2xl overflow-hidden th-bg-primary border th-border">
            <div className="absolute inset-0 blueprint-grid opacity-70 pointer-events-none" />
            <canvas
              ref={canvasRef}
              onMouseDown={(e) => { dragRef.current = { active: true, x: e.clientX, y: e.clientY }; }}
              onMouseMove={(e) => {
                if (!dragRef.current.active || !mesh.length) return;
                const dx = e.clientX - dragRef.current.x, dy = e.clientY - dragRef.current.y;
                dragRef.current = { active: true, x: e.clientX, y: e.clientY };
                setRot((r) => ({ x: Math.max(-1.45, Math.min(1.45, r.x + dy * 0.01)), y: r.y + dx * 0.01 }));
              }}
              onMouseUp={() => { dragRef.current.active = false; }}
              onMouseLeave={() => { dragRef.current.active = false; }}
              className="relative z-10 w-full h-full cursor-grab active:cursor-grabbing block"
            />
            {!meta.name && (
              <div onClick={() => inputRef.current?.click()} className="absolute inset-0 z-20 flex flex-col items-center justify-center p-6 text-center cursor-pointer bg-black/15">
                <p className="text-sm sm:text-base font-bold th-text-on-primary">Drop your .STL or .BLEND file here</p>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    setMesh(sampleCrystal());
                    setMeta({ name: 'Imaginity-Crystal-Demo.stl', type: 'STL', size: 24600, dims: { x: 82, y: 82, z: 115 }, triText: '16 facets (Demo)', blendVer: '' });
                  }}
                  className="mt-4 px-4 py-2 rounded-xl th-bg-surface th-text-on-surface text-xs font-semibold shadow-md"
                >
                  Load Sample 3D Model
                </button>
              </div>
            )}
            {meta.type === 'BLEND' && (
              <div className="absolute inset-0 z-20 flex flex-col items-center justify-center p-6 text-center" style={{ background: 'var(--c-primary-deep)', opacity: 0.94 }}>
                <p className="text-base font-bold th-text-on-primary">{meta.name}</p>
                <p className="text-xs th-text-on-primary-muted mt-1">{meta.blendVer} · {formatBytes(meta.size)}</p>
                <p className="text-xs th-text-on-primary-muted mt-3 max-w-sm">Blender scenes are inspected &amp; sliced by our studio. Reach out on Instagram to share this file.</p>
              </div>
            )}
            {meta.name && (
              <div className="absolute top-3 left-3 z-20 flex items-center gap-1.5">
                <button type="button" onClick={() => setZoom((z) => Math.min(2.4, z + 0.2))} className="w-8 h-8 rounded-lg th-bg-surface th-text-on-surface font-bold text-sm">+</button>
                <button type="button" onClick={() => setZoom((z) => Math.max(0.45, z - 0.2))} className="w-8 h-8 rounded-lg th-bg-surface th-text-on-surface font-bold text-sm">−</button>
                <button type="button" onClick={() => setWireframe((w) => !w)} className="px-2.5 h-8 rounded-lg th-bg-surface th-text-on-surface text-[11px] font-bold">{wireframe ? 'Solid' : 'Wireframe'}</button>
                <button type="button" onClick={() => inputRef.current?.click()} className="px-2.5 h-8 rounded-lg th-bg-accent th-text-on-accent text-[11px] font-bold">Change File</button>
              </div>
            )}
          </div>
          <div className="mt-3 grid grid-cols-3 gap-2 text-center">
            <div className="rounded-xl bg-white/10 px-2.5 py-2"><p className="text-[10px] uppercase th-text-on-primary-muted">Dimensions</p><p className="text-xs font-bold th-text-on-primary">{meta.dims ? `${meta.dims.x.toFixed(0)}×${meta.dims.y.toFixed(0)}×${meta.dims.z.toFixed(0)} mm` : '—'}</p></div>
            <div className="rounded-xl bg-white/10 px-2.5 py-2"><p className="text-[10px] uppercase th-text-on-primary-muted">Geometry</p><p className="text-xs font-bold th-text-on-primary">{meta.triText || '—'}</p></div>
            <div className="rounded-xl bg-white/10 px-2.5 py-2"><p className="text-[10px] uppercase th-text-on-primary-muted">File Size</p><p className="text-xs font-bold th-text-on-primary">{meta.size ? formatBytes(meta.size) : '—'}</p></div>
          </div>
        </div>

        <div className="lg:col-span-5 p-6 sm:p-7 flex flex-col justify-between">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider th-text-accent">3D Model Uploader</span>
            <h3 className="text-xl sm:text-2xl font-bold th-text-on-surface mt-1">Preview &amp; Finalize Print</h3>
            <input ref={inputRef} type="file" accept=".stl,.blend" onChange={(e) => handleFile(e.target.files?.[0])} className="hidden" />
            <div className="mt-5 space-y-3.5">
              <div>
                <label className="block text-xs font-semibold uppercase th-text-on-surface-muted mb-1">Preferred Material</label>
                <select value={material} onChange={(e) => setMaterial(e.target.value)} className="w-full px-3.5 py-2.5 rounded-xl th-input text-sm">
                  <option>Matte PLA+ (0.16mm Precision)</option>
                  <option>Fine PLA+ (0.12mm Display Grade)</option>
                  <option>PETG / CF-PETG (Functional Strength)</option>
                  <option>8K SLA Photopolymer Resin (0.03mm)</option>
                </select>
              </div>
              <div>
                <label className="block text-xs font-semibold uppercase th-text-on-surface-muted mb-1">Requested Changes / Notes</label>
                <textarea rows={3} value={notes} onChange={(e) => setNotes(e.target.value)} placeholder="Scale, finish, color tweaks..." className="w-full px-3.5 py-2.5 rounded-xl th-input text-sm resize-none" />
              </div>
            </div>
          </div>
          <button type="button" onClick={handleInsta} className="sheen-btn mt-6 w-full py-3.5 px-5 rounded-2xl th-bg-accent th-text-on-accent font-semibold text-sm">
            Reach Out on Instagram
          </button>
        </div>
      </div>
    </div>
  );
}
