import { createDomElement, type Formatter } from '@slickgrid-universal/common';

import { Renderer } from '../renderer.js';

export function loadComponent<T = any>(containerElement: HTMLDivElement, htmlView: string, vmModule: any, bindings?: any): T | null {
  if (containerElement) {
    const renderer = new Renderer(containerElement);
    const viewModel = renderer.loadViewModel(vmModule);
    if (viewModel?.dispose) {
      window.onunload = viewModel.dispose; // dispose when leaving SPA
    }

    renderer.loadView(htmlView);
    if (viewModel?.attached && renderer.className) {
      const viewModelObj = {};
      viewModelObj[renderer.className] = viewModel;
      viewModel.attached();
      if (viewModel?.bind) {
        viewModel.bind(bindings);
      }
    }
    return viewModel;
  }
  return null;
}

export function randomNumber(min: number, max: number, floor = true) {
  const number = Math.random() * (max - min + 1) + min;
  return floor ? Math.floor(number) : number;
}

export function showToast(msg: string, type: 'danger' | 'info' | 'warning', time = 2000) {
  const div = document.createElement('div');
  div.setAttribute('popover', '');
  div.className = `notification is-light is-${type} is-small is-narrow toast`;
  div.style.display = 'block';
  div.style.position = 'absolute';
  div.style.zIndex = '999';
  div.textContent = msg;
  document.body.appendChild(div);

  // When popover is supported, use it to display the message.
  // Baseline 2024: https://developer.mozilla.org/en-US/docs/Web/API/HTMLElement/showPopover
  if (typeof div.showPopover === 'function') {
    div.style.margin = '0 auto';
    div.style.marginTop = '20px';
    div.style.borderWidth = '0px';
    div.showPopover();
    setTimeout(() => {
      div.hidePopover();
      div.remove();
    }, time);
    return;
  }
}

export function zeroPadding(input: string | number) {
  const number = parseInt(input as string, 10);
  return number < 10 ? `0${number}` : number;
}

const companyLogoColors = [
  ['#1e40af', '#93c5fd'],
  ['#0f766e', '#99f6e4'],
  ['#9d174d', '#fbcfe8'],
  ['#6d28d9', '#ddd6fe'],
  ['#9a3412', '#fed7aa'],
  ['#155e75', '#a5f3fc'],
];

const companyLogoMarks = [
  '<path d="M6 20 12 6l6 14h-3l-3-7-3 7z" fill="white"/><circle cx="12" cy="19" r="1.5" fill="var(--accent)"/>',
  '<path d="M6 7h5v5H6zm7 0h5v5h-5zM6 14h5v5H6z" fill="white"/><path d="M13 14h5v5h-5z" fill="var(--accent)"/>',
  '<path d="M5 16c3-7 5-7 7 0 2-7 4-7 7 0" fill="none" stroke="white" stroke-width="3" stroke-linecap="round"/><circle cx="12" cy="7" r="2" fill="var(--accent)"/>',
  '<path d="M12 5 19 12 12 19 5 12z" fill="white"/><path d="m12 9 3 3-3 3-3-3z" fill="var(--accent)"/>',
  '<circle cx="10" cy="12" r="5" fill="none" stroke="white" stroke-width="3"/><circle cx="15" cy="12" r="5" fill="none" stroke="var(--accent)" stroke-width="3"/>',
  '<path d="M6 18 10 6h3l-4 12zm7 0 4-12h3l-4 12z" fill="white"/><circle cx="6" cy="7" r="2" fill="var(--accent)"/>',
];

const companyLogoShapes = [
  '<circle cx="12" cy="12" r="12"/>',
  '<rect width="24" height="24" rx="4"/>',
  '<path d="M10.3 2.5a2 2 0 0 1 3.4 0l9 16.5a2 2 0 0 1-1.7 3H3a2 2 0 0 1-1.7-3z"/>',
];

export const companyLogoFormatter: Formatter = (_row, _cell, value) => {
  const companyName = String(value ?? '');
  if (!companyName.trim()) {
    return '';
  }
  let hash = 0;
  for (const character of companyName) {
    hash = (Math.imul(hash, 31) + character.codePointAt(0)!) >>> 0;
  }
  const [background, accent] = companyLogoColors[hash % companyLogoColors.length];
  const mark = companyLogoMarks[Math.floor(hash / companyLogoColors.length) % companyLogoMarks.length];
  const shapeIndex = Math.floor(hash / (companyLogoColors.length * companyLogoMarks.length)) % companyLogoShapes.length;
  const shape = companyLogoShapes[shapeIndex];
  const markTransform = shapeIndex === 2 ? 'translate(3.6 5.5) scale(0.7)' : '';
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">
            <g fill="${background}">${shape}</g>
            <g style="--accent: ${accent}" transform="${markTransform}">${mark}</g>
          </svg>`;
  const content = createDomElement('span', {
    style: { display: 'flex', alignItems: 'center', gap: '6px', height: '100%', minWidth: '0' },
  });
  createDomElement(
    'img',
    {
      src: `data:image/svg+xml,${encodeURIComponent(svg)}`,
      alt: '',
      width: 26,
      height: 26,
      style: { flexShrink: '0' },
    },
    content
  );
  createDomElement(
    'span',
    {
      textContent: companyName,
      style: { overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' },
    },
    content
  );
  return { html: content, toolTip: companyName };
};
