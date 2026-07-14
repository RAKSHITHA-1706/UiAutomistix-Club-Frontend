import React from 'react';

// Re-export everything from modern lucide-react
export * from 'lucide-react/dist/esm/lucide-react.mjs';

// Polyfill removed brand icons as plain React SVG components
// matching the exact lucide icon API (size, color, strokeWidth, className, etc.)
const iconDefaults = {
  size: 24,
  strokeWidth: 2,
  color: 'currentColor',
};

function createSvgIcon(paths) {
  return function LucideIcon({ size = 24, color = 'currentColor', strokeWidth = 2, className = '', ...props }) {
    return React.createElement(
      'svg',
      {
        xmlns: 'http://www.w3.org/2000/svg',
        width: size,
        height: size,
        viewBox: '0 0 24 24',
        fill: 'none',
        stroke: color,
        strokeWidth: strokeWidth,
        strokeLinecap: 'round',
        strokeLinejoin: 'round',
        className: `lucide ${className}`.trim(),
        ...props,
      },
      ...paths
    );
  };
}

export const Github = createSvgIcon([
  React.createElement('path', { key: '1', d: 'M15 22v-4a4.8 4.8 0 0 0-1-3.2c3 0 6-2 6-5.9 0-1.4-.5-2.5-1.5-3.4.1-.3.6-1.6-.1-3.4 0 0-1.2-.4-3.9 1.4a12.3 12.3 0 0 0-7 0C6 2.2 4.8 2.6 4.8 2.6c-.7 1.8-.2 3.1-.1 3.4-1 .9-1.5 2-1.5 3.4 0 4 3 5.9 6 5.9a4.6 4.6 0 0 0-1.3 3v4' }),
  React.createElement('path', { key: '2', d: 'M9 18c-4.5 1.5-5-2.5-7-3' }),
]);

export const Twitter = createSvgIcon([
  React.createElement('path', { key: '1', d: 'M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z' }),
]);

export const Linkedin = createSvgIcon([
  React.createElement('path', { key: '1', d: 'M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z' }),
  React.createElement('rect', { key: '2', width: '4', height: '12', x: '2', y: '9' }),
  React.createElement('circle', { key: '3', cx: '4', cy: '4', r: '2' }),
]);

export const Instagram = createSvgIcon([
  React.createElement('rect', { key: '1', width: '20', height: '20', x: '2', y: '2', rx: '5', ry: '5' }),
  React.createElement('path', { key: '2', d: 'M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z' }),
  React.createElement('line', { key: '3', x1: '17.5', x2: '17.51', y1: '6.5', y2: '6.5' }),
]);

export const Figma = createSvgIcon([
  React.createElement('path', { key: '1', d: 'M5 5.5A3.5 3.5 0 0 1 8.5 2H12v7H8.5A3.5 3.5 0 0 1 5 5.5z' }),
  React.createElement('path', { key: '2', d: 'M12 2h3.5a3.5 3.5 0 1 1 0 7H12V2z' }),
  React.createElement('path', { key: '3', d: 'M12 12.5a3.5 3.5 0 1 1 7 0 3.5 3.5 0 1 1-7 0z' }),
  React.createElement('path', { key: '4', d: 'M5 19.5A3.5 3.5 0 0 1 8.5 16H12v3.5a3.5 3.5 0 1 1-7 0z' }),
  React.createElement('path', { key: '5', d: 'M5 12.5A3.5 3.5 0 0 1 8.5 9H12v7H8.5A3.5 3.5 0 0 1 5 12.5z' }),
]);
