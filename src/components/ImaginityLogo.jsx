import React from 'react';

export default function ImaginityLogo({ size = 28 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 40 40" fill="none" aria-hidden="true">
      <path d="M16.5 3.5H23.5L22.2 7.2L20 10.2L17.8 7.2L16.5 3.5Z" fill="#141413" />
      <polygon points="20,10.6 22.3,12.9 20,15.2 17.7,12.9" fill="#FF5500" />
      <path
        d="M12.2 18.2C8.6 18.2 6.2 20.4 6.2 23.2C6.2 26 8.6 28.2 12.2 28.2C16 28.2 18.2 24.8 20 23.2C21.8 21.4 24 18.2 27.8 18.2C31.4 18.2 33.8 20.4 33.8 23.2C33.8 26 31.4 28.2 27.8 28.2C24 28.2 21.8 24.8 20 23.2"
        stroke="#141413"
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path d="M9.5 32.4C14.5 34.6 25.5 34.6 30.5 32.4" stroke="#FF5500" strokeWidth="2.1" strokeLinecap="round" />
      <path d="M13.5 35.6H26.5" stroke="#71717A" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}
