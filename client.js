window.__ModuleLoader__.load({
  id: 'dsh-horus-fitness',
  factory(require) {
    const React = require('react')
    const h = React.createElement
    const { useState, useSyncExternalStore } = React

    const NS = 'dsh-horus-fitness'
    const MESSAGES = {
      zh: {
        actionOpen: '寻求Horus的注视',
        actionClose: '拒绝祂的注视',
        stateOpen: '荷鲁斯之眼已睁开',
        stateClose: '荷鲁斯之眼已闭合',
        menuTitle: 'Horus的注视',
        bodyName: '身体测量',
        bodyDesc: 'BMI · 体脂率 · 每日摄入',
        exercise: '每周运动时长',
        hoursUnit: '小时',
        back: '返回',
        height: '身高',
        weight: '体重',
        age: '年龄',
        gender: '性别',
        male: '男',
        female: '女',
        years: '岁',
        compute: '查询',
        protein: '蛋白质',
        carbs: '碳水',
        fat: '脂肪',
        perDay: 'g/天',
        bmi: 'BMI',
        bodyFat: '体脂率',
        invalid: '请输入有效的身高、体重、年龄与运动时长（0~10 小时）。',
        daily: '减脂日 · 每日建议',
        history: '历史记录',
        historyEmpty: '暂无查询记录。',
        credit: '计算公式来自谭师，感谢谭师讲解',
        fn3Name: '我的菜谱',
        fn3Desc: '记录并保存菜谱',
        addRecipe: '添加菜谱',
        delete: '删除',
        recipeName: '菜谱名称',
        recipeNamePlaceholder: '例如：番茄炒蛋',
        ingredientName: '配料名称',
        grams: '克重',
        addIngredient: '增加配料',
        deleteIngredient: '删除配料',
        saveRecipe: '保存菜谱',
        untitledRecipe: '未命名菜谱',
        emptyRecipes: '还没有菜谱，点“添加菜谱”开始记录。',
        noIngredients: '还没有配料，点“增加配料”加入。',
        ingredientCount: '{count} 项配料',
      },
      en: {
        actionOpen: 'Seek Horus\' gaze',
        actionClose: 'Refuse His gaze',
        stateOpen: 'Eye of Horus is open',
        stateClose: 'Eye of Horus is closed',
        menuTitle: 'Gaze of Horus',
        bodyName: 'Body metrics',
        bodyDesc: 'BMI · body fat · daily intake',
        exercise: 'Weekly exercise',
        hoursUnit: 'h',
        back: 'Back',
        height: 'Height',
        weight: 'Weight',
        age: 'Age',
        gender: 'Sex',
        male: 'Male',
        female: 'Female',
        years: 'y',
        compute: 'Calculate',
        protein: 'Protein',
        carbs: 'Carbs',
        fat: 'Fat',
        perDay: 'g/day',
        bmi: 'BMI',
        bodyFat: 'Body fat',
        invalid: 'Enter a valid height, weight, age and weekly exercise (0-10).',
        daily: 'Fat-loss day · daily target',
        history: 'History',
        historyEmpty: 'No history yet.',
        credit: 'Formulas by Tan Shi — thank you for the explanations.',
        fn3Name: 'My recipes',
        fn3Desc: 'Record and save recipes',
        addRecipe: 'Add recipe',
        delete: 'Delete',
        recipeName: 'Recipe name',
        recipeNamePlaceholder: 'e.g. Scrambled eggs',
        ingredientName: 'Ingredient',
        grams: 'Grams',
        addIngredient: 'Add ingredient',
        deleteIngredient: 'Remove ingredient',
        saveRecipe: 'Save recipe',
        untitledRecipe: 'Untitled recipe',
        emptyRecipes: 'No recipes yet. Tap "Add recipe" to begin.',
        noIngredients: 'No ingredients yet. Tap "Add ingredient" to add.',
        ingredientCount: '{count} ingredients',
      },
    }

    const BROW = 'M10 24 C21 10 39 4.2 56 5.6 C72 7 84 14 92 25 C83 19.8 72 14.8 57 13 C41 11.2 25 15 16 25 Z'
    const TEAR = 'M27 46 C27 51.5 26.4 57.5 25.3 63'
    const TAIL = 'M79 46.5 C82 51 83.4 56 80 60.4 C76.2 65.2 68 66.3 62.8 62.5 C58.8 59.5 58.8 54.7 62.2 52.2 C66.1 49.4 71.5 51.3 72.1 55.5 C72.5 57.9 70.4 59.8 68 59.4'
    const OPEN_EYE = 'M12 34 C24 21 38 15 52 15 C68 15 82 23 90 35 C78 47 64 53 50 53 C35 53 22 46 12 34 Z'
    const CLOSED_LID = 'M12 34 C24 40.6 38 46.8 53 48.6 C66 50.1 80 45 90 34'

    const CSS = `
:root[data-windows-titlebar] {
  --dsh-windows-menu-start: 100px !important;
}
:root[data-windows-titlebar]:has([data-sidebar-collapsed='true']) {
  --dsh-windows-menu-start: 136px !important;
}
.dce-anchor {
  position: absolute;
  top: 4px;
  left: 48px;
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  pointer-events: auto;
  -webkit-app-region: no-drag;
}
:root[data-windows-titlebar]:has([data-sidebar-collapsed='true']) .dce-anchor {
  left: 84px;
}
.dce-button {
  display: grid;
  place-items: center;
  width: 46px;
  height: 32px;
  margin: 0;
  padding: 0;
  color: inherit;
  background: var(--dsw-alias-bg-overlay);
  border: 1px solid var(--dsw-alias-border-l1);
  border-radius: 10px;
  box-shadow: 0 1px 2px color-mix(in srgb, var(--dsw-alias-label-primary) 14%, transparent);
  cursor: pointer;
  transition: background-color 160ms ease, border-color 160ms ease, transform 140ms ease, box-shadow 260ms ease;
  -webkit-app-region: no-drag;
}
.dce-button:hover {
  background: var(--dsw-alias-bg-layer-2);
  border-color: var(--dsw-alias-border-l2);
}
.dce-button:active {
  transform: scale(0.95);
}
.dce-button[data-eye-state='open'] {
  box-shadow:
    0 0 0 2px color-mix(in srgb, var(--dsw-alias-brand-primary) 22%, transparent),
    0 1px 5px color-mix(in srgb, var(--dsw-alias-brand-primary) 20%, transparent);
}
.dce-button:focus-visible {
  outline: 2px solid var(--dsw-alias-brand-primary);
  outline-offset: 2px;
}
.dce-button svg {
  display: block;
  overflow: visible;
  pointer-events: none;
  transition: filter 140ms ease;
}
.dce-button:hover svg {
  filter: brightness(1.12);
}
.dce-open-group {
  transform-box: fill-box;
  transform-origin: center;
  transform: scaleY(0.06);
  opacity: 0;
  transition: transform 205ms cubic-bezier(0.5, 0, 0.8, 0.36), opacity 135ms ease 55ms;
  will-change: transform, opacity;
}
.dce-button[data-eye-state='open'] .dce-open-group {
  transform: scaleY(1);
  opacity: 1;
  transition: transform 360ms cubic-bezier(0.22, 1.24, 0.36, 1), opacity 150ms ease;
}
.dce-closed-group {
  transform-box: fill-box;
  transform-origin: center;
  transform: translateY(0);
  opacity: 1;
  transition: opacity 175ms ease 80ms, transform 250ms cubic-bezier(0.22, 0.8, 0.32, 1);
  will-change: transform, opacity;
}
.dce-button[data-eye-state='open'] .dce-closed-group {
  transform: translateY(-0.8px);
  opacity: 0;
  transition: opacity 105ms ease, transform 150ms ease;
}
.dce-lid {
  stroke-dasharray: 1;
  stroke-dashoffset: 0;
  transition: stroke-dashoffset 220ms cubic-bezier(0.4, 0, 0.2, 1) 75ms;
}
.dce-button[data-eye-state='open'] .dce-lid {
  stroke-dashoffset: 1;
  transition: stroke-dashoffset 175ms cubic-bezier(0.4, 0, 0.2, 1);
}
.dce-lashes {
  opacity: 1;
  transition: opacity 170ms ease 105ms;
}
.dce-button[data-eye-state='open'] .dce-lashes {
  opacity: 0;
  transition: opacity 90ms ease;
}
.dce-crease {
  opacity: 0.34;
  transition: opacity 180ms ease 100ms;
}
.dce-button[data-eye-state='open'] .dce-crease {
  opacity: 0;
  transition: opacity 90ms ease;
}
.dce-sr-only {
  position: absolute;
  width: 1px;
  height: 1px;
  margin: -1px;
  padding: 0;
  overflow: hidden;
  clip: rect(0, 0, 0, 0);
  white-space: nowrap;
  border: 0;
}
.dce-panel {
  --dce-bg: #0c2e49;
  --dce-bg-lo: #0a2942;
  --dce-raised: #123f5f;
  --dce-raised-hi: #1b5275;
  --dce-deep: #08213a;
  --dce-input: #071d33;
  --dce-gold: #e2ad48;
  --dce-gold-soft: #f3d78e;
  --dce-gold-deep: #c9902e;
  --dce-cream: #f2e6c7;
  --dce-muted: #d6c397;
  --dce-label: #e3d3ac;
  --dce-border: #9a7a2f;
  --dce-border-soft: #85682a;
  --dce-error: #ffb3a0;
  --dce-danger: #d8785c;
  --dce-danger-bg: #3d2224;
  --dce-danger-text: #ffd8cb;
  position: relative;
  margin-top: 8px;
  width: 288px;
  display: flex;
  flex-direction: column;
  gap: 8px;
  padding: 12px;
  box-sizing: border-box;
  background: linear-gradient(180deg, #0e3450 0%, var(--dce-bg) 44%, var(--dce-bg-lo) 100%);
  border: 1px solid var(--dce-border);
  border-radius: 12px;
  box-shadow:
    inset 0 0 0 1px color-mix(in srgb, var(--dce-gold) 42%, transparent),
    0 10px 28px color-mix(in srgb, #000000 40%, transparent);
  color: var(--dce-cream);
  font-size: 13px;
  line-height: 1.45;
  color-scheme: dark;
  accent-color: var(--dce-gold);
}
.dce-panel::before,
.dce-panel::after {
  content: '';
  position: absolute;
  left: 10px;
  right: 10px;
  height: 4px;
  pointer-events: none;
  background-image: radial-gradient(circle, var(--dce-gold) 1.4px, transparent 1.9px);
  background-size: 11px 4px;
  background-repeat: repeat-x;
  opacity: 0.55;
}
.dce-panel::before { top: 3px; }
.dce-panel::after { bottom: 3px; }
.dce-panel-title {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 14px;
  font-weight: 600;
  color: var(--dce-gold);
}
.dce-panel-title::before,
.dce-panel-title::after {
  content: '';
  flex: 1;
  height: 1px;
  background: linear-gradient(90deg, transparent, var(--dce-border));
}
.dce-panel-title::after {
  transform: scaleX(-1);
}
.dce-panel-header {
  display: flex;
  align-items: center;
  gap: 8px;
  padding-bottom: 7px;
  border-bottom: 1px solid color-mix(in srgb, var(--dce-border) 58%, transparent);
}
.dce-panel-header-title {
  font-size: 14px;
  font-weight: 600;
  color: var(--dce-gold);
}
.dce-back {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex: none;
  width: 26px;
  height: 26px;
  padding: 0;
  border: 1px solid var(--dce-border-soft);
  background: linear-gradient(180deg, #174868 0%, #0e344f 100%);
  color: var(--dce-gold-soft);
  border-radius: 8px;
  box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.08), 0 1px 3px rgba(0, 0, 0, 0.28);
  cursor: pointer;
  font-size: 16px;
  line-height: 1;
  transition: border-color 140ms ease, background 140ms ease, color 140ms ease, transform 140ms ease;
}
.dce-back:hover {
  border-color: var(--dce-gold);
  background: linear-gradient(180deg, #1c5579 0%, var(--dce-raised) 100%);
  color: #fff3d0;
  transform: translateX(-1px);
}
.dce-back:active {
  transform: translateY(1px);
}
.dce-back:focus-visible {
  outline: 2px solid var(--dce-gold);
  outline-offset: 2px;
}
.dce-back svg {
  display: block;
  pointer-events: none;
}
.dce-menu-item {
  position: relative;
  display: flex;
  flex-direction: column;
  gap: 2px;
  text-align: left;
  padding: 10px 28px 10px 12px;
  border: 1px solid var(--dce-border);
  background: linear-gradient(180deg, #174868 0%, #103653 100%);
  border-radius: 8px;
  cursor: pointer;
  font: inherit;
  color: var(--dce-cream);
  box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.06), 0 2px 5px rgba(0, 0, 0, 0.18);
  transition: border-color 140ms ease, background 140ms ease, box-shadow 140ms ease;
}
.dce-menu-item:hover {
  border-color: var(--dce-gold);
  background: linear-gradient(180deg, #1c5579 0%, var(--dce-raised) 100%);
  box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.08), 0 3px 9px rgba(0, 0, 0, 0.22);
}
.dce-menu-item::after {
  content: '';
  position: absolute;
  right: 12px;
  top: 50%;
  width: 6px;
  height: 6px;
  border-top: 1.5px solid var(--dce-gold);
  border-right: 1.5px solid var(--dce-gold);
  transform: translateY(-50%) rotate(45deg);
  opacity: 0.72;
  transition: transform 140ms ease, opacity 140ms ease;
}
.dce-menu-item:hover::after {
  transform: translate(2px, -50%) rotate(45deg);
  opacity: 1;
}
.dce-menu-item:focus-visible {
  outline: 2px solid var(--dce-gold);
  outline-offset: 2px;
}
.dce-menu-item-name {
  font-weight: 600;
  font-size: 13px;
  color: var(--dce-gold-soft);
}
.dce-menu-item-desc {
  font-size: 12px;
  color: var(--dce-muted);
}
.dce-menu-item:hover .dce-menu-item-desc {
  color: var(--dce-cream);
}
.dce-field {
  display: flex;
  flex-direction: column;
  gap: 4px;
}
.dce-field-label {
  font-size: 12px;
  font-weight: 500;
  color: var(--dce-label);
}
.dce-input-wrap {
  display: flex;
  align-items: center;
  gap: 6px;
}
.dce-input {
  width: 100%;
  min-width: 0;
  padding: 7px 9px;
  border: 1px solid var(--dce-border-soft);
  border-radius: 8px;
  background: linear-gradient(180deg, var(--dce-input) 0%, #0a2742 100%);
  color: var(--dce-cream);
  font: inherit;
  box-sizing: border-box;
  color-scheme: dark;
  accent-color: var(--dce-gold);
  box-shadow: inset 0 1px 3px rgba(0, 0, 0, 0.38), 0 1px 0 rgba(255, 255, 255, 0.03);
  transition: border-color 140ms ease, box-shadow 140ms ease, background 140ms ease;
}
.dce-input:hover {
  border-color: var(--dce-border);
}
.dce-input::placeholder {
  color: var(--dce-muted);
  opacity: 0.95;
}
.dce-input:focus {
  border-color: var(--dce-gold);
  box-shadow: inset 0 1px 3px rgba(0, 0, 0, 0.3);
}
.dce-input:focus-visible {
  outline: 2px solid var(--dce-gold);
  outline-offset: 1px;
}
.dce-unit {
  flex: none;
  font-size: 12px;
  font-weight: 600;
  color: var(--dce-gold-soft);
  opacity: 0.86;
  letter-spacing: 0.02em;
}
.dce-select-wrap {
  position: relative;
  display: block;
  min-width: 0;
}
.dce-select {
  appearance: none;
  -webkit-appearance: none;
  -moz-appearance: none;
  padding-right: 28px;
  cursor: pointer;
}
.dce-select-chevron {
  position: absolute;
  right: 9px;
  top: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  transform: translateY(-50%);
  color: var(--dce-gold);
  pointer-events: none;
  transition: color 140ms ease;
}
.dce-select-chevron svg {
  display: block;
}
.dce-select:hover + .dce-select-chevron,
.dce-select:focus + .dce-select-chevron {
  color: var(--dce-gold-soft);
}
.dce-select option {
  background-color: var(--dce-deep);
  color: var(--dce-cream);
}
.dce-select option:checked {
  background-color: var(--dce-raised);
  color: var(--dce-gold-soft);
}
.dce-row {
  display: flex;
  gap: 6px;
}
.dce-row > * {
  flex: 1 1 0;
  min-width: 0;
}
.dce-compute {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  padding: 8px 12px;
  border: 1px solid #f8e3a4;
  border-radius: 8px;
  background: linear-gradient(180deg, #f6dc92 0%, #e2ad48 55%, var(--dce-gold-deep) 100%);
  color: var(--dce-deep);
  font: inherit;
  font-weight: 700;
  cursor: pointer;
  box-shadow: inset 0 1px 0 rgba(255, 252, 230, 0.75), 0 2px 0 #7c5a1b, 0 3px 8px rgba(0, 0, 0, 0.3);
  transition: filter 140ms ease, transform 120ms ease, box-shadow 140ms ease;
}
.dce-compute:hover {
  filter: brightness(1.06) saturate(1.04);
}
.dce-compute:active {
  transform: translateY(1px);
  box-shadow: inset 0 1px 0 rgba(255, 252, 230, 0.6), 0 1px 0 #7c5a1b, 0 1px 3px rgba(0, 0, 0, 0.28);
}
.dce-compute:focus-visible {
  outline: 2px solid var(--dce-gold-soft);
  outline-offset: 2px;
}
.dce-compute svg {
  display: block;
  flex: none;
  pointer-events: none;
}
.dce-error {
  color: var(--dce-error);
  background: color-mix(in srgb, var(--dce-error) 10%, transparent);
  border: 1px solid color-mix(in srgb, var(--dce-error) 35%, transparent);
  border-radius: 8px;
  padding: 6px 8px;
  font-size: 12px;
}
.dce-result {
  display: flex;
  flex-direction: column;
  gap: 6px;
  padding: 8px 10px;
  border: 1px solid var(--dce-border-soft);
  border-left: 2px solid var(--dce-gold);
  border-radius: 8px;
  background: linear-gradient(180deg, #164562 0%, #103651 100%);
  box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.05), 0 2px 5px rgba(0, 0, 0, 0.16);
}
.dce-result-caption {
  font-size: 12px;
  color: var(--dce-muted);
}
.dce-result-row {
  display: flex;
  justify-content: space-between;
  align-items: baseline;
  gap: 8px;
  font-size: 13px;
}
.dce-result-label {
  color: var(--dce-muted);
}
.dce-result-value {
  font-size: 14px;
  font-weight: 600;
  font-variant-numeric: tabular-nums;
  color: var(--dce-gold-soft);
}
.dce-result-unit {
  color: var(--dce-muted);
  font-size: 12px;
}
.dce-secondary {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  padding: 7px 12px;
  border: 1px solid var(--dce-gold);
  border-radius: 8px;
  background: linear-gradient(180deg, #174868 0%, #0f3653 100%);
  color: var(--dce-gold-soft);
  font: inherit;
  font-weight: 600;
  cursor: pointer;
  box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.07), 0 2px 5px rgba(0, 0, 0, 0.2);
  transition: border-color 140ms ease, background 140ms ease, color 140ms ease, box-shadow 140ms ease, transform 120ms ease;
}
.dce-secondary:hover {
  border-color: var(--dce-gold-soft);
  background: linear-gradient(180deg, #1c5579 0%, var(--dce-raised) 100%);
  color: #fff3d0;
  box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.09), 0 0 0 1px color-mix(in srgb, var(--dce-gold) 22%, transparent), 0 3px 8px rgba(0, 0, 0, 0.22);
}
.dce-secondary:active {
  transform: translateY(1px);
}
.dce-secondary:focus-visible {
  outline: 2px solid var(--dce-gold);
  outline-offset: 2px;
}
.dce-secondary svg {
  display: block;
  flex: none;
  pointer-events: none;
}
.dce-recipe-list {
  display: flex;
  flex-direction: column;
  gap: 6px;
  max-height: 300px;
  padding: 4px;
  box-sizing: border-box;
  overflow-y: auto;
}
.dce-recipe-row {
  display: flex;
  align-items: center;
  gap: 6px;
}
.dce-recipe-open {
  flex: 1;
  min-width: 0;
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 8px;
  text-align: left;
  padding: 9px 10px;
  border: 1px solid var(--dce-border-soft);
  border-radius: 8px;
  background: linear-gradient(180deg, #164461 0%, #103652 100%);
  color: var(--dce-cream);
  font: inherit;
  cursor: pointer;
  box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.05), 0 2px 4px rgba(0, 0, 0, 0.16);
  transition: border-color 140ms ease, background 140ms ease, box-shadow 140ms ease;
}
.dce-recipe-open:hover {
  border-color: var(--dce-gold);
  background: linear-gradient(180deg, #1b5072 0%, var(--dce-raised) 100%);
  box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.08), 0 0 0 1px color-mix(in srgb, var(--dce-gold) 18%, transparent), 0 3px 8px rgba(0, 0, 0, 0.22);
}
.dce-recipe-open:hover .dce-recipe-count,
.dce-recipe-open:hover .dce-recipe-kj {
  color: var(--dce-gold-soft);
}
.dce-recipe-open:focus-visible {
  outline: 2px solid var(--dce-gold);
  outline-offset: 2px;
}
.dce-recipe-name {
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  font-weight: 600;
}
.dce-recipe-count {
  flex: none;
  font-size: 12px;
  color: var(--dce-muted);
}
.dce-recipe-delete,
.dce-ingredient-remove {
  flex: none;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 28px;
  height: 28px;
  padding: 0;
  border: 1px solid var(--dce-border-soft);
  border-radius: 8px;
  background: linear-gradient(180deg, #123f5f 0%, #0b2a44 100%);
  color: var(--dce-gold-soft);
  box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.08), 0 1px 3px rgba(0, 0, 0, 0.28);
  cursor: pointer;
  transition: color 140ms ease, border-color 140ms ease, background 140ms ease, box-shadow 140ms ease, transform 120ms ease;
}
.dce-recipe-delete svg,
.dce-ingredient-remove svg {
  display: block;
  pointer-events: none;
}
.dce-recipe-delete:hover,
.dce-ingredient-remove:hover,
.dce-recipe-delete:focus-visible,
.dce-ingredient-remove:focus-visible {
  border-color: var(--dce-danger);
  color: var(--dce-danger-text);
  background: linear-gradient(180deg, #4b2a2a 0%, var(--dce-danger-bg) 100%);
  box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.08), 0 0 0 1px color-mix(in srgb, var(--dce-danger) 28%, transparent), 0 2px 6px rgba(0, 0, 0, 0.25);
}
.dce-recipe-delete:active,
.dce-ingredient-remove:active {
  transform: translateY(1px);
}
.dce-recipe-delete:focus-visible,
.dce-ingredient-remove:focus-visible {
  outline: 2px solid var(--dce-gold);
  outline-offset: 2px;
}
.dce-empty {
  padding: 14px 10px;
  border: 1px dashed var(--dce-border-soft);
  border-radius: 8px;
  background: rgba(6, 26, 45, 0.35);
  color: var(--dce-muted);
  font-size: 12px;
  text-align: center;
}
.dce-ingredient-list {
  display: flex;
  flex-direction: column;
  gap: 6px;
  max-height: 220px;
  padding: 4px;
  box-sizing: border-box;
  overflow-y: auto;
}
.dce-ingredient-row {
  display: flex;
  align-items: center;
  gap: 6px;
}
.dce-ingredient-name {
  flex: 1 1 auto;
  min-width: 0;
  width: auto;
}
.dce-ingredient-grams {
  flex: 0 0 62px;
  width: 62px;
}
.dce-recipe-list::-webkit-scrollbar,
.dce-ingredient-list::-webkit-scrollbar {
  width: 8px;
}
.dce-recipe-list::-webkit-scrollbar-thumb,
.dce-ingredient-list::-webkit-scrollbar-thumb {
  background: color-mix(in srgb, var(--dce-gold) 40%, transparent);
  border-radius: 4px;
}
.dce-recipe-list::-webkit-scrollbar-thumb:hover,
.dce-ingredient-list::-webkit-scrollbar-thumb:hover {
  background: color-mix(in srgb, var(--dce-gold) 60%, transparent);
}
.dce-recipe-meta {
  flex: none;
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  gap: 1px;
}
.dce-recipe-kj {
  font-size: 12px;
  color: var(--dce-gold);
  font-variant-numeric: tabular-nums;
}
.dce-history-title {
  font-size: 12px;
  font-weight: 600;
  color: var(--dce-gold);
  margin-top: 2px;
}
.dce-history-list {
  display: flex;
  flex-direction: column;
  gap: 6px;
  max-height: 220px;
  overflow-y: auto;
}
.dce-history-row {
  padding: 7px 9px;
  border: 1px solid var(--dce-border-soft);
  border-left: 2px solid color-mix(in srgb, var(--dce-gold) 70%, transparent);
  border-radius: 8px;
  background: linear-gradient(180deg, #144360 0%, #0f3652 100%);
  box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.05), 0 2px 4px rgba(0, 0, 0, 0.14);
}
.dce-history-time {
  font-size: 11px;
  color: var(--dce-muted);
}
.dce-history-summary {
  font-size: 12px;
  color: var(--dce-cream);
  margin-top: 2px;
}
.dce-history-list::-webkit-scrollbar {
  width: 8px;
}
.dce-history-list::-webkit-scrollbar-thumb {
  background: color-mix(in srgb, var(--dce-gold) 40%, transparent);
  border-radius: 4px;
}
.dce-credit {
  font-size: 11px;
  color: var(--dce-muted);
  text-align: center;
  margin-top: 2px;
  line-height: 1.5;
}

@media (prefers-reduced-motion: reduce) {
  .dce-button, .dce-button svg, .dce-back, .dce-menu-item, .dce-menu-item::after,
  .dce-input, .dce-select-chevron, .dce-compute, .dce-secondary, .dce-recipe-open,
  .dce-recipe-delete, .dce-ingredient-remove { transition: none; }
  .dce-open-group, .dce-closed-group, .dce-lid, .dce-lashes, .dce-crease { transition: none !important; }
}
`

    function EyeArt() {
      const gold = 'url(#dce-gold)'
      const marksGold = 'url(#dce-gold-marks)'
      const defs = h('defs', null,
        h('linearGradient', { id: 'dce-gold', gradientUnits: 'userSpaceOnUse', x1: 48, y1: 4, x2: 48, y2: 68 },
          h('stop', { offset: '0%', stopColor: '#fff6cf' }),
          h('stop', { offset: '30%', stopColor: '#ffd76f' }),
          h('stop', { offset: '62%', stopColor: '#e2a53a' }),
          h('stop', { offset: '100%', stopColor: '#ad741c' }),
        ),
        h('linearGradient', { id: 'dce-gold-marks', gradientUnits: 'userSpaceOnUse', x1: 48, y1: 42, x2: 48, y2: 68 },
          h('stop', { offset: '0%', stopColor: '#ffe28a' }),
          h('stop', { offset: '100%', stopColor: '#d6972e' }),
        ),
        h('linearGradient', { id: 'dce-lapis', x1: '0%', y1: '0%', x2: '100%', y2: '100%' },
          h('stop', { offset: '0%', stopColor: '#294f7f' }),
          h('stop', { offset: '52%', stopColor: '#102b50' }),
          h('stop', { offset: '100%', stopColor: '#071528' }),
        ),
        h('radialGradient', { id: 'dce-plate', cx: '38%', cy: '24%', r: '90%' },
          h('stop', { offset: '0%', stopColor: '#1b2c55' }),
          h('stop', { offset: '56%', stopColor: '#0e1730' }),
          h('stop', { offset: '100%', stopColor: '#070d20' }),
        ),
        h('radialGradient', { id: 'dce-iris', cx: '34%', cy: '28%', r: '82%' },
          h('stop', { offset: '0%', stopColor: '#fff9d9' }),
          h('stop', { offset: '34%', stopColor: '#ffd871' }),
          h('stop', { offset: '70%', stopColor: '#e6a132' }),
          h('stop', { offset: '100%', stopColor: '#9c5a10' }),
        ),
      )

      const brow = h(React.Fragment, null,
        h('path', { d: BROW, fill: gold, stroke: '#7d4b10', strokeWidth: 1.2, strokeLinejoin: 'round' }),
        h('path', {
          d: 'M15.5 20.8 C25.5 11.6 40 6.9 55.5 8.2 C69 9.2 81 14.9 88 22.7',
          fill: 'none',
          stroke: '#fff9dd',
          strokeOpacity: 0.55,
          strokeWidth: 1.25,
          strokeLinecap: 'round',
        }),
      )
      const markings = h(React.Fragment, null,
        h('g', { fill: 'none', stroke: '#7d4b10', strokeLinecap: 'round' },
          h('path', { d: TEAR, strokeWidth: 6.4 }),
          h('path', { d: TAIL, strokeWidth: 6, strokeLinejoin: 'round' }),
        ),
        h('g', { fill: 'none', stroke: marksGold, strokeLinecap: 'round' },
          h('path', { d: TEAR, strokeWidth: 4.8 }),
          h('path', { d: TAIL, strokeWidth: 4.4, strokeLinejoin: 'round' }),
        ),
      )

      const openGroup = h('g', { className: 'dce-open-group' },
        h('path', {
          d: OPEN_EYE,
          fill: 'url(#dce-lapis)',
          stroke: '#7b4a10',
          strokeWidth: 6.8,
          strokeLinejoin: 'round',
        }),
        h('path', {
          d: OPEN_EYE,
          fill: 'none',
          stroke: gold,
          strokeWidth: 4.5,
          strokeLinejoin: 'round',
        }),
        h('path', {
          d: 'M17 31 C27 21.8 39 17.6 52 17.6 C65 17.6 76 23.5 84 32',
          fill: 'none',
          stroke: '#fff5cc',
          strokeOpacity: 0.4,
          strokeWidth: 1.2,
          strokeLinecap: 'round',
        }),
        h('circle', { cx: 50, cy: 33, r: 10.3, fill: 'url(#dce-iris)', stroke: '#6d420f', strokeWidth: 1.1 }),
        h('circle', { cx: 50, cy: 33, r: 7.8, fill: 'none', stroke: '#fff4c4', strokeOpacity: 0.42, strokeWidth: 0.8 }),
        h('path', {
          d: 'M50 23.8 V25.7 M59.2 33 H57.3 M50 42.2 V40.3 M40.8 33 H42.7',
          fill: 'none',
          stroke: '#fff0b5',
          strokeOpacity: 0.46,
          strokeWidth: 1,
          strokeLinecap: 'round',
        }),
        h('circle', { cx: 50, cy: 33, r: 4.5, fill: '#08121c' }),
        h('circle', { cx: 48.1, cy: 30.8, r: 1.5, fill: '#fff9df' }),
        h('circle', { cx: 52.5, cy: 35.2, r: 0.68, fill: '#fff9df', fillOpacity: 0.42 }),
      )

      const closedGroup = h('g', { className: 'dce-closed-group', fill: 'none', strokeLinecap: 'round' },
        h('path', { className: 'dce-lid', d: CLOSED_LID, pathLength: 1, stroke: '#7b4a10', strokeWidth: 7 }),
        h('path', { className: 'dce-lid', d: CLOSED_LID, pathLength: 1, stroke: gold, strokeWidth: 5.1 }),
        h('path', {
          className: 'dce-crease',
          d: 'M30 51.4 C41 57 57 57.8 71 53.8',
          stroke: '#c39a4d',
          opacity: 0.34,
          strokeWidth: 1.4,
        }),
        h('g', { className: 'dce-lashes', stroke: gold, strokeWidth: 2.9 },
          h('path', { d: 'M35.5 45.8 C35.1 48.4 33.8 50.8 31.8 52.9' }),
          h('path', { d: 'M49 48.3 C48.9 51.2 48.1 53.6 46.8 55.8' }),
          h('path', { d: 'M63 48.4 C63.3 51.2 64.3 53.4 66 55.4' }),
        ),
      )

      return h('svg', {
        viewBox: '0 0 96 72',
        width: 42,
        height: 31.5,
        'aria-hidden': 'true',
        focusable: 'false',
        xmlns: 'http://www.w3.org/2000/svg',
      }, defs,
      h('rect', {
        className: 'dce-plate',
        x: 2,
        y: 2,
        width: 92,
        height: 68,
        rx: 16,
        fill: 'url(#dce-plate)',
        stroke: '#f1c75a',
        strokeOpacity: 0.66,
        strokeWidth: 1,
      }),
      h('rect', {
        className: 'dce-plate-inner',
        x: 4.2,
        y: 4.2,
        width: 87.6,
        height: 63.6,
        rx: 14,
        fill: 'none',
        stroke: '#ffd878',
        strokeOpacity: 0.24,
        strokeWidth: 0.8,
      }),
      brow, openGroup, closedGroup, markings)
    }

    const round1 = (value) => Math.round(value * 10) / 10
    const fmt = (value) => {
      const rounded = round1(value)
      return Number.isInteger(rounded) ? String(rounded) : String(rounded)
    }

    const RECIPE_KEY = 'dsh-horus-fitness:recipes:v1'
    const uid = () => (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function'
      ? crypto.randomUUID()
      : 'r' + Date.now().toString(36) + Math.random().toString(36).slice(2))

    function loadRecipes() {
      try {
        const raw = window.localStorage.getItem(RECIPE_KEY)
        if (!raw) return []
        const data = JSON.parse(raw)
        if (!Array.isArray(data)) return []
        return data.filter(item => item && typeof item === 'object').map(item => ({
          id: typeof item.id === 'string' ? item.id : uid(),
          name: typeof item.name === 'string' ? item.name : '',
          ingredients: Array.isArray(item.ingredients)
            ? item.ingredients.filter(ing => ing && typeof ing === 'object').map(ing => ({
              id: typeof ing.id === 'string' ? ing.id : uid(),
              name: typeof ing.name === 'string' ? ing.name : '',
              grams: typeof ing.grams === 'string' ? ing.grams : '',
            }))
            : [],
        }))
      } catch {
        return []
      }
    }

    function persistRecipes(recipes) {
      try { window.localStorage.setItem(RECIPE_KEY, JSON.stringify(recipes)) } catch {}
    }

    const HISTORY_KEY = 'dsh-horus-fitness:history:v1'
    const HISTORY_MAX = 30

    // Values are per 100 g edible portion. Primary source: USDA FoodData Central SR Legacy (2018-04);
    // Chinese tofu entries and mantou are from the China Food Composition Tables (6th ed.).
    // Energy in kJ is calculated from kcal with the factor 4.184.
    // Values are per 100 g edible portion. Primary source: USDA FoodData Central SR Legacy (2018-04);
    // Chinese tofu entries and mantou are from the China Food Composition Tables (6th ed.).
    // Energy in kJ is calculated from kcal with the factor 4.184.
    // Values are per 100 g edible portion. Primary source: USDA FoodData Central SR Legacy (2018-04).
    // Chinese staple foods (rice, noodles, mantou and Chinese tofu types) use the China Food Composition Tables (6th ed.).
    // Energy in kJ is calculated from kcal with the factor 4.184.
    const FOOD_TABLE = [
      // 蛋、奶、豆制品（USDA；豆腐部分采用《中国食物成分表》第6版）
      { keys: ['鸡蛋', '全蛋', '蛋液', 'egg', 'whole egg'], kcal: 143 },
      { keys: ['鸡蛋白', '蛋清', 'egg white'], kcal: 52 },
      { keys: ['鸡蛋黄', '蛋黄', 'egg yolk'], kcal: 322 },
      { keys: ['鸭蛋', 'duck egg'], kcal: 185 },
      { keys: ['鹌鹑蛋', 'quail egg'], kcal: 158 },
      { keys: ['牛奶', '全脂牛奶', '鲜牛奶', 'whole milk', 'milk'], kcal: 61 },
      { keys: ['低脂牛奶', 'lowfat milk', 'low fat milk'], kcal: 42 },
      { keys: ['脱脂牛奶', 'skim milk', 'nonfat milk'], kcal: 34 },
      { keys: ['羊奶', '山羊奶', 'goat milk'], kcal: 69 },
      { keys: ['酸奶', '原味酸奶', 'plain yogurt', 'yogurt'], kcal: 61 },
      { keys: ['希腊酸奶', '无糖希腊酸奶', 'greek yogurt'], kcal: 59 },
      { keys: ['奶酪', '芝士', '切达奶酪', 'cheddar', 'cheese'], kcal: 403 },
      { keys: ['马苏里拉奶酪', '马苏里拉', 'mozzarella'], kcal: 299 },
      { keys: ['奶油奶酪', 'cream cheese'], kcal: 350 },
      { keys: ['帕玛森奶酪', '帕玛森', 'parmesan'], kcal: 420 },
      { keys: ['乳清干酪', 'ricotta'], kcal: 150 },
      { keys: ['黄油', '无盐黄油', '有盐黄油', 'butter'], kcal: 717 },
      { keys: ['淡奶油', '动物奶油', '稀奶油', 'heavy cream', 'whipping cream'], kcal: 340 },
      { keys: ['酸奶油', 'sour cream'], kcal: 198 },
      { keys: ['炼乳', '甜炼乳', 'condensed milk'], kcal: 321 },
      { keys: ['淡奶', '蒸发奶', 'evaporated milk'], kcal: 134 },
      { keys: ['全脂奶粉', '全脂牛奶粉', 'whole milk powder'], kcal: 496 },
      { keys: ['脱脂奶粉', '脱脂牛奶粉', 'nonfat dry milk', 'skim milk powder'], kcal: 362 },
      { keys: ['酪乳粉', 'buttermilk powder'], kcal: 387 },
      { keys: ['豆腐', 'tofu'], kcal: 76 },
      { keys: ['南豆腐', '石膏豆腐'], kcal: 87 },
      { keys: ['北豆腐', '老豆腐', '卤水豆腐'], kcal: 116 },
      { keys: ['内酯豆腐', '盒装嫩豆腐'], kcal: 50 },
      // 肉、禽、鱼、虾
      { keys: ['鸡胸肉', '鸡胸', '鸡肉', 'chicken breast', 'chicken breast raw'], kcal: 120 },
      { keys: ['鸡胸肉（熟）', '鸡胸肉(熟)', '熟鸡胸肉', 'roasted chicken breast', 'cooked chicken breast'], kcal: 165 },
      { keys: ['鸡腿肉', '鸡腿', 'chicken leg'], kcal: 120 },
      { keys: ['牛肉', '瘦牛肉', 'beef'], kcal: 138 },
      { keys: ['牛肉（熟）', '牛肉(熟)', '熟牛肉', 'beef cooked'], kcal: 203 },
      { keys: ['猪肉', '瘦猪肉', 'pork'], kcal: 134 },
      { keys: ['猪肉（熟）', '猪肉(熟)', '熟猪肉', 'pork cooked'], kcal: 201 },
      { keys: ['羊肉', '瘦羊肉', 'lamb'], kcal: 134 },
      { keys: ['羊肉（熟）', '羊肉(熟)', '熟羊肉', 'lamb cooked'], kcal: 206 },
      { keys: ['虾', '虾仁', 'shrimp', 'prawn'], kcal: 71 },
      { keys: ['熟虾', '熟虾仁', 'cooked shrimp'], kcal: 119 },
      { keys: ['三文鱼', '鲑鱼', 'salmon', 'atlantic salmon'], kcal: 208 },
      { keys: ['野生三文鱼', 'wild salmon'], kcal: 142 },
      { keys: ['鳕鱼', 'cod'], kcal: 69 },
      { keys: ['鲈鱼', 'striped bass'], kcal: 97 },
      { keys: ['鲤鱼', 'carp'], kcal: 127 },
      { keys: ['金枪鱼', '吞拿鱼', '水浸金枪鱼', 'tuna'], kcal: 86 },
      { keys: ['鳟鱼', 'trout'], kcal: 141 },
      { keys: ['鱼', '鱼肉', 'fish', 'whitefish'], kcal: 134 },
      // 主食、谷物、薯类
      { keys: ['米饭', '白米饭', '大米饭', '蒸饭', 'rice'], kcal: 116 },
      { keys: ['糙米饭', 'brown rice cooked'], kcal: 123 },
      { keys: ['糯米', '江米', 'glutinous rice'], kcal: 370 },
      { keys: ['糙米', 'brown rice'], kcal: 367 },
      { keys: ['面条', '面条（煮）', '中式面条', '挂面（煮）', '面', 'noodle'], kcal: 107 },
      { keys: ['鸡蛋面', '鸡蛋面（熟）', 'egg noodles', 'noodles'], kcal: 138 },
      { keys: ['意大利面', '意面', 'spaghetti', 'pasta'], kcal: 158 },
      { keys: ['燕麦', '燕麦片', 'oats', 'oatmeal'], kcal: 379 },
      { keys: ['燕麦粥', '熟燕麦', 'cooked oats'], kcal: 71 },
      { keys: ['馒头', '蒸馍'], kcal: 223 },
      { keys: ['面包', '白面包', '吐司', 'bread'], kcal: 266 },
      { keys: ['全麦面包', 'whole wheat bread'], kcal: 252 },
      { keys: ['土豆', '马铃薯', 'potato'], kcal: 77 },
      { keys: ['红薯', '地瓜', '番薯', 'sweet potato'], kcal: 86 },
      { keys: ['山药', '淮山', 'yam'], kcal: 118 },
      { keys: ['芋头', '芋艿', 'taro'], kcal: 112 },
      // 蔬菜类
      { keys: ['大白菜', '白菜', '娃娃菜', 'napa cabbage'], kcal: 16 },
      { keys: ['卷心菜', '圆白菜', '包菜', '甘蓝', 'cabbage'], kcal: 25 },
      { keys: ['紫甘蓝', 'red cabbage'], kcal: 31 },
      { keys: ['菠菜', 'spinach'], kcal: 23 },
      { keys: ['西兰花', '绿花菜', 'broccoli'], kcal: 34 },
      { keys: ['菜花', '花椰菜', 'cauliflower'], kcal: 25 },
      { keys: ['芦笋', 'asparagus'], kcal: 20 },
      { keys: ['芹菜', '西芹', 'celery'], kcal: 14 },
      { keys: ['生菜', '叶用莴苣', 'lettuce'], kcal: 15 },
      { keys: ['球生菜', '西生菜', 'iceberg lettuce'], kcal: 14 },
      { keys: ['罗马生菜', 'romaine lettuce'], kcal: 17 },
      { keys: ['番茄', '西红柿', 'tomato'], kcal: 18 },
      { keys: ['圣女果', '小番茄'], kcal: 18 },
      { keys: ['黄瓜', 'cucumber'], kcal: 15 },
      { keys: ['胡萝卜', 'carrot'], kcal: 41 },
      { keys: ['白萝卜', '萝卜', 'radish'], kcal: 18 },
      { keys: ['洋葱', 'onion'], kcal: 40 },
      { keys: ['青椒', 'green pepper'], kcal: 20 },
      { keys: ['甜椒', '红甜椒', '红椒', '彩椒', 'bell pepper', 'red pepper'], kcal: 26 },
      { keys: ['黄甜椒', '黄椒', 'yellow pepper'], kcal: 27 },
      { keys: ['茄子', 'eggplant'], kcal: 25 },
      { keys: ['西葫芦', 'zucchini'], kcal: 17 },
      { keys: ['南瓜', 'pumpkin'], kcal: 26 },
      { keys: ['冬瓜', 'wax gourd', 'winter melon'], kcal: 13 },
      { keys: ['苦瓜', 'bitter gourd', 'bitter melon'], kcal: 17 },
      { keys: ['大蒜', '蒜', 'garlic'], kcal: 149 },
      { keys: ['生姜', '姜', 'ginger'], kcal: 80 },
      { keys: ['小葱', '香葱', '葱', 'scallion'], kcal: 32 },
      { keys: ['韭葱', 'leeks'], kcal: 61 },
      { keys: ['莲藕', '藕', 'lotus root'], kcal: 74 },
      { keys: ['甜菜根', '红菜头', 'beet'], kcal: 43 },
      { keys: ['竹笋', '笋', 'bamboo shoot'], kcal: 27 },
      { keys: ['四季豆', '豆角', '芸豆', 'snap beans', 'green beans'], kcal: 31 },
      { keys: ['豌豆', '青豆', 'green peas'], kcal: 81 },
      { keys: ['荷兰豆', 'snow peas'], kcal: 42 },
      { keys: ['毛豆', '枝豆', 'edamame'], kcal: 109 },
      { keys: ['绿豆芽', 'mung bean sprouts'], kcal: 30 },
      { keys: ['黄豆芽', 'soybean sprouts'], kcal: 122 },
      { keys: ['香菇', 'shiitake'], kcal: 34 },
      { keys: ['平菇', 'oyster mushroom'], kcal: 33 },
      { keys: ['金针菇', 'enoki'], kcal: 37 },
      { keys: ['口蘑', '白蘑菇', '蘑菇', 'white mushroom'], kcal: 22 },
      { keys: ['海带', '海带丝', 'kelp'], kcal: 43 },
      { keys: ['秋葵', 'okra'], kcal: 33 },
      { keys: ['羽衣甘蓝', 'kale'], kcal: 35 },
      { keys: ['抱子甘蓝', 'brussels sprouts'], kcal: 43 },
      { keys: ['西洋菜', 'watercress'], kcal: 11 },
      { keys: ['芝麻菜', 'arugula'], kcal: 25 },
      { keys: ['西兰花苔', 'broccoli raab'], kcal: 22 },
      { keys: ['红薯叶', '地瓜叶', 'sweet potato leaves'], kcal: 42 },
      { keys: ['玉米', '甜玉米', 'corn'], kcal: 86 },
      { keys: ['番茄泥', '番茄茸', 'tomato puree'], kcal: 38 },
      // 水果与瓜类
      { keys: ['苹果', 'apple'], kcal: 52 },
      { keys: ['香蕉', 'banana'], kcal: 89 },
      { keys: ['橙子', '橙', 'orange'], kcal: 47 },
      { keys: ['橘子', '柑橘', '砂糖橘', 'mandarin', 'tangerine'], kcal: 53 },
      { keys: ['柚子', '白柚', 'pomelo', 'pummelo'], kcal: 38 },
      { keys: ['西柚', '葡萄柚', '红心西柚', 'grapefruit'], kcal: 42 },
      { keys: ['柠檬', 'lemon'], kcal: 29 },
      { keys: ['草莓', 'strawberry'], kcal: 32 },
      { keys: ['蓝莓', 'blueberry'], kcal: 57 },
      { keys: ['树莓', '覆盆子', 'raspberry'], kcal: 52 },
      { keys: ['黑莓', 'blackberry'], kcal: 43 },
      { keys: ['葡萄', '提子', 'grape', 'grapes'], kcal: 69 },
      { keys: ['葡萄干', 'raisins'], kcal: 299 },
      { keys: ['西瓜', 'watermelon'], kcal: 30 },
      { keys: ['哈密瓜', '甜瓜', '香瓜', 'cantaloupe'], kcal: 34 },
      { keys: ['蜜瓜', '白兰瓜', 'honeydew'], kcal: 36 },
      { keys: ['木瓜', 'papaya'], kcal: 43 },
      { keys: ['芒果', 'mango'], kcal: 60 },
      { keys: ['菠萝', '凤梨', 'pineapple'], kcal: 50 },
      { keys: ['猕猴桃', '奇异果', 'kiwi', 'kiwifruit'], kcal: 61 },
      { keys: ['黄金奇异果', '金奇异果', 'gold kiwi'], kcal: 63 },
      { keys: ['桃子', '桃', 'peach'], kcal: 39 },
      { keys: ['油桃', 'nectarine'], kcal: 44 },
      { keys: ['梨', '梨子', 'pear'], kcal: 57 },
      { keys: ['樱桃', '车厘子', 'cherry'], kcal: 63 },
      { keys: ['李子', 'plum'], kcal: 46 },
      { keys: ['杏', '杏子', 'apricot'], kcal: 48 },
      { keys: ['石榴', 'pomegranate'], kcal: 83 },
      { keys: ['柿子', 'persimmon'], kcal: 70 },
      { keys: ['荔枝', 'lychee'], kcal: 66 },
      { keys: ['龙眼', '桂圆', 'longan'], kcal: 60 },
      { keys: ['椰肉', '椰子肉', 'coconut meat'], kcal: 354 },
      { keys: ['牛油果', '鳄梨', 'avocado'], kcal: 160 },
      { keys: ['蔓越莓', 'cranberry'], kcal: 46 },
      { keys: ['无花果', 'fig'], kcal: 74 },
      { keys: ['桑葚', '桑椹', 'mulberry'], kcal: 43 },
      { keys: ['杨桃', 'starfruit'], kcal: 31 },
      { keys: ['榴莲', 'durian'], kcal: 147 },
      { keys: ['鲜枣', '冬枣', '枣', 'jujube'], kcal: 79 },
      { keys: ['椰枣', 'dates'], kcal: 277 },
      { keys: ['西梅干', '西梅脯', 'prunes'], kcal: 240 },
      { keys: ['百香果', '西番莲', 'passion fruit'], kcal: 97 },
      { keys: ['番石榴', '芭乐', 'guava'], kcal: 68 },
      { keys: ['菠萝蜜', 'jackfruit'], kcal: 95 },
      { keys: ['枇杷', 'loquat'], kcal: 47 },
      // 烘焙材料：粉类、膨松剂、糖与乳脂
      { keys: ['面粉', '小麦粉', '中筋面粉', 'all-purpose flour', 'flour'], kcal: 364 },
      { keys: ['低筋面粉', '蛋糕粉', 'cake flour'], kcal: 362 },
      { keys: ['高筋面粉', '面包粉', 'bread flour'], kcal: 361 },
      { keys: ['全麦面粉', 'whole wheat flour'], kcal: 340 },
      { keys: ['玉米淀粉', '生粉', '淀粉', 'cornstarch'], kcal: 381 },
      { keys: ['白米粉', '大米粉', 'rice flour'], kcal: 366 },
      { keys: ['糙米粉', 'brown rice flour'], kcal: 363 },
      { keys: ['泡打粉', '发酵粉', 'baking powder'], kcal: 53 },
      { keys: ['小苏打', '苏打粉', 'baking soda'], kcal: 0 },
      { keys: ['塔塔粉', 'cream of tartar'], kcal: 258 },
      { keys: ['干酵母', '酵母', 'instant yeast', 'active dry yeast'], kcal: 325 },
      { keys: ['白砂糖', '白糖', '砂糖', '绵白糖', '糖', 'granulated sugar', 'sugar'], kcal: 387 },
      { keys: ['糖粉', '糖霜', 'powdered sugar'], kcal: 389 },
      { keys: ['红糖', '黑糖', 'brown sugar'], kcal: 380 },
      { keys: ['蜂蜜', 'honey'], kcal: 304 },
      { keys: ['枫糖浆', '枫糖', 'maple syrup'], kcal: 270 },
      { keys: ['糖蜜', 'molasses'], kcal: 290 },
      { keys: ['甘蔗糖浆', '糖浆', 'cane syrup'], kcal: 269 },
      { keys: ['椰子油', 'coconut oil'], kcal: 892 },
      { keys: ['橄榄油', 'olive oil'], kcal: 884 },
      { keys: ['植物油', '色拉油', '大豆油', '花生油', '菜籽油', '玉米油', '葵花籽油', '葵花油', '芝麻油', '香油', '米糠油', '核桃油', '葡萄籽油', '棕榈油', 'vegetable oil', 'soybean oil'], kcal: 884 },
      { keys: ['猪油', 'lard'], kcal: 902 },
      { keys: ['起酥油', 'shortening'], kcal: 884 },
      { keys: ['人造黄油', '植物黄油', 'margarine'], kcal: 717 },
      { keys: ['喷射奶油', '罐装打发奶油', 'whipped cream'], kcal: 257 },
      { keys: ['可可粉', '无糖可可粉', 'cocoa powder'], kcal: 228 },
      { keys: ['黑巧克力', '黑巧克力70-85%', 'dark chocolate'], kcal: 598 },
      { keys: ['无糖烘焙巧克力', '烘焙巧克力', 'baking chocolate'], kcal: 642 },
      { keys: ['可可脂', 'cocoa butter'], kcal: 884 },
      { keys: ['香草精', 'vanilla extract'], kcal: 288 },
      { keys: ['肉桂粉', '肉桂', 'cinnamon'], kcal: 247 },
      { keys: ['吉利丁粉', '明胶粉', '鱼胶粉', 'gelatin'], kcal: 335 },
      { keys: ['椰浆', '椰奶', 'coconut milk'], kcal: 197 },
      { keys: ['椰浆浓缩液', '椰奶油', 'coconut cream'], kcal: 330 },
      // 坚果、种子与调味料
      { keys: ['杏仁', '巴旦木', 'almond', 'almonds'], kcal: 579 },
      { keys: ['核桃', '核桃仁', 'walnut', 'walnuts'], kcal: 654 },
      { keys: ['腰果', 'cashew', 'cashews'], kcal: 553 },
      { keys: ['榛子', 'hazelnut', 'hazelnuts'], kcal: 628 },
      { keys: ['开心果', 'pistachio', 'pistachios'], kcal: 560 },
      { keys: ['白芝麻', '芝麻', 'sesame', 'sesame seeds'], kcal: 573 },
      { keys: ['奇亚籽', 'chia seeds'], kcal: 486 },
      { keys: ['亚麻籽', 'flaxseed', 'flax seeds'], kcal: 534 },
      { keys: ['南瓜籽', '南瓜子', 'pumpkin seeds'], kcal: 559 },
      { keys: ['葵花籽', '葵花籽仁', '瓜子仁', 'sunflower seeds'], kcal: 584 },
      { keys: ['椰蓉', '椰丝', 'desiccated coconut'], kcal: 660 },
      { keys: ['花生', '花生米', 'peanut', 'peanuts'], kcal: 567 },
      { keys: ['盐', '食盐', 'salt'], kcal: 0 },
      { keys: ['酱油', '生抽', '老抽', 'soy sauce'], kcal: 53 },
    ]

    function foodKJPer100(name) {
      if (!name) return null
      const n = String(name).trim().toLowerCase()
      if (!n) return null
      let best = null
      for (const food of FOOD_TABLE) {
        const kj = Math.round(food.kcal * 4.184)
        for (const rawKey of food.keys) {
          const key = rawKey.toLowerCase()
          if (n === key) return kj
          if (key.length >= 2 && n.includes(key)) {
            if (!best || key.length > best.len) best = { len: key.length, kj, ambiguous: false }
            else if (key.length === best.len && kj !== best.kj) best.ambiguous = true
          }
        }
      }
      return best && !best.ambiguous ? best.kj : null
    }

    function recipeTotalKJ(recipe) {
      let total = 0
      for (const ing of recipe.ingredients) {
        const grams = Number.parseFloat(ing.grams)
        if (!Number.isFinite(grams) || grams <= 0) continue
        const per100 = foodKJPer100(ing.name)
        if (per100 !== null) total += grams * per100 / 100
      }
      return Math.round(total)
    }

    function loadHistory() {
      try {
        const raw = window.localStorage.getItem(HISTORY_KEY)
        if (!raw) return []
        const data = JSON.parse(raw)
        return Array.isArray(data) ? data.filter(item => item && typeof item === 'object').slice(0, HISTORY_MAX) : []
      } catch { return [] }
    }

    function persistHistory(history) {
      try { window.localStorage.setItem(HISTORY_KEY, JSON.stringify(history.slice(0, HISTORY_MAX))) } catch {}
    }

    function NumberField({ label, unit, value, onChange, placeholder, min, max, step }) {
      return h('label', { className: 'dce-field' },
        h('span', { className: 'dce-field-label' }, label),
        h('span', { className: 'dce-input-wrap' },
          h('input', {
            type: 'number',
            inputMode: 'decimal',
            className: 'dce-input',
            value,
            placeholder,
            min,
            max,
            step,
            onChange: event => onChange(event.target.value),
          }),
          unit ? h('span', { className: 'dce-unit' }, unit) : null,
        ),
      )
    }

    function GenderField({ label, value, onChange, t }) {
      return h('label', { className: 'dce-field' },
        h('span', { className: 'dce-field-label' }, label),
        h('span', { className: 'dce-select-wrap' },
          h('select', { className: 'dce-input dce-select', value, onChange: event => onChange(event.target.value) },
            h('option', { value: 'male' }, t('male')),
            h('option', { value: 'female' }, t('female')),
          ),
          h('span', { className: 'dce-select-chevron' }, h(ChevronIcon)),
        ),
      )
    }

    function BackIcon() {
      return h('svg', { viewBox: '0 0 16 16', width: 14, height: 14, 'aria-hidden': 'true', focusable: 'false' },
        h('path', {
          d: 'M12 3.4 C8.4 4.5 6.3 6.4 6.3 8 C6.3 9.6 8.4 11.5 12 12.6 M6.6 8 H2.8 M2.8 8 L5 5.8 M2.8 8 L5 10.2',
          fill: 'none',
          stroke: 'currentColor',
          strokeWidth: 1.7,
          strokeLinecap: 'round',
          strokeLinejoin: 'round',
        }),
      )
    }

    function ChevronIcon() {
      return h('svg', { viewBox: '0 0 16 16', width: 12, height: 12, 'aria-hidden': 'true', focusable: 'false' },
        h('path', {
          d: 'M3.5 5.75 L8 10.25 L12.5 5.75',
          fill: 'none',
          stroke: 'currentColor',
          strokeWidth: 1.7,
          strokeLinecap: 'round',
          strokeLinejoin: 'round',
        }),
      )
    }

    function XIcon() {
      return h('svg', { viewBox: '0 0 16 16', width: 12, height: 12, 'aria-hidden': 'true', focusable: 'false' },
        h('path', {
          d: 'M4.2 4.2 L11.8 11.8 M11.8 4.2 L4.2 11.8',
          fill: 'none',
          stroke: 'currentColor',
          strokeWidth: 1.8,
          strokeLinecap: 'round',
        }),
      )
    }

    function PlusIcon() {
      return h('svg', { viewBox: '0 0 16 16', width: 14, height: 14, 'aria-hidden': 'true', focusable: 'false' },
        h('circle', { cx: 8, cy: 8, r: 6.2, fill: 'none', stroke: 'currentColor', strokeWidth: 1.2, opacity: 0.72 }),
        h('path', {
          d: 'M8 4.8 V11.2 M4.8 8 H11.2',
          fill: 'none',
          stroke: 'currentColor',
          strokeWidth: 1.6,
          strokeLinecap: 'round',
        }),
      )
    }

    function PanelHeader({ title, onBack, t }) {
      return h('div', { className: 'dce-panel-header' },
        h('button', {
          type: 'button',
          className: 'dce-back',
          'aria-label': t('back'),
          title: t('back'),
          onClick: onBack,
        }, h(BackIcon)),
        h('span', { className: 'dce-panel-header-title' }, title),
      )
    }

    function ResultRow({ label, value, unit }) {
      return h('div', { className: 'dce-result-row' },
        h('span', { className: 'dce-result-label' }, label),
        h('span', { className: 'dce-result-value' },
          value,
          unit ? h('span', { className: 'dce-result-unit' }, '\u00A0' + unit) : null,
        ),
      )
    }

    function RecipeRow({ recipe, t, onOpen, onDelete }) {
      return h('div', { className: 'dce-recipe-row' },
        h('button', { type: 'button', className: 'dce-recipe-open', onClick: onOpen },
          h('span', { className: 'dce-recipe-name' }, recipe.name.trim() ? recipe.name : t('untitledRecipe')),
          h('span', { className: 'dce-recipe-meta' },
            h('span', { className: 'dce-recipe-count' }, t('ingredientCount', { count: recipe.ingredients.length })),
            h('span', { className: 'dce-recipe-kj' }, recipeTotalKJ(recipe) + ' KJ'),
          ),
        ),
        h('button', {
          type: 'button',
          className: 'dce-recipe-delete',
          'aria-label': t('delete'),
          title: t('delete'),
          onClick: onDelete,
        }, h(XIcon)),
      )
    }

    function RecipesScreen({ t, recipes, onBack, onAdd, onOpen, onDelete }) {
      return h('div', { className: 'dce-panel' },
        h(PanelHeader, { title: t('fn3Name'), onBack, t }),
        h('button', { type: 'button', className: 'dce-compute', onClick: onAdd }, h(PlusIcon), h('span', null, t('addRecipe'))),
        recipes.length === 0
          ? h('div', { className: 'dce-empty' }, t('emptyRecipes'))
          : h('div', { className: 'dce-recipe-list' },
              recipes.map(recipe => h(RecipeRow, {
                key: recipe.id,
                recipe,
                t,
                onOpen: () => onOpen(recipe.id),
                onDelete: () => onDelete(recipe.id),
              })),
            ),
      )
    }

    function IngredientRow({ ingredient, t, onChange, onRemove }) {
      return h('div', { className: 'dce-ingredient-row' },
        h('input', {
          type: 'text',
          className: 'dce-input dce-ingredient-name',
          value: ingredient.name,
          placeholder: t('ingredientName'),
          onChange: event => onChange({ name: event.target.value }),
        }),
        h('input', {
          type: 'number',
          inputMode: 'decimal',
          className: 'dce-input dce-ingredient-grams',
          value: ingredient.grams,
          placeholder: t('grams'),
          onChange: event => onChange({ grams: event.target.value }),
        }),
        h('span', { className: 'dce-unit' }, 'g'),
        h('button', {
          type: 'button',
          className: 'dce-ingredient-remove',
          'aria-label': t('deleteIngredient'),
          title: t('deleteIngredient'),
          onClick: onRemove,
        }, h(XIcon)),
      )
    }

    function RecipeDetailScreen({ t, recipe, onBack, onSave }) {
      const [name, setName] = useState(recipe ? recipe.name : '')
      const [ingredients, setIngredients] = useState(() => (recipe ? recipe.ingredients.map(ing => ({ ...ing })) : []))

      const addIngredient = () => setIngredients(list => [...list, { id: uid(), name: '', grams: '' }])
      const removeIngredient = (id) => setIngredients(list => list.filter(ing => ing.id !== id))
      const updateIngredient = (id, patch) => setIngredients(list => list.map(ing => (ing.id === id ? { ...ing, ...patch } : ing)))
      const save = () => onSave({ ...recipe, name, ingredients })

      return h('div', { className: 'dce-panel' },
        h(PanelHeader, { title: t('fn3Name'), onBack, t }),
        h('label', { className: 'dce-field' },
          h('span', { className: 'dce-field-label' }, t('recipeName')),
          h('input', {
            type: 'text',
            className: 'dce-input',
            value: name,
            placeholder: t('recipeNamePlaceholder'),
            onChange: event => setName(event.target.value),
          }),
        ),
        h('button', { type: 'button', className: 'dce-secondary', onClick: addIngredient }, h(PlusIcon), h('span', null, t('addIngredient'))),
        ingredients.length === 0
          ? h('div', { className: 'dce-empty' }, t('noIngredients'))
          : h('div', { className: 'dce-ingredient-list' },
              ingredients.map(ing => h(IngredientRow, {
                key: ing.id,
                ingredient: ing,
                t,
                onChange: patch => updateIngredient(ing.id, patch),
                onRemove: () => removeIngredient(ing.id),
              })),
            ),
        h('button', { type: 'button', className: 'dce-compute', onClick: save }, t('saveRecipe')),
      )
    }

    function MenuPanel({ t, onSelect }) {
      return h('div', { className: 'dce-panel' },
        h('div', { className: 'dce-panel-title' }, t('menuTitle')),
        h('button', { type: 'button', className: 'dce-menu-item', onClick: () => onSelect('body') },
          h('span', { className: 'dce-menu-item-name' }, t('bodyName')),
          h('span', { className: 'dce-menu-item-desc' }, t('bodyDesc')),
        ),
        h('button', { type: 'button', className: 'dce-menu-item', onClick: () => onSelect('recipes') },
          h('span', { className: 'dce-menu-item-name' }, t('fn3Name')),
          h('span', { className: 'dce-menu-item-desc' }, t('fn3Desc')),
        ),
      )
    }

    function HistoryRow({ item, t }) {
      const when = new Date(item.ts).toLocaleString()
      const summary = [
        `${t('weight')}${item.weight}kg`,
        `${t('protein')}${item.protein}g`,
        `${t('carbs')}${item.carbs}g`,
        `${t('fat')}${item.fat}g`,
        `${t('bmi')}${item.bmi}`,
        `${t('bodyFat')}${item.bodyFat}%`,
      ].join(' \u00B7 ')
      return h('div', { className: 'dce-history-row' },
        h('div', { className: 'dce-history-time' }, when),
        h('div', { className: 'dce-history-summary' }, summary),
      )
    }

    function BodyPanel({ t, onBack }) {
      const [height, setHeight] = useState('')
      const [weight, setWeight] = useState('')
      const [age, setAge] = useState('')
      const [gender, setGender] = useState('male')
      const [exercise, setExercise] = useState('')
      const [result, setResult] = useState(null)
      const [error, setError] = useState('')
      const [history, setHistory] = useState(loadHistory)

      const compute = () => {
        const hCm = Number.parseFloat(height)
        const wKg = Number.parseFloat(weight)
        const ageYears = Number.parseFloat(age)
        const hours = Number.parseFloat(exercise)
        if (!Number.isFinite(hCm) || hCm <= 0 ||
            !Number.isFinite(wKg) || wKg <= 0 ||
            !Number.isFinite(ageYears) || ageYears < 0 ||
            !Number.isFinite(hours) || hours < 0 || hours > 10) {
          setError(t('invalid'))
          setResult(null)
          return
        }

        const roundedHours = Math.round(hours)
        let carbP, protP, fatP
        if (roundedHours <= 3) { carbP = 2.2; protP = 1.4; fatP = 0.8 }
        else if (roundedHours <= 5) { carbP = 2.5; protP = 1.7; fatP = 0.9 }
        else if (roundedHours <= 7) { carbP = 3.0; protP = 1.7; fatP = 1.0 }
        else { carbP = 3.5; protP = 1.8; fatP = 1.0 }

        const heightM = hCm / 100
        const bmi = wKg / (heightM * heightM)
        const sex = gender === 'male' ? 1 : 0
        let bodyFat = 1.20 * bmi + 0.23 * ageYears - 10.8 * sex - 5.4
        if (bodyFat < 0) bodyFat = 0

        const entry = {
          ts: Date.now(),
          height: hCm,
          weight: wKg,
          sex,
          age: ageYears,
          hours,
          protein: fmt(wKg * protP),
          carbs: fmt(wKg * carbP),
          fat: fmt(wKg * fatP),
          bmi: fmt(bmi),
          bodyFat: fmt(bodyFat),
        }

        setError('')
        setResult(entry)
        const next = [entry, ...history].slice(0, HISTORY_MAX)
        setHistory(next)
        persistHistory(next)
      }

      return h('div', { className: 'dce-panel' },
        h(PanelHeader, { title: t('bodyName'), onBack, t }),
        h('div', { className: 'dce-row' },
          h(NumberField, { label: t('height'), unit: 'cm', value: height, onChange: setHeight, placeholder: '175' }),
          h(NumberField, { label: t('weight'), unit: 'kg', value: weight, onChange: setWeight, placeholder: '70' }),
        ),
        h('div', { className: 'dce-row' },
          h(NumberField, { label: t('age'), unit: t('years'), value: age, onChange: setAge, placeholder: '30' }),
          h(GenderField, { label: t('gender'), value: gender, onChange: setGender, t }),
        ),
        h(NumberField, { label: t('exercise'), unit: t('hoursUnit'), value: exercise, onChange: setExercise, placeholder: '0-10', min: '0', max: '10', step: '0.1' }),
        h('button', { type: 'button', className: 'dce-compute', onClick: compute }, t('compute')),
        error ? h('div', { className: 'dce-error' }, error) : null,
        result ? h(React.Fragment, null,
          h('div', { className: 'dce-result' },
            h('div', { className: 'dce-result-caption' }, t('daily')),
            h(ResultRow, { label: t('protein'), value: result.protein, unit: 'g' }),
            h(ResultRow, { label: t('carbs'), value: result.carbs, unit: 'g' }),
            h(ResultRow, { label: t('fat'), value: result.fat, unit: 'g' }),
          ),
          h('div', { className: 'dce-result' },
            h(ResultRow, { label: t('bmi'), value: result.bmi, unit: 'kg/m\u00B2' }),
            h(ResultRow, { label: t('bodyFat'), value: result.bodyFat, unit: '%' }),
          ),
        ) : null,
        h('div', { className: 'dce-history-title' }, t('history')),
        history.length === 0
          ? h('div', { className: 'dce-empty' }, t('historyEmpty'))
          : h('div', { className: 'dce-history-list' },
              history.map((item, index) => h(HistoryRow, { key: item.ts + ':' + index, item, t })),
            ),
        h('div', { className: 'dce-credit' }, t('credit')),
      )
    }

    function TaskPanel({ t }) {
      const [screen, setScreen] = useState('menu')
      const [selectedId, setSelectedId] = useState(null)
      const [recipes, setRecipes] = useState(loadRecipes)

      const addRecipe = () => {
        const id = uid()
        const recipe = { id, name: '', ingredients: [] }
        const next = [...recipes, recipe]
        setRecipes(next)
        persistRecipes(next)
        setSelectedId(id)
        setScreen('recipe-detail')
      }

      const deleteRecipe = (id) => {
        const next = recipes.filter(recipe => recipe.id !== id)
        setRecipes(next)
        persistRecipes(next)
      }

      const saveRecipe = (recipe) => {
        const next = recipes.map(item => (item.id === recipe.id ? recipe : item))
        setRecipes(next)
        persistRecipes(next)
        setScreen('recipes')
      }

      if (screen === 'body') return h(BodyPanel, { t, onBack: () => setScreen('menu') })
      if (screen === 'recipes') {
        return h(RecipesScreen, {
          t,
          recipes,
          onBack: () => setScreen('menu'),
          onAdd: addRecipe,
          onOpen: (id) => { setSelectedId(id); setScreen('recipe-detail') },
          onDelete: deleteRecipe,
        })
      }
      if (screen === 'recipe-detail') {
        const recipe = recipes.find(item => item.id === selectedId)
        if (!recipe) {
          return h(RecipesScreen, {
            t,
            recipes,
            onBack: () => setScreen('menu'),
            onAdd: addRecipe,
            onOpen: (id) => { setSelectedId(id); setScreen('recipe-detail') },
            onDelete: deleteRecipe,
          })
        }
        return h(RecipeDetailScreen, {
          t,
          key: selectedId,
          recipe,
          onBack: () => setScreen('recipes'),
          onSave: saveRecipe,
        })
      }
      return h(MenuPanel, { t, onSelect: setScreen })
    }

    const inject = ['slots', 'locale']

    function apply(ctx) {
      if (typeof document === 'undefined' || !document.documentElement.hasAttribute('data-windows-titlebar')) return
      ctx.effect(() => ctx.locale.register(NS, MESSAGES), 'dsh-horus-fitness: locale')
      const t = ctx.locale.bind(NS)
      const subscribe = (onChange) => ctx.locale.subscribe(onChange)
      const getSnapshot = () => ctx.locale.getSnapshot()

      function EyeToggle() {
        useSyncExternalStore(subscribe, getSnapshot)
        const [open, setOpen] = useState(false)
        const actionLabel = t(open ? 'actionClose' : 'actionOpen')
        const status = t(open ? 'stateOpen' : 'stateClose')
        return h(React.Fragment, null,
          h('style', null, CSS),
          h('div', { className: 'dce-anchor' },
            h('button', {
              type: 'button',
              className: 'dce-button',
              'aria-label': actionLabel,
              title: actionLabel,
              'aria-expanded': open,
              'data-eye-state': open ? 'open' : 'closed',
              onClick: () => setOpen(value => !value),
            }, h(EyeArt)),
            open ? h(TaskPanel, { t }) : null,
            h('span', {
              className: 'dce-sr-only',
              role: 'status',
              'aria-live': 'polite',
            }, status),
          ),
        )
      }

      ctx.slots.inject('shell.overlay', () => ctx.slots.register({
        name: 'shell.overlay',
        id: 'dsh-horus-fitness',
        order: -10,
      }, EyeToggle))
    }

    return { inject, apply }
  },
})
