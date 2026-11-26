import { c as _c } from "react/compiler-runtime";
import { Badge, IconButton } from '@kyrobit/kyroui';
import { useFilterPanel } from '@kyrobit/datatable';
import { useDataTableContext } from './context.js';
import { DataTableFilterPopover } from './FilterMenu.js';
import { FilterIcon } from './icons.js';
import { jsx as _jsx, Fragment as _Fragment, jsxs as _jsxs } from "react/jsx-runtime";
export function DataTableFilterButton(t0) {
  const $ = _c(17);
  const {
    filterColumns,
    presets,
    filterRenderers,
    onApply
  } = t0;
  const api = useDataTableContext();
  const panel = useFilterPanel(api, onApply);
  let t1;
  if ($[0] !== panel) {
    t1 = e => panel.open(e.currentTarget.closest(".search-field") ?? e.currentTarget);
    $[0] = panel;
    $[1] = t1;
  } else {
    t1 = $[1];
  }
  let t2;
  if ($[2] === Symbol.for("react.memo_cache_sentinel")) {
    t2 = /*#__PURE__*/_jsx(FilterIcon, {
      fontSize: "small"
    });
    $[2] = t2;
  } else {
    t2 = $[2];
  }
  let t3;
  if ($[3] !== panel.isOpen || $[4] !== t1) {
    t3 = /*#__PURE__*/_jsx(IconButton, {
      size: "small",
      "aria-label": "Filters",
      "aria-haspopup": "dialog",
      "aria-expanded": panel.isOpen,
      onClick: t1,
      children: t2
    });
    $[3] = panel.isOpen;
    $[4] = t1;
    $[5] = t3;
  } else {
    t3 = $[5];
  }
  let t4;
  if ($[6] !== panel.activeCount || $[7] !== t3) {
    t4 = /*#__PURE__*/_jsx(Badge, {
      badgeContent: panel.activeCount,
      color: "primary",
      children: t3
    });
    $[6] = panel.activeCount;
    $[7] = t3;
    $[8] = t4;
  } else {
    t4 = $[8];
  }
  let t5;
  if ($[9] !== filterColumns || $[10] !== filterRenderers || $[11] !== panel || $[12] !== presets) {
    t5 = /*#__PURE__*/_jsx(DataTableFilterPopover, {
      panel: panel,
      filterColumns: filterColumns,
      presets: presets,
      filterRenderers: filterRenderers
    });
    $[9] = filterColumns;
    $[10] = filterRenderers;
    $[11] = panel;
    $[12] = presets;
    $[13] = t5;
  } else {
    t5 = $[13];
  }
  let t6;
  if ($[14] !== t4 || $[15] !== t5) {
    t6 = /*#__PURE__*/_jsxs(_Fragment, {
      children: [t4, t5]
    });
    $[14] = t4;
    $[15] = t5;
    $[16] = t6;
  } else {
    t6 = $[16];
  }
  return t6;
}