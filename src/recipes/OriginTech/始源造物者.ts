import type {AnySizeShapedRecipe} from '@site/src/components/RecipeViewer/types';
import { 造物者显示 } from '../table';

// 二律背反的配方
export const 二律背反: AnySizeShapedRecipe = {
    ...造物者显示,
    pattern: ['ABCD','EFG'],
    materials: {
      A: {id: 'OT_YCXHZ', count: 64},
      B: {id: 'OT_起源锭', count: 64},
      C: {id: 'OT_二象织物', count: 16},
      D: {id: 'OT_混沌锭', count: 8},
      E: {id: 'OT_奇迹之锭', count: 8},
      F: {id: 'OT_本源锭', count: 2}, 
      G: {id: 'OT_能量奇点', count: 64},
    },
    results: [
      {id: 'OT_二律背反', count: 1, chance: 60},
    ],
    time: 240,
    energy: 480,
};
// 始的配方
export const 始: AnySizeShapedRecipe = {
    ...造物者显示,
    pattern: ['ABCD'],
    materials: {
      A: {id: 'OT_YCXHZ', count: 8},
      B: {id: 'OT_起源锭', count: 6},
      C: {id: 'MOMOTECH_INFINITY', count: 64},
      D: {id: 'OT_能量奇点', count: 64}
    },
    results: [
      {id: 'OT_始', count: 1, chance: 10},
    ],
    time: 24,
    energy: 48,
};
// 终的配方
export const 终: AnySizeShapedRecipe = {
    ...造物者显示,
    pattern: ['ABCD'],
    materials: {
      A: {id: 'OT_YCXHZ', count: 60},
      B: {id: 'OT_起源锭', count: 58},
      C: {id: 'SUPREME_SUPREME', count: 64},
      D: {id: 'OT_能量奇点', count: 64}
    },
    results: [
      {id: 'OT_终', count: 1, chance: 90},
    ],
    time: 216,
    energy: 432,
};
// 梦想本源的配方
export const 梦想本源: AnySizeShapedRecipe = {
    ...造物者显示,
    pattern: ['ABCD','EFG'],
    materials: {
      A: {id: 'OT_起源锭', count: 64},
      B: {id: 'OT_脉搏锭', count: 64},
      C: {id: 'OT_辉光锭', count: 64},
      D: {id: 'OT_三界锭', count: 64},
      E: {id: 'OT_混沌锭', count: 64},
      F: {id: 'OT_奇迹之锭', count: 64},
      G: {id: 'OT_能量奇点', count: 64}
    },
    results: [
      {id: 'OT_梦想本源', count: 1, chance: 99},
    ],
    time: 32,
    energy: 64,
};