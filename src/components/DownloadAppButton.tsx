'use client';

import { useSyncExternalStore } from 'react';

const DOWNLOAD_URL = 'https://download.tinywatch.co.uk/Tinywatch-Setup.exe';

const noSubscription = () => () => {};

function canShowDownload() {
  // The desktop app adds this before the page's own scripts run
  if ('tinywatchDesktop' in window) return false;

  const { userAgent, maxTouchPoints } = navigator;
  if (/Android|iPhone|iPad|iPod|Mobile/i.test(userAgent)) return false;

  // iPads (and Android tablets in "desktop site" mode) pretend to be computers,
  // so rely on touch there. Windows laptops with touchscreens still count as PCs.
  return maxTouchPoints <= 1 || /Windows/i.test(userAgent);
}

export default function DownloadAppButton() {
  // Hidden in the server HTML and only added once the browser has been checked,
  // so it never flashes up inside the desktop app or on mobile
  const visible = useSyncExternalStore(noSubscription, canShowDownload, () => false);
  if (!visible) return null;

  return (
    <a
      href={DOWNLOAD_URL}
      aria-label="Download for Windows"
      title="Download for Windows"
      className="hidden items-center gap-2 whitespace-nowrap rounded-xl border border-yellow-500/20 bg-black/80 p-3 text-sm font-semibold text-gray-300 shadow-[0_4px_24px_rgba(0,0,0,0.5)] backdrop-blur-md transition-colors hover:border-yellow-400/60 hover:text-yellow-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-yellow-400 sm:flex lg:px-4"
    >
      <svg
        xmlns="http://www.w3.org/2000/svg"
        className="h-5 w-5 flex-shrink-0"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
        strokeWidth={1.8}
        aria-hidden="true"
      >
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 3.5v11.5m0 0l-4.5-4.5M12 15l4.5-4.5M4 16.5v2A2 2 0 006 20.5h12a2 2 0 002-2v-2" />
      </svg>
      <span className="hidden lg:inline">Download for Windows</span>
    </a>
  );
}
