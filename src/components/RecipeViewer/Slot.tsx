import React, {useEffect, useState, type ReactNode} from 'react';
import Link from '@docusaurus/Link';
import type {ResolvedStack} from './types';
import BlockDisplay from '../BlockDisplay';
import MinecraftImage from '../MinecraftImage';
import styles from './styles.module.css';

function formatChance(n: number): string {
  return `${Number.isInteger(n) ? n : Number(n.toFixed(1))}%`;
}

export default function Slot({item}: {item?: ResolvedStack}): ReactNode {
  // 0 = 主贴图，1 = 方块贴图回退，2 = 完全无图
  const [stage, setStage] = useState(0);

  useEffect(() => {
    setStage(0);
  }, [item?.texture, item?.fallbackTexture]);

  if (!item) {
    return <div className={styles.slot} aria-hidden="true" />;
  }

  const chance = typeof item.chance === 'number' ? item.chance : undefined;
  const chanceLabel = chance !== undefined ? formatChance(chance) : null;
  // 悬停显示「名称 + 输出概率」，概率标注固定在左下角
  const title =
    [item.name, chanceLabel ? `输出概率：${chanceLabel}` : null]
      .filter(Boolean)
      .join('\n') || undefined;

  const primary = item.texture;
  const fallback = item.fallbackTexture;
  const src = stage === 0 ? primary : stage === 1 ? fallback : null;

  const inner = (
    <>
      {item.block ? (
        // 方块：固定角度的等距 3D 渲染（不可旋转）
        <BlockDisplay
          block={item.block}
          facing={item.facing}
          axis={item.axis}
          size={30}
          name={item.name}
        />
      ) : item.skull ? (
        // 头颅：等距 3D 渲染皮肤头部
        <BlockDisplay skull={item.skull} size={30} name={item.name} />
      ) : src ? (
        <MinecraftImage
          src={src}
          alt={item.name ?? ''}
          className={styles.icon}
          onError={() => setStage((s) => s + 1)}
        />
      ) : (
        <div className={styles.placeholder} />
      )}
      {item.overlay && stage === 0 && !item.block && (
        <MinecraftImage
          src={item.overlay}
          alt=""
          className={styles.overlay}
        />
      )}
      {item.glint && <span className="mc-glint" />}
      {item.count && item.count > 1 && (
        <span className={styles.count}>{item.count}</span>
      )}
      {chanceLabel && <span className={styles.chance}>{chanceLabel}</span>}
    </>
  );

  // 登记了 link 的物品可点击跳转到对应 wiki 条目
  if (item.link) {
    return (
      <Link
        to={item.link}
        className={`${styles.slot} ${styles.slotLink}`}
        title={title}>
        {inner}
      </Link>
    );
  }

  return (
    <div className={styles.slot} title={title}>
      {inner}
    </div>
  );
}
