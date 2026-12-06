import React from 'react';

const FAQS = [
  ['What 3D file formats can I upload to Imaginity?', 'Upload .STL (binary or ASCII) for a live interactive 360° 3D preview with exact dimensions, or upload .BLEND Blender files for our studio to inspect and finalize with you on Instagram DM.'],
  ['Which materials and print precision do you offer?', 'Calibrated CoreXY FDM (Matte PLA+, Silk PLA, PETG, CF-PETG at 0.12mm–0.20mm up to 256×256×256 mm) and 8K SLA resin (0.03mm) for fine miniatures and prototypes.'],
  ['Do you deliver 3D prints PAN India?', 'Yes. Imaginity ships PAN India with protective packaging and tracked delivery to Mumbai, Delhi-NCR, Bengaluru, Hyderabad, Pune, Chennai, and all serviceable pin codes.'],
  ['How do I request changes or finalize my uploaded 3D print?', 'Preview your model in the Upload .STL / .BLEND viewer, pick your material, add notes, and tap Reach Out on Instagram to copy your specs straight into @imaginity.3d DM.'],
];

export default function StudioFaq() {
  return (
    <section id="faq" aria-label="Frequently Asked Questions" className="py-12 sm:py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      <h2 className="text-2xl sm:text-4xl font-semibold th-text-on-primary mb-8">
        Custom 3D Printing <span className="font-serif italic font-normal rim-text-glow">Across India</span>
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {FAQS.map(([q, a], i) => (
          <details key={q} open={i === 0} className="rounded-2xl th-bg-deep border th-border p-5">
            <summary className="cursor-pointer font-semibold text-sm sm:text-base th-text-on-primary">{q}</summary>
            <p className="mt-3 text-xs sm:text-sm th-text-on-primary-muted leading-relaxed">{a}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
