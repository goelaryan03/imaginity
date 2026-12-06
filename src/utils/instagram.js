import { INSTAGRAM_DM_URL } from '../config';
import { copyToClipboard } from './clipboard';

/**
 * Copies a tailored DM message template to the clipboard, notifies the user,
 * and opens the studio Instagram DM link in a new tab.
 * Note: Instagram's ig.me/m/ URL scheme does not support pre-filling text or
 * attaching binary files via query parameters, so clipboard copy is used.
 */
export async function openInstagramDM({ message, addToast, toastText }) {
  const copied = await copyToClipboard(message);
  if (addToast) {
    addToast(
      copied
        ? toastText || 'Message copied! Paste it in our Instagram DM'
        : 'Opening Instagram DM...',
      copied ? 'success' : 'info',
      3800
    );
  }
  window.open(INSTAGRAM_DM_URL, '_blank', 'noopener,noreferrer');
}
