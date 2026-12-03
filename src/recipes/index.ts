/**
 * 配方数据统一出口。
 *
 * 新增 `src/recipes/<分类>/<名称>.ts` 后，在这里补一行导出，
 * 页面就只需要 `import {xxx} from '@site/src/recipes';`。
 *
 * 类型定义来自 RecipeViewer，可一并从这里取：
 *   import type {Recipe, AnySizeShapedRecipe} from '@site/src/recipes';
 */
export type {
  AnySizeShapedRecipe,
  FurnaceRecipe,
  ItemStack,
  OutputStack,
  Recipe,
  ShapedRecipe,
  ShapelessRecipe,
  TableArrowDir,
  TableLayout,
  TablePos,
  TableRecipe,
} from '@site/src/components/RecipeViewer/types';
