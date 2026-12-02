import React from 'react';
import ItemName from '../ItemName';
import styles from './styles.module.css';

/**
 * 仿 Minecraft 物品信息的悬停卡片。
 * 显示与否由宿主的 CSS 控制（`宿主:hover [role="tooltip"]`），组件本身只负责内容与外观。
 */
export default function ItemTooltip({
  name,
  lore,
  extra,
}: {
  /** 物品名称；不传则只显示 lore / extra（如 Term 术语提示） */
  name?: string;
  lore?: string[];
  /** 额外附加行（如输出概率），纯文本，不解析颜色标记 */
  extra?: string[];
}) {
  return (
    <span className={styles.tooltip} role="tooltip">
      {name ? (
        <span className={styles.name}>
          <ItemName name={name} />
        </span>
      ) : null}
      {(lore ?? []).map((line, i) => (
        <span className={styles.line} key={i}>
          <ItemName name={line} />
        </span>
      ))}
      {(extra ?? []).map((line, i) => (
        <span className={`${styles.line} ${styles.extra}`} key={`x${i}`}>
          {line}
        </span>
      ))}
    </span>
  );
}
