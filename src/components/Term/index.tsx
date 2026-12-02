import React, {type ReactNode} from 'react';
import ItemTooltip from '../ItemTooltip';
import {followTooltip} from '../ItemTooltip/follow';
import styles from './styles.module.css';

type TermProps = {
  /** 悬停时浮现的提示内容，支持 {#rrggbb} 颜色标记与 \n 换行 */
  tip: string;
  children: ReactNode;
};

/**
 * 悬停提示术语：鼠标放上去浮现解释卡片（与物品悬停卡片同一套外观）。
 * 用法：<Term tip="解释文字">正文里的词</Term>
 */
export default function Term({tip, children}: TermProps): ReactNode {
  return (
    <span
      className={styles.term}
      onMouseEnter={followTooltip}
      onMouseMove={followTooltip}>
      {children}
      <ItemTooltip lore={tip.split('\n')} />
    </span>
  );
}
