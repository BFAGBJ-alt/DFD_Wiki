import type React from 'react';

/**
 * 让悬停卡片跟随鼠标：默认在指针右下方，靠近视口边时自动翻到左侧/上方。
 * 用法：绑定到宿主元素的 onMouseMove。
 */
export function followTooltip(e: React.MouseEvent<HTMLElement>): void {
  const tip = e.currentTarget.querySelector<HTMLElement>('[role="tooltip"]');
  if (!tip) {
    return;
  }
  const w = tip.offsetWidth;
  const h = tip.offsetHeight;
  const pad = 14;
  let x = e.clientX + pad;
  let y = e.clientY + pad;
  if (x + w > window.innerWidth - 8) {
    x = e.clientX - w - pad;
  }
  if (y + h > window.innerHeight - 8) {
    y = e.clientY - h - pad;
  }
  tip.style.left = `${Math.max(4, x)}px`;
  tip.style.top = `${Math.max(4, y)}px`;
}
