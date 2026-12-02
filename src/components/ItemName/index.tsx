import React, {Fragment, type ReactNode} from 'react';

/** 物品名里的颜色标记，例如 `{#7e7d7c}混{#6f6e6d}沌` */
const TAG_RE = /\{#([0-9a-fA-F]{6})\}/g;

/** 去掉颜色标记，得到纯文本（用于 title / aria-label 等不支持富文本的位置） */
export function stripItemColors(name: string): string {
  return name.replace(TAG_RE, '');
}

/**
 * 把物品名渲染成带颜色的文本。
 * `{#rrggbb}` 之后的文字使用该颜色，直到下一个标记或结尾。
 */
export default function ItemName({name}: {name: string}): ReactNode {
  const parts: ReactNode[] = [];
  let last = 0;
  let color: string | null = null;
  let key = 0;
  let match: RegExpExecArray | null;

  TAG_RE.lastIndex = 0;
  while ((match = TAG_RE.exec(name))) {
    const text = name.slice(last, match.index);
    if (text) {
      parts.push(
        color ? (
          <span key={key++} style={{color}}>
            {text}
          </span>
        ) : (
          <Fragment key={key++}>{text}</Fragment>
        ),
      );
    }
    color = `#${match[1]}`;
    last = match.index + match[0].length;
  }

  const tail = name.slice(last);
  if (tail) {
    parts.push(
      color ? (
        <span key={key++} style={{color}}>
          {tail}
        </span>
      ) : (
        <Fragment key={key++}>{tail}</Fragment>
      ),
    );
  }

  return <>{parts}</>;
}
