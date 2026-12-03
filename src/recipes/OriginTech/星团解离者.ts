import type {AnySizeShapedRecipe} from '@site/src/components/RecipeViewer/types';
// 起源锭的配方
export const 乱码碎块: AnySizeShapedRecipe = {
    type: 'shaped',
    showMaterials: false,
    rows: 1,
    columns: 1,
    pattern: ['A'],
    materials: {
      A: {id: 'OT_YZSK_MOMO', count: 1}
    },
    results: [
      {id: 'MOMOTECH_PROTON_INGOT', count: 4},
      {id: 'MOMOTECH_ZYGOTE_INGOT', count: 4},
      {id: 'MOMOTECH_QUANTUM1', count: 64},
      {id: 'MOMOTECH_QUANTUM', count: 16},
      {id: 'MOMOTECH_RANDOM_QUANTUM', count: 64},
      {id: 'MOMOTECH_NUMBER_BUG', count: 64},
      {id: 'MOMOTECH_NUMBER_BUG_I', count: 64},
      {id: 'MOMOTECH_NUMBER_BUG_II', count: 64},
      {id: 'MOMOTECH_NUMBER_BUG_III', count: 64},
      {id: 'MOMOTECH_NUMBER_BUG_IV', count: 64},
      {id: 'MOMOTECH_NUMBER_BUG_V', count: 64},
      {id: 'MOMOTECH_MINERAL_', count: 4},
      {id: 'MOMOTECH_METAL_', count: 4},
      {id: 'MOMOTECH_CH', count: 4},
      {id: 'MOMOTECH_BUGGGG', count: 4}
    ],
    resultColumns: 5,
    resultRows:3,
    time: 0,
    energy: 400000,
    machine: 'OT_星团解离者_MOMO',
};