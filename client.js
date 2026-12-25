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
        energyTitle: '每日应摄入热量范围',
        energySub: '维持当前体重 · 日常活动',
        energyNote: 'Mifflin–St Jeor 基础代谢 × 日常活动系数 1.20–1.35；不依赖运动时长，不含专项运动。',
        energyAdult: '每日热量范围仅按成年人（18 岁及以上）公式估算。',
        energyRangeShort: '每日热量',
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
        notesName: '记事簿',
        notesDesc: '事项 · 日期范围 · 单独花销',
        addNote: '新建事项',
        noteTitle: '事项名称',
        noteTitlePlaceholder: '例如：缴房租、旅行预算',
        noteStart: '开始日期',
        noteEnd: '结束日期',
        noteAmount: '单独花销（人民币）',
        yuan: '元',
        noteSave: '保存事项',
        notesEmpty: '还没有事项，点“新建事项”开始记录。',
        noteCount: '{count} 条事项',
        noteTotal: '合计花销',
        noteDaysCount: '{count} 天',
        noteRangeHint: '日期范围包含起止两天；每笔花销只属于当前事项。',
        noteErrorTitle: '请填写事项名称。',
        noteErrorDate: '请选择有效的开始与结束日期，结束日期不能早于开始日期。',
        noteErrorAmount: '请输入有效的人民币花销（非负数，最多两位小数）。',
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
        energyTitle: 'Daily calorie range',
        energySub: 'Maintain current weight · everyday activity',
        energyNote: 'Mifflin–St Jeor BMR × everyday activity factor 1.20–1.35; does not use exercise duration or include dedicated exercise.',
        energyAdult: 'The daily calorie range is estimated for adults (18+) only.',
        energyRangeShort: 'Daily calories',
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
        notesName: 'Notebook',
        notesDesc: 'Plans · date range · individual expense',
        addNote: 'New item',
        noteTitle: 'Item name',
        noteTitlePlaceholder: 'e.g. Rent, travel budget',
        noteStart: 'Start date',
        noteEnd: 'End date',
        noteAmount: 'Expense (CNY)',
        yuan: 'CNY',
        noteSave: 'Save item',
        notesEmpty: 'No items yet. Tap "New item" to start.',
        noteCount: '{count} items',
        noteTotal: 'Total expense',
        noteDaysCount: '{count} days',
        noteRangeHint: 'The date range includes both start and end dates; each expense belongs only to its own item.',
        noteErrorTitle: 'Enter an item name.',
        noteErrorDate: 'Choose valid start and end dates; the end date cannot be earlier than the start date.',
        noteErrorAmount: 'Enter a valid CNY amount (non-negative, at most two decimal places).',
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
.dce-energy {
  position: relative;
  display: flex;
  flex-direction: column;
  gap: 8px;
  padding: 10px 11px;
  overflow: hidden;
  border: 1px solid color-mix(in srgb, var(--dce-gold) 72%, var(--dce-border));
  border-radius: 10px;
  background:
    radial-gradient(circle at 95% 0%, color-mix(in srgb, var(--dce-gold) 18%, transparent), transparent 48%),
    linear-gradient(155deg, #1b4a5e 0%, #12384f 58%, #0e2e46 100%);
  box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.1), 0 4px 12px rgba(0, 0, 0, 0.2);
}
.dce-energy::before {
  content: '';
  position: absolute;
  left: 0;
  top: 11px;
  bottom: 11px;
  width: 3px;
  border-radius: 0 3px 3px 0;
  background: linear-gradient(180deg, var(--dce-gold-soft), var(--dce-gold-deep));
  box-shadow: 0 0 9px color-mix(in srgb, var(--dce-gold) 40%, transparent);
}
.dce-energy-head {
  display: flex;
  flex-wrap: wrap;
  align-items: baseline;
  justify-content: space-between;
  gap: 2px 8px;
  padding-left: 3px;
}
.dce-energy-title {
  color: var(--dce-gold-soft);
  font-size: 12.5px;
  font-weight: 700;
  letter-spacing: 0.04em;
}
.dce-energy-sub {
  color: var(--dce-muted);
  font-size: 10px;
}
.dce-energy-values {
  display: grid;
  grid-template-columns: 1.12fr 1fr;
  align-items: stretch;
  gap: 6px;
}
.dce-energy-main,
.dce-energy-alt {
  display: flex;
  align-items: baseline;
  gap: 2px;
  padding: 6px 7px;
  border-radius: 8px;
  white-space: nowrap;
}
.dce-energy-main {
  border: 1px solid color-mix(in srgb, var(--dce-gold) 50%, transparent);
  background: rgba(7, 30, 48, 0.52);
  color: var(--dce-gold-soft);
}
.dce-energy-alt {
  border: 1px solid rgba(116, 221, 210, 0.28);
  background: rgba(7, 30, 48, 0.34);
  color: #a3f2e9;
}
.dce-energy-main b,
.dce-energy-alt b {
  font-variant-numeric: tabular-nums;
  font-family: Georgia, "Times New Roman", serif;
  font-size: 20px;
  font-weight: 700;
  line-height: 1.12;
  letter-spacing: 0.01em;
}
.dce-energy-main span,
.dce-energy-alt span {
  font-size: 10px;
  opacity: 0.86;
}
.dce-energy-note {
  padding-left: 3px;
  color: var(--dce-muted);
  font-size: 10px;
  line-height: 1.55;
}
.dce-energy-adult-only {
  background: linear-gradient(160deg, #12374f 0%, #0d2b43 100%);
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
.dce-recipe-kcal {
  color: var(--dce-muted);
  font-size: 12px;
  font-variant-numeric: tabular-nums;
}
.dce-note-summary {
  display: flex;
  justify-content: space-between;
  align-items: baseline;
  gap: 8px;
  padding: 0 2px;
  color: var(--dce-muted);
  font-size: 12px;
}
.dce-note-total {
  color: var(--dce-gold-soft);
  font-weight: 600;
  font-variant-numeric: tabular-nums;
}
.dce-note-list {
  display: flex;
  flex-direction: column;
  gap: 6px;
  max-height: 300px;
  padding: 4px;
  box-sizing: border-box;
  overflow-y: auto;
}
.dce-note-row {
  display: flex;
  align-items: center;
  gap: 6px;
}
.dce-note-card {
  flex: 1;
  min-width: 0;
  padding: 9px 10px;
  border: 1px solid var(--dce-border-soft);
  border-left: 2px solid var(--dce-gold);
  border-radius: 8px;
  background: linear-gradient(180deg, #164461 0%, #103652 100%);
  box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.05), 0 2px 5px rgba(0, 0, 0, 0.16);
}
.dce-note-title {
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  color: var(--dce-cream);
  font-size: 13px;
  font-weight: 600;
}
.dce-note-meta {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 4px 7px;
  margin-top: 4px;
  color: var(--dce-muted);
  font-size: 11px;
  line-height: 1.5;
}
.dce-note-dates { font-variant-numeric: tabular-nums; }
.dce-note-days { color: var(--dce-gold-soft); opacity: 0.85; }
.dce-note-amount {
  margin-left: auto;
  color: var(--dce-gold-soft);
  font-weight: 700;
  font-variant-numeric: tabular-nums;
  white-space: nowrap;
}
.dce-note-hint {
  margin: 0;
  padding: 0 2px;
  color: var(--dce-muted);
  font-size: 11px;
  line-height: 1.55;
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

    const NOTES_KEY = 'dsh-horus-fitness:notes:v1'

    function todayISO() {
      const now = new Date()
      const pad = (value) => String(value).padStart(2, '0')
      return now.getFullYear() + '-' + pad(now.getMonth() + 1) + '-' + pad(now.getDate())
    }

    function isValidISODate(value) {
      if (!/^\d{4}-\d{2}-\d{2}$/.test(String(value))) return false
      const parsed = new Date(value + 'T00:00:00Z')
      return !Number.isNaN(parsed.getTime()) && parsed.toISOString().slice(0, 10) === value
    }

    function noteDays(startDate, endDate) {
      return Math.round((Date.parse(endDate + 'T00:00:00Z') - Date.parse(startDate + 'T00:00:00Z')) / 86400000) + 1
    }

    function parseCNYToCents(input) {
      const raw = String(input == null ? '' : input).trim()
      if (!/^(?:\d+|\d*\.\d{1,2})$/.test(raw)) return null
      const parts = raw.split('.')
      const whole = Number.parseInt(parts[0] || '0', 10)
      const fraction = (parts[1] || '').padEnd(2, '0')
      const cents = whole * 100 + Number.parseInt(fraction || '0', 10)
      if (!Number.isSafeInteger(cents) || cents < 0 || cents > 99999999999) return null
      return cents
    }

    function formatCNY(cents) {
      const safe = Number.isFinite(cents) ? Math.max(0, Math.round(cents)) : 0
      const yuan = String(Math.floor(safe / 100)).replace(/\B(?=(\d{3})+(?!\d))/g, ',')
      return '¥' + yuan + '.' + String(safe % 100).padStart(2, '0')
    }

    function loadNotes() {
      try {
        const raw = window.localStorage.getItem(NOTES_KEY)
        if (!raw) return []
        const data = JSON.parse(raw)
        if (!Array.isArray(data)) return []
        return data.filter(item => item && typeof item === 'object').map(item => ({
          id: typeof item.id === 'string' ? item.id : uid(),
          title: typeof item.title === 'string' ? item.title : '',
          startDate: typeof item.startDate === 'string' ? item.startDate : '',
          endDate: typeof item.endDate === 'string' ? item.endDate : '',
          expenseCents: Number.isInteger(item.expenseCents) ? item.expenseCents : -1,
        })).filter(note => note.title.trim() && isValidISODate(note.startDate)
          && isValidISODate(note.endDate) && note.endDate >= note.startDate
          && Number.isInteger(note.expenseCents) && note.expenseCents >= 0)
      } catch {
        return []
      }
    }

    function persistNotes(notes) {
      try { window.localStorage.setItem(NOTES_KEY, JSON.stringify(notes)) } catch {}
    }

    const HISTORY_KEY = 'dsh-horus-fitness:history:v1'
    const HISTORY_MAX = 30

    // Values are per 100 g edible portion. Primary source: USDA FoodData Central SR Legacy (2018-04);
    // Chinese tofu entries and mantou are from the China Food Composition Tables (6th ed.).
    // Energy is kJ per 100 g edible portion. Rows with `kj` use the published
    // China CDC NLC energy value directly; older rows fall back to kcal × 4.184.
    // `ref` records the source row for auditing the v1.2.0 additions.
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
      { keys: ['酱油', 'soy sauce'], kj: 269, kcal: 64, ref: 'NLC-1518' },
      // ── 调味品 · v1.2.0 扩容（国家卫健委营养所食物成分数据）
      { keys: ["醋", "醋（均值）", "米醋"], kj: 130, kcal: 31, ref: "NLC-1520" },
      { keys: ["白醋"], kj: 24, kcal: 6, ref: "NLC-1521" },
      { keys: ["陈醋", "老陈醋"], kj: 482, kcal: 115, ref: "NLC-1522" },
      { keys: ["生抽", "light soy sauce"], kj: 85, kcal: 20, ref: "NLC-1611" },
      { keys: ["老抽", "dark soy sauce"], kj: 550, kcal: 131, ref: "NLC-1581" },
      { keys: ["黄豆酱油"], kj: 165, kcal: 39, ref: "NLC-1519" },
      { keys: ["豆瓣酱"], kj: 760, kcal: 182, ref: "NLC-1523" },
      { keys: ["花生酱", "peanut butter"], kj: 2481, kcal: 593, ref: "NLC-1524" },
      { keys: ["黄酱", "大酱"], kj: 582, kcal: 139, ref: "NLC-1525" },
      { keys: ["辣椒酱", "辣椒糊"], kj: 148, kcal: 35, ref: "NLC-1526" },
      { keys: ["甜面酱"], kj: 588, kcal: 141, ref: "NLC-1527" },
      { keys: ["芝麻酱", "tahini"], kj: 2609, kcal: 624, ref: "NLC-1528" },
      { keys: ["郫县辣酱", "郫县豆瓣酱", "郫县豆瓣"], kj: 447, kcal: 107, ref: "NLC-1529" },
      { keys: ["豆豉", "五香豆豉"], kj: 1143, kcal: 273, ref: "NLC-1572" },
      { keys: ["料酒", "cooking wine"], kj: 5, kcal: 1, ref: "NLC-1570" },
      { keys: ["黄酒"], kj: 173, kcal: 41, ref: "NLC-1421" },
      { keys: ["白腐乳", "白方"], kj: 562, kcal: 134, ref: "NLC-1545" },
      { keys: ["红腐乳", "红方", "腐乳", "酱豆腐"], kj: 638, kcal: 152, ref: "NLC-1547" },
      { keys: ["味精", "MSG"], kj: 1140, kcal: 272, ref: "NLC-1566" },
      { keys: ["鸡精"], kj: 832, kcal: 199, ref: "NLC-1567" },
      { keys: ["番茄酱", "ketchup"], kj: 359, kcal: 86, ref: "NLC-1539" },
      { keys: ["榨菜"], kj: 140, kcal: 33, ref: "NLC-1551" },
      { keys: ["萝卜干"], kj: 281, kcal: 67, ref: "NLC-1550" },
      { keys: ["剁辣椒", "剁椒"], kj: 173, kcal: 41, ref: "NLC-1554" },
      { keys: ["酸菜", "酸白菜"], kj: 62, kcal: 15, ref: "NLC-451" },
      { keys: ["胡椒粉"], kj: 1531, kcal: 366, ref: "NLC-1563" },
      { keys: ["花椒"], kj: 1315, kcal: 314, ref: "NLC-1583" },
      { keys: ["五香粉"], kj: 1511, kcal: 361, ref: "NLC-1564" },
      { keys: ["咖喱粉"], kj: 1416, kcal: 338, ref: "NLC-1580" },
      { keys: ["冰糖"], kj: 1688, kcal: 403, ref: "NLC-1450" },
      // ── 谷物 · v1.2.0 扩容（国家卫健委营养所食物成分数据）
      { keys: ["小米"], kj: 1530, kcal: 366, ref: "NLC-301" },
      { keys: ["小米面"], kj: 1515, kcal: 362, ref: "NLC-302" },
      { keys: ["小米粥"], kj: 193, kcal: 46, ref: "NLC-303" },
      { keys: ["黄米"], kj: 1488, kcal: 356, ref: "NLC-305" },
      { keys: ["高粱米", "高粱"], kj: 1523, kcal: 364, ref: "NLC-306" },
      { keys: ["荞麦"], kj: 1426, kcal: 341, ref: "NLC-309" },
      { keys: ["苦荞麦粉"], kj: 1335, kcal: 319, ref: "NLC-308" },
      { keys: ["大麦"], kj: 1382, kcal: 330, ref: "NLC-299" },
      { keys: ["青稞"], kj: 1452, kcal: 347, ref: "NLC-300" },
      { keys: ["薏米", "薏仁米", "薏仁", "苡米"], kj: 1530, kcal: 366, ref: "NLC-311" },
      { keys: ["玉米面", "棒子面"], kj: 1488, kcal: 356, ref: "NLC-296" },
      { keys: ["玉米糁", "玉米碴"], kj: 1498, kcal: 358, ref: "NLC-297" },
      // ── 豆类 · v1.2.0 扩容（国家卫健委营养所食物成分数据）
      { keys: ["赤小豆", "红小豆", "红豆"], kj: 1374, kcal: 328, ref: "NLC-351" },
      { keys: ["红豆沙"], kj: 1035, kcal: 247, ref: "NLC-354" },
      { keys: ["红豆馅"], kj: 1108, kcal: 265, ref: "NLC-355" },
      { keys: ["绿豆"], kj: 1393, kcal: 333, ref: "NLC-350" },
      { keys: ["黑豆", "黑大豆"], kj: 1680, kcal: 402, ref: "NLC-327" },
      { keys: ["黄豆", "大豆"], kj: 1629, kcal: 389, ref: "NLC-326" },
      { keys: ["白芸豆"], kj: 1334, kcal: 319, ref: "NLC-358" },
      { keys: ["红芸豆"], kj: 1400, kcal: 335, ref: "NLC-359" },
      { keys: ["鹰嘴豆"], kj: 1431, kcal: 342, ref: "NLC-369" },
      { keys: ["豌豆（干）", "干豌豆"], kj: 1411, kcal: 337, ref: "NLC-368" },
      // ── 蔬菜 · v1.2.0 扩容（国家卫健委营养所食物成分数据）
      { keys: ["豌豆苗", "豆苗"], kj: 159, kcal: 38, ref: "NLC-401" },
      // ── 主食 · v1.2.0 扩容（国家卫健委营养所食物成分数据）
      { keys: ["粉丝"], kj: 1434, kcal: 343, ref: "NLC-324" },
      { keys: ["粉条"], kj: 1438, kcal: 344, ref: "NLC-325" },
      { keys: ["凉粉"], kj: 160, kcal: 38, ref: "NLC-1206" },
      { keys: ["藕粉"], kj: 1584, kcal: 379, ref: "NLC-322" },
      { keys: ["年糕"], kj: 661, kcal: 158, ref: "NLC-1211" },
      { keys: ["汤圆", "黑芝麻汤圆"], kj: 1319, kcal: 315, ref: "NLC-1220" },
      { keys: ["花卷"], kj: 908, kcal: 217, ref: "NLC-269" },
      { keys: ["烙饼"], kj: 1095, kcal: 262, ref: "NLC-271" },
      { keys: ["油条"], kj: 1627, kcal: 389, ref: "NLC-277" },
      { keys: ["烧饼"], kj: 1261, kcal: 301, ref: "NLC-275" },
      { keys: ["干面条", "面条（干）", "面条（干切面）"], kj: 1510, kcal: 361, ref: "NLC-267" },
      { keys: ["挂面"], kj: 1476, kcal: 353, ref: "NLC-261" },
      { keys: ["方便面"], kj: 1983, kcal: 474, ref: "NLC-1291" },
      // ── 豆制品 · v1.2.0 扩容（国家卫健委营养所食物成分数据）
      { keys: ["豆浆粉"], kj: 1798, kcal: 430, ref: "NLC-331" },
      { keys: ["豆浆"], kj: 65, kcal: 16, ref: "NLC-338" },
      { keys: ["豆腐脑", "豆花"], kj: 62, kcal: 15, ref: "NLC-337" },
      { keys: ["豆腐干", "豆干", "香干"], kj: 597, kcal: 143, ref: "NLC-346" },
      { keys: ["豆腐皮", "千张", "百叶"], kj: 1720, kcal: 411, ref: "NLC-342" },
      { keys: ["豆腐丝"], kj: 850, kcal: 203, ref: "NLC-341" },
      { keys: ["腐竹"], kj: 1931, kcal: 462, ref: "NLC-344" },
      { keys: ["油豆腐", "豆泡"], kj: 1018, kcal: 243, ref: "NLC-343" },
      { keys: ["素鸡"], kj: 806, kcal: 193, ref: "NLC-347" },
      { keys: ["水面筋", "面筋"], kj: 604, kcal: 144, ref: "NLC-278" },
      { keys: ["油面筋"], kj: 2061, kcal: 493, ref: "NLC-279" },
      { keys: ["烤麸"], kj: 514, kcal: 123, ref: "NLC-349" },
      // ── 蔬菜 · v1.2.0 扩容（国家卫健委营养所食物成分数据）
      { keys: ["小白菜", "青菜"], kj: 73, kcal: 17, ref: "NLC-452" },
      { keys: ["菜心", "菜薹", "白菜薹"], kj: 119, kcal: 28, ref: "NLC-453" },
      { keys: ["芥蓝"], kj: 92, kcal: 22, ref: "NLC-468" },
      { keys: ["空心菜", "蕹菜", "藤藤菜"], kj: 97, kcal: 23, ref: "NLC-493" },
      { keys: ["油麦菜"], kj: 69, kcal: 16, ref: "NLC-482" },
      { keys: ["茼蒿", "蓬蒿菜"], kj: 99, kcal: 24, ref: "NLC-488" },
      { keys: ["韭菜"], kj: 121, kcal: 29, ref: "NLC-445" },
      { keys: ["蒜苗"], kj: 170, kcal: 41, ref: "NLC-439" },
      { keys: ["青蒜"], kj: 142, kcal: 34, ref: "NLC-437" },
      { keys: ["蒜苔", "蒜薹"], kj: 277, kcal: 66, ref: "NLC-440" },
      { keys: ["香菜", "芫荽"], kj: 140, kcal: 33, ref: "NLC-485" },
      { keys: ["茴香", "茴香苗"], kj: 114, kcal: 27, ref: "NLC-489" },
      { keys: ["苋菜"], kj: 124, kcal: 30, ref: "NLC-486" },
      { keys: ["红苋菜", "紫苋菜"], kj: 147, kcal: 35, ref: "NLC-487" },
      { keys: ["莴笋", "莴苣"], kj: 63, kcal: 15, ref: "NLC-491" },
      { keys: ["莴笋叶"], kj: 83, kcal: 20, ref: "NLC-492" },
      { keys: ["雪里红", "雪里蕻", "雪菜"], kj: 114, kcal: 27, ref: "NLC-466" },
      { keys: ["荠菜"], kj: 129, kcal: 31, ref: "NLC-490" },
      { keys: ["马齿苋"], kj: 118, kcal: 28, ref: "NLC-554" },
      { keys: ["香椿", "香椿芽"], kj: 213, kcal: 51, ref: "NLC-561" },
      { keys: ["苜蓿", "草头", "金花菜"], kj: 270, kcal: 65, ref: "NLC-564" },
      { keys: ["丝瓜"], kj: 90, kcal: 22, ref: "NLC-429" },
      { keys: ["瓠瓜", "葫芦", "蒲瓜"], kj: 68, kcal: 16, ref: "NLC-421" },
      { keys: ["佛手瓜"], kj: 78, kcal: 19, ref: "NLC-420" },
      { keys: ["荸荠", "马蹄", "地栗"], kj: 259, kcal: 62, ref: "NLC-520" },
      { keys: ["菱角"], kj: 429, kcal: 103, ref: "NLC-515" },
      { keys: ["冬笋"], kj: 177, kcal: 42, ref: "NLC-502" },
      { keys: ["百合（鲜）", "鲜百合"], kj: 702, kcal: 168, ref: "NLC-506" },
      { keys: ["黄花菜", "金针菜"], kj: 906, kcal: 217, ref: "NLC-508" },
      { keys: ["玉米笋"], kj: 65, kcal: 16, ref: "NLC-298" },
      { keys: ["豇豆", "长豆角", "长豇豆"], kj: 140, kcal: 33, ref: "NLC-397" },
      { keys: ["扁豆", "月亮菜"], kj: 174, kcal: 42, ref: "NLC-385" },
      { keys: ["刀豆"], kj: 167, kcal: 40, ref: "NLC-386" },
      // ── 菌藻 · v1.2.0 扩容（国家卫健委营养所食物成分数据）
      { keys: ["杏鲍菇"], kj: 148, kcal: 35, ref: "NLC-602" },
      { keys: ["草菇"], kj: 112, kcal: 27, ref: "NLC-571" },
      { keys: ["竹荪", "竹荪（干）", "竹笙"], kj: 1025, kcal: 245, ref: "NLC-603" },
      { keys: ["木耳", "黑木耳", "干木耳", "木耳（干）"], kj: 1107, kcal: 265, ref: "NLC-579" },
      { keys: ["水发木耳", "泡发木耳", "木耳（水发）"], kj: 112, kcal: 27, ref: "NLC-580" },
      { keys: ["银耳", "白木耳", "干银耳"], kj: 1092, kcal: 261, ref: "NLC-587" },
      { keys: ["紫菜", "紫菜（干）"], kj: 1050, kcal: 251, ref: "NLC-611" },
      { keys: ["裙带菜", "裙带菜（干）"], kj: 828, kcal: 198, ref: "NLC-612" },
      { keys: ["羊肚菌", "羊肚菌（干）"], kj: 1347, kcal: 322, ref: "NLC-586" },
      { keys: ["榛蘑", "榛蘑（干）"], kj: 747, kcal: 179, ref: "NLC-589" },
      // ── 肉类 · v1.2.0 扩容（国家卫健委营养所食物成分数据）
      { keys: ["猪肝"], kj: 543, kcal: 130, ref: "NLC-797" },
      { keys: ["猪肾", "猪腰", "猪腰子"], kj: 404, kcal: 97, ref: "NLC-800" },
      { keys: ["猪肚"], kj: 459, kcal: 110, ref: "NLC-795" },
      { keys: ["猪血"], kj: 234, kcal: 56, ref: "NLC-803" },
      { keys: ["猪蹄"], kj: 1080, kcal: 258, ref: "NLC-793" },
      { keys: ["猪大排", "大排"], kj: 1095, kcal: 262, ref: "NLC-791" },
      { keys: ["猪小排", "小排", "猪排骨", "排骨"], kj: 1151, kcal: 275, ref: "NLC-794" },
      { keys: ["猪里脊", "里脊肉", "猪里脊肉"], kj: 648, kcal: 155, ref: "NLC-784" },
      { keys: ["猪舌", "口条"], kj: 966, kcal: 231, ref: "NLC-799" },
      { keys: ["猪心"], kj: 497, kcal: 119, ref: "NLC-802" },
      { keys: ["猪肺"], kj: 353, kcal: 84, ref: "NLC-796" },
      { keys: ["猪大肠", "肥肠"], kj: 809, kcal: 193, ref: "NLC-790" },
      { keys: ["猪小肠"], kj: 273, kcal: 65, ref: "NLC-801" },
      { keys: ["猪肉松", "肉松"], kj: 1668, kcal: 399, ref: "NLC-811" },
      { keys: ["叉烧", "叉烧肉"], kj: 1164, kcal: 278, ref: "NLC-804" },
      { keys: ["培根", "腊肉（培根）"], kj: 756, kcal: 181, ref: "NLC-805" },
      { keys: ["腊肉", "腊肉（生）"], kj: 2056, kcal: 491, ref: "NLC-806" },
      { keys: ["香肠"], kj: 2106, kcal: 503, ref: "NLC-818" },
      { keys: ["广式腊肠", "广东香肠"], kj: 1795, kcal: 429, ref: "NLC-814" },
      { keys: ["腊肠"], kj: 2421, kcal: 579, ref: "NLC-816" },
      { keys: ["火腿肠"], kj: 888, kcal: 212, ref: "NLC-815" },
      { keys: ["火腿"], kj: 1369, kcal: 327, ref: "NLC-821" },
      { keys: ["金华火腿"], kj: 1317, kcal: 315, ref: "NLC-822" },
      { keys: ["午餐肉"], kj: 952, kcal: 228, ref: "NLC-807" },
      { keys: ["咸肉"], kj: 1613, kcal: 386, ref: "NLC-808" },
      { keys: ["牛肚"], kj: 306, kcal: 73, ref: "NLC-834" },
      { keys: ["牛肝"], kj: 586, kcal: 140, ref: "NLC-836" },
      { keys: ["牛舌"], kj: 815, kcal: 195, ref: "NLC-838" },
      { keys: ["牛心"], kj: 444, kcal: 106, ref: "NLC-840" },
      { keys: ["牛肉干"], kj: 2288, kcal: 547, ref: "NLC-842" },
      // ── 禽肉 · v1.2.0 扩容（国家卫健委营养所食物成分数据）
      { keys: ["鸭肉", "鸭"], kj: 996, kcal: 238, ref: "NLC-891" },
      { keys: ["鸭胸脯肉", "鸭胸", "鸭胸肉"], kj: 379, kcal: 91, ref: "NLC-892" },
      { keys: ["鸭翅"], kj: 613, kcal: 147, ref: "NLC-893" },
      { keys: ["鸭掌", "鸭脚"], kj: 633, kcal: 151, ref: "NLC-894" },
      { keys: ["鸭肠"], kj: 537, kcal: 128, ref: "NLC-895" },
      { keys: ["鸭肝"], kj: 533, kcal: 127, ref: "NLC-896" },
      { keys: ["鸭舌"], kj: 1018, kcal: 243, ref: "NLC-897" },
      { keys: ["鸭心"], kj: 596, kcal: 142, ref: "NLC-898" },
      { keys: ["鸭血"], kj: 457, kcal: 109, ref: "NLC-899" },
      { keys: ["鸭肫", "鸭胗"], kj: 388, kcal: 93, ref: "NLC-900" },
      { keys: ["鹅肉", "鹅"], kj: 1041, kcal: 249, ref: "NLC-904" },
      { keys: ["鹅肝"], kj: 542, kcal: 130, ref: "NLC-905" },
      // ── 肉类 · v1.2.0 扩容（国家卫健委营养所食物成分数据）
      { keys: ["兔肉"], kj: 432, kcal: 103, ref: "NLC-875" },
      { keys: ["驴肉（瘦）", "瘦驴肉"], kj: 491, kcal: 117, ref: "NLC-867" },
      // ── 禽肉 · v1.2.0 扩容（国家卫健委营养所食物成分数据）
      { keys: ["鸡翅"], kj: 811, kcal: 194, ref: "NLC-881" },
      { keys: ["鸡爪", "凤爪"], kj: 1059, kcal: 253, ref: "NLC-883" },
      { keys: ["鸡胗", "鸡肫"], kj: 498, kcal: 119, ref: "NLC-887" },
      { keys: ["鸡肝"], kj: 507, kcal: 121, ref: "NLC-884" },
      { keys: ["鸡心"], kj: 717, kcal: 171, ref: "NLC-885" },
      { keys: ["火鸡胸脯肉", "火鸡胸肉"], kj: 436, kcal: 104, ref: "NLC-909" },
      // ── 水产 · v1.2.0 扩容（国家卫健委营养所食物成分数据）
      { keys: ["带鱼", "白带鱼"], kj: 535, kcal: 128, ref: "NLC-1030" },
      { keys: ["大黄鱼", "黄花鱼", "黄鱼"], kj: 407, kcal: 97, ref: "NLC-1037" },
      { keys: ["小黄鱼", "小黄花鱼"], kj: 417, kcal: 100, ref: "NLC-1038" },
      { keys: ["草鱼", "鲩鱼"], kj: 475, kcal: 114, ref: "NLC-1003" },
      { keys: ["鲢鱼", "白鲢"], kj: 436, kcal: 104, ref: "NLC-1020" },
      { keys: ["鳙鱼", "胖头鱼", "花鲢"], kj: 421, kcal: 101, ref: "NLC-1025" },
      { keys: ["鲫鱼"], kj: 455, kcal: 109, ref: "NLC-1021" },
      { keys: ["鳜鱼", "桂鱼"], kj: 494, kcal: 118, ref: "NLC-1026" },
      { keys: ["黄鳝", "鳝鱼"], kj: 378, kcal: 90, ref: "NLC-1008" },
      { keys: ["鲳鱼", "平鱼", "银鲳"], kj: 585, kcal: 140, ref: "NLC-1056" },
      { keys: ["鳗鲡", "鳗鱼", "河鳗"], kj: 755, kcal: 180, ref: "NLC-1024" },
      { keys: ["鲅鱼", "马鲛鱼"], kj: 511, kcal: 122, ref: "NLC-1048" },
      { keys: ["沙丁鱼"], kj: 377, kcal: 90, ref: "NLC-1043" },
      { keys: ["罗非鱼"], kj: 416, kcal: 99, ref: "NLC-1013" },
      { keys: ["鳊鱼", "武昌鱼", "鲂鱼"], kj: 565, kcal: 135, ref: "NLC-1023" },
      { keys: ["黑鱼", "乌鳢", "生鱼"], kj: 359, kcal: 86, ref: "NLC-1015" },
      { keys: ["牡蛎", "海蛎子"], kj: 307, kcal: 73, ref: "NLC-1111" },
      { keys: ["生蚝"], kj: 241, kcal: 58, ref: "NLC-1112" },
      { keys: ["扇贝", "鲜扇贝"], kj: 255, kcal: 61, ref: "NLC-1114" },
      { keys: ["干贝", "扇贝（干）"], kj: 1121, kcal: 268, ref: "NLC-1115" },
      { keys: ["蛤蜊", "花蛤"], kj: 260, kcal: 62, ref: "NLC-1120" },
      { keys: ["蛏子"], kj: 171, kcal: 41, ref: "NLC-1108" },
      { keys: ["海参"], kj: 330, kcal: 79, ref: "NLC-1123" },
      { keys: ["海蜇皮", "海蜇"], kj: 139, kcal: 33, ref: "NLC-1125" },
      { keys: ["鱿鱼"], kj: 355, kcal: 85, ref: "NLC-1129" },
      { keys: ["鱿鱼（干）", "干鱿鱼"], kj: 1323, kcal: 316, ref: "NLC-1130" },
      { keys: ["墨鱼", "乌贼"], kj: 349, kcal: 83, ref: "NLC-1127" },
      { keys: ["鲍鱼", "杂色鲍"], kj: 356, kcal: 85, ref: "NLC-1106" },
      { keys: ["河蟹", "大闸蟹"], kj: 433, kcal: 103, ref: "NLC-1103" },
      { keys: ["海蟹"], kj: 400, kcal: 96, ref: "NLC-1102" },
      { keys: ["蟹肉"], kj: 260, kcal: 62, ref: "NLC-1104" },
      { keys: ["虾皮"], kj: 646, kcal: 154, ref: "NLC-1098" },
      { keys: ["虾米", "海米"], kj: 839, kcal: 201, ref: "NLC-1100" },
      { keys: ["鱼丸"], kj: 453, kcal: 108, ref: "NLC-1067" },
      { keys: ["海蜇头"], kj: 314, kcal: 75, ref: "NLC-1126" },
      // ── 水果 · v1.2.0 扩容（国家卫健委营养所食物成分数据）
      { keys: ["火龙果", "仙蜜果"], kj: 234, kcal: 56, ref: "NLC-734" },
      { keys: ["山楂", "红果", "山里红"], kj: 429, kcal: 103, ref: "NLC-654" },
      { keys: ["杨梅"], kj: 126, kcal: 30, ref: "NLC-727" },
      { keys: ["红枣", "红枣（干）", "干枣"], kj: 1170, kcal: 280, ref: "NLC-675" },
      // ── 坚果 · v1.2.0 扩容（国家卫健委营养所食物成分数据）
      { keys: ["板栗", "栗子", "鲜板栗"], kj: 799, kcal: 191, ref: "NLC-746" },
      { keys: ["莲子", "莲子（干）"], kj: 1482, kcal: 354, ref: "NLC-768" },
      { keys: ["白果", "银杏", "白果（干）"], kj: 1507, kcal: 360, ref: "NLC-740" },
      { keys: ["松子仁"], kj: 2957, kcal: 707, ref: "NLC-751" },
      { keys: ["西瓜子", "黑瓜子"], kj: 2414, kcal: 577, ref: "NLC-771" },
      { keys: ["芡实", "鸡头米"], kj: 614, kcal: 147, ref: "NLC-775" },
      // ── 调味品 · v1.2.0 扩容（国家卫健委营养所食物成分数据）
      { keys: ["蚝油", "oyster sauce"], kj: 313, kcal: 75, ref: "NLC-label-海天上等蚝油" },
      // ── 蔬菜 · v1.2.0 扩容（国家卫健委营养所食物成分数据）
      { keys: ["木耳菜", "落葵"], kj: 96, kcal: 23, ref: "CFCT6-045310" },
    ]

    function foodKJPer100(name) {
      if (!name) return null
      const n = String(name).trim().toLowerCase()
      if (!n) return null
      let best = null
      for (const food of FOOD_TABLE) {
        const kj = typeof food.kj === 'number' ? food.kj : Math.round(food.kcal * 4.184)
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

    function recipeTotalKcal(recipe) {
      return Math.round(recipeTotalKJ(recipe) / 4.184)
    }

    function dailyCalorieRange(heightCm, weightKg, ageYears, sex) {
      if (!(heightCm > 0) || !(weightKg > 0) || !(ageYears >= 18)) return null
      // Mifflin–St Jeor basal metabolic rate (kcal/day).
      const bmr = 10 * weightKg + 6.25 * heightCm - 5 * ageYears + (sex === 1 ? 5 : -161)
      if (!(bmr > 0)) return null
      // Everyday living only: excludes dedicated exercise and does not read the
      // weekly exercise input. Round kcal to 10 to avoid false precision.
      const lowKcal = Math.round((bmr * 1.20) / 10) * 10
      const highKcal = Math.round((bmr * 1.35) / 10) * 10
      return {
        bmrKcal: Math.round(bmr),
        lowKcal,
        highKcal,
        lowKJ: Math.round(lowKcal * 4.184),
        highKJ: Math.round(highKcal * 4.184),
      }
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
      const energyKJ = recipeTotalKJ(recipe)
      const energyKcal = recipeTotalKcal(recipe)
      return h('div', { className: 'dce-recipe-row' },
        h('button', { type: 'button', className: 'dce-recipe-open', onClick: onOpen },
          h('span', { className: 'dce-recipe-name' }, recipe.name.trim() ? recipe.name : t('untitledRecipe')),
          h('span', { className: 'dce-recipe-meta' },
            h('span', { className: 'dce-recipe-count' }, t('ingredientCount', { count: recipe.ingredients.length })),
            h('span', { className: 'dce-recipe-kj' }, energyKJ + ' kJ'),
            h('span', { className: 'dce-recipe-kcal' }, '· ' + energyKcal + ' kcal'),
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

    function DateField({ label, value, onChange }) {
      return h('label', { className: 'dce-field' },
        h('span', { className: 'dce-field-label' }, label),
        h('input', {
          type: 'date',
          className: 'dce-input',
          value,
          onChange: event => onChange(event.target.value),
        }),
      )
    }

    function NoteRow({ note, t, onDelete }) {
      return h('div', { className: 'dce-note-row' },
        h('div', { className: 'dce-note-card' },
          h('div', { className: 'dce-note-title' }, note.title),
          h('div', { className: 'dce-note-meta' },
            h('span', { className: 'dce-note-dates' }, note.startDate + ' → ' + note.endDate),
            h('span', { className: 'dce-note-days' }, t('noteDaysCount', { count: noteDays(note.startDate, note.endDate) })),
            h('span', { className: 'dce-note-amount' }, formatCNY(note.expenseCents)),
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

    function NotesScreen({ t, notes, onBack, onAdd, onDelete }) {
      const totalCents = notes.reduce((sum, note) => sum + note.expenseCents, 0)
      return h('div', { className: 'dce-panel' },
        h(PanelHeader, { title: t('notesName'), onBack, t }),
        h('button', { type: 'button', className: 'dce-compute', onClick: onAdd },
          h(PlusIcon), h('span', null, t('addNote')),
        ),
        notes.length === 0
          ? h('div', { className: 'dce-empty' }, t('notesEmpty'))
          : h(React.Fragment, null,
              h('div', { className: 'dce-note-summary' },
                h('span', null, t('noteCount', { count: notes.length })),
                h('span', { className: 'dce-note-total' }, t('noteTotal') + ' ' + formatCNY(totalCents)),
              ),
              h('div', { className: 'dce-note-list' },
                notes.map(note => h(NoteRow, {
                  key: note.id,
                  note,
                  t,
                  onDelete: () => onDelete(note.id),
                })),
              ),
            ),
      )
    }

    function NoteEditor({ t, onBack, onSave }) {
      const today = todayISO()
      const [title, setTitle] = useState('')
      const [startDate, setStartDate] = useState(today)
      const [endDate, setEndDate] = useState(today)
      const [amount, setAmount] = useState('')
      const [error, setError] = useState('')

      const save = () => {
        const trimmed = title.trim()
        const expenseCents = parseCNYToCents(amount)
        if (!trimmed) {
          setError(t('noteErrorTitle'))
          return
        }
        if (!isValidISODate(startDate) || !isValidISODate(endDate) || endDate < startDate) {
          setError(t('noteErrorDate'))
          return
        }
        if (expenseCents === null) {
          setError(t('noteErrorAmount'))
          return
        }
        onSave({
          id: uid(),
          title: trimmed,
          startDate,
          endDate,
          expenseCents,
        })
      }

      return h('div', { className: 'dce-panel' },
        h(PanelHeader, { title: t('addNote'), onBack, t }),
        h('label', { className: 'dce-field' },
          h('span', { className: 'dce-field-label' }, t('noteTitle')),
          h('input', {
            type: 'text',
            className: 'dce-input',
            value: title,
            placeholder: t('noteTitlePlaceholder'),
            onChange: event => setTitle(event.target.value),
          }),
        ),
        h('div', { className: 'dce-row' },
          h(DateField, { label: t('noteStart'), value: startDate, onChange: setStartDate }),
          h(DateField, { label: t('noteEnd'), value: endDate, onChange: setEndDate }),
        ),
        h(NumberField, {
          label: t('noteAmount'),
          unit: t('yuan'),
          value: amount,
          onChange: setAmount,
          placeholder: '0.00',
          min: '0',
          step: '0.01',
        }),
        h('div', { className: 'dce-note-hint' }, t('noteRangeHint')),
        error ? h('div', { className: 'dce-error' }, error) : null,
        h('button', { type: 'button', className: 'dce-compute', onClick: save }, t('noteSave')),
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
        h('button', { type: 'button', className: 'dce-menu-item', onClick: () => onSelect('notes') },
          h('span', { className: 'dce-menu-item-name' }, t('notesName')),
          h('span', { className: 'dce-menu-item-desc' }, t('notesDesc')),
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
      ]
      if (item.dailyEnergy) {
        summary.push(`${t('energyRangeShort')}${item.dailyEnergy.lowKcal}-${item.dailyEnergy.highKcal}kcal`)
      }
      return h('div', { className: 'dce-history-row' },
        h('div', { className: 'dce-history-time' }, when),
        h('div', { className: 'dce-history-summary' }, summary.join(' \u00B7 ')),
      )
    }

    function DailyEnergyCard({ t, energy }) {
      if (!energy) {
        return h('div', { className: 'dce-energy dce-energy-adult-only', role: 'note' },
          h('div', { className: 'dce-energy-title' }, t('energyTitle')),
          h('div', { className: 'dce-energy-note' }, t('energyAdult')),
        )
      }
      return h('div', { className: 'dce-energy', role: 'group', 'aria-label': t('energyTitle') },
        h('div', { className: 'dce-energy-head' },
          h('div', { className: 'dce-energy-title' }, t('energyTitle')),
          h('div', { className: 'dce-energy-sub' }, t('energySub')),
        ),
        h('div', { className: 'dce-energy-values' },
          h('div', { className: 'dce-energy-main' },
            h('b', null, `${energy.lowKcal}–${energy.highKcal}`),
            h('span', null, ' kcal'),
          ),
          h('div', { className: 'dce-energy-alt' },
            h('b', null, `${energy.lowKJ}–${energy.highKJ}`),
            h('span', null, ' kJ'),
          ),
        ),
        h('div', { className: 'dce-energy-note' }, t('energyNote')),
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
           dailyEnergy: dailyCalorieRange(hCm, wKg, ageYears, sex),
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
          h(DailyEnergyCard, { t, energy: result.dailyEnergy }),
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
      const [notes, setNotes] = useState(loadNotes)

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

      const saveNote = (note) => {
        const next = [note, ...notes]
        setNotes(next)
        persistNotes(next)
        setScreen('notes')
      }

      const deleteNote = (id) => {
        const next = notes.filter(note => note.id !== id)
        setNotes(next)
        persistNotes(next)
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
      if (screen === 'notes') {
        return h(NotesScreen, {
          t,
          notes,
          onBack: () => setScreen('menu'),
          onAdd: () => setScreen('note-new'),
          onDelete: deleteNote,
        })
      }
      if (screen === 'note-new') {
        return h(NoteEditor, {
          t,
          onBack: () => setScreen('notes'),
          onSave: saveNote,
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
