import { c as _c } from "react/compiler-runtime";
import { useState } from 'react';
import { arrayMove } from '@dnd-kit/sortable';
import { Box, Button, Chip, Divider, IconButton, Popover, Sheet, Stack, Typography } from '@kyrobit/kyroui';
import { useGroupPanel } from '@kyrobit/datatable';
import { useDataTableContext } from './context.js';
import { SortableList, SortableRow } from './Sortable.js';
import { CloseIcon, ExpandMoreIcon, GroupIcon } from './icons.js';
import { jsx as _jsx, jsxs as _jsxs, Fragment as _Fragment } from "react/jsx-runtime";
export function DataTableGroupFields(t0) {
  const $ = _c(23);
  const {
    panel
  } = t0;
  const api = useDataTableContext();
  const {
    draft,
    setDraft
  } = panel;
  let t1;
  if ($[0] !== api.groupByColumns || $[1] !== draft || $[2] !== setDraft) {
    const columns = api.groupByColumns ?? [];
    let t2;
    if ($[4] !== draft) {
      t2 = c => !draft.includes(c.field);
      $[4] = draft;
      $[5] = t2;
    } else {
      t2 = $[5];
    }
    const unused = columns.filter(t2);
    const labelOf = field => columns.find(c_0 => c_0.field === field)?.label ?? field;
    let t3;
    if ($[6] === Symbol.for("react.memo_cache_sentinel")) {
      t3 = {
        mt: 1
      };
      $[6] = t3;
    } else {
      t3 = $[6];
    }
    let t4;
    if ($[7] !== draft.length) {
      t4 = draft.length === 0 && /*#__PURE__*/_jsx(Typography, {
        sx: {
          fontSize: 13,
          color: "text.secondary",
          px: 1,
          py: 1.5
        },
        children: "Not grouped"
      });
      $[7] = draft.length;
      $[8] = t4;
    } else {
      t4 = $[8];
    }
    let t5;
    if ($[9] !== draft || $[10] !== setDraft) {
      t5 = (from, to) => setDraft(arrayMove(draft, from, to));
      $[9] = draft;
      $[10] = setDraft;
      $[11] = t5;
    } else {
      t5 = $[11];
    }
    let t6;
    if ($[12] !== draft || $[13] !== labelOf || $[14] !== setDraft) {
      t6 = draft.map(field_0 => /*#__PURE__*/_jsxs(SortableRow, {
        id: field_0,
        children: [/*#__PURE__*/_jsx(Typography, {
          noWrap: true,
          sx: {
            flex: 1,
            fontSize: 14,
            fontWeight: 500,
            color: "text.primary"
          },
          children: labelOf(field_0)
        }), /*#__PURE__*/_jsx(IconButton, {
          size: "small",
          onClick: () => setDraft(draft.filter(f => f !== field_0)),
          "aria-label": `Remove ${labelOf(field_0)}`,
          children: /*#__PURE__*/_jsx(CloseIcon, {
            fontSize: "small"
          })
        })]
      }, field_0));
      $[12] = draft;
      $[13] = labelOf;
      $[14] = setDraft;
      $[15] = t6;
    } else {
      t6 = $[15];
    }
    let t7;
    if ($[16] !== draft || $[17] !== t5 || $[18] !== t6) {
      t7 = /*#__PURE__*/_jsx(SortableList, {
        ids: draft,
        onMove: t5,
        children: t6
      });
      $[16] = draft;
      $[17] = t5;
      $[18] = t6;
      $[19] = t7;
    } else {
      t7 = $[19];
    }
    let t8;
    if ($[20] !== t4 || $[21] !== t7) {
      t8 = /*#__PURE__*/_jsxs(Box, {
        sx: t3,
        children: [t4, t7]
      });
      $[20] = t4;
      $[21] = t7;
      $[22] = t8;
    } else {
      t8 = $[22];
    }
    t1 = /*#__PURE__*/_jsxs(_Fragment, {
      children: [t8, unused.length > 0 && /*#__PURE__*/_jsx(Stack, {
        direction: "row",
        role: "group",
        "aria-label": "Add a level",
        sx: {
          flexWrap: "wrap",
          gap: 0.5,
          mt: 1
        },
        children: unused.map(c_1 => /*#__PURE__*/_jsx(Chip, {
          label: c_1.label,
          onClick: () => setDraft([...draft, c_1.field]),
          sx: {
            borderRadius: 0.75,
            fontSize: 13,
            "&": {
              bgcolor: "action.hover"
            },
            "&:hover": {
              bgcolor: "action.selected"
            }
          }
        }, c_1.field))
      })]
    });
    $[0] = api.groupByColumns;
    $[1] = draft;
    $[2] = setDraft;
    $[3] = t1;
  } else {
    t1 = $[3];
  }
  return t1;
}
const changedFrom = (draft, levels) => draft.length !== levels.length || draft.some((field, i) => field !== levels[i]);
export function DataTableGroupPopover(t0) {
  const $ = _c(37);
  const {
    panel
  } = t0;
  const api = useDataTableContext();
  const t1 = panel.anchor;
  const t2 = panel.isOpen;
  const t3 = panel.close;
  let t4;
  let t5;
  if ($[0] === Symbol.for("react.memo_cache_sentinel")) {
    t4 = {
      vertical: "bottom",
      horizontal: "left"
    };
    t5 = {
      vertical: "top",
      horizontal: "left"
    };
    $[0] = t4;
    $[1] = t5;
  } else {
    t4 = $[0];
    t5 = $[1];
  }
  let t6;
  if ($[2] === Symbol.for("react.memo_cache_sentinel")) {
    t6 = {
      px: 2,
      pt: 1.5,
      pb: 2
    };
    $[2] = t6;
  } else {
    t6 = $[2];
  }
  let t7;
  if ($[3] === Symbol.for("react.memo_cache_sentinel")) {
    t7 = {
      alignItems: "center",
      justifyContent: "space-between",
      mb: 1.5
    };
    $[3] = t7;
  } else {
    t7 = $[3];
  }
  let t8;
  if ($[4] === Symbol.for("react.memo_cache_sentinel")) {
    t8 = /*#__PURE__*/_jsx(Typography, {
      sx: {
        fontSize: 17,
        fontWeight: 600,
        color: "text.primary"
      },
      children: "Group"
    });
    $[4] = t8;
  } else {
    t8 = $[4];
  }
  let t9;
  if ($[5] === Symbol.for("react.memo_cache_sentinel")) {
    t9 = {
      backgroundColor: "grey.50"
    };
    $[5] = t9;
  } else {
    t9 = $[5];
  }
  let t10;
  if ($[6] === Symbol.for("react.memo_cache_sentinel")) {
    t10 = /*#__PURE__*/_jsx(CloseIcon, {
      fontSize: "small"
    });
    $[6] = t10;
  } else {
    t10 = $[6];
  }
  let t11;
  if ($[7] !== panel.close) {
    t11 = /*#__PURE__*/_jsxs(Stack, {
      direction: "row",
      sx: t7,
      children: [t8, /*#__PURE__*/_jsx(IconButton, {
        sx: t9,
        size: "small",
        onClick: panel.close,
        "aria-label": "Close grouping",
        children: t10
      })]
    });
    $[7] = panel.close;
    $[8] = t11;
  } else {
    t11 = $[8];
  }
  let t12;
  if ($[9] === Symbol.for("react.memo_cache_sentinel")) {
    t12 = /*#__PURE__*/_jsx(Divider, {});
    $[9] = t12;
  } else {
    t12 = $[9];
  }
  let t13;
  if ($[10] !== panel) {
    t13 = /*#__PURE__*/_jsx(DataTableGroupFields, {
      panel: panel
    });
    $[10] = panel;
    $[11] = t13;
  } else {
    t13 = $[11];
  }
  let t14;
  if ($[12] === Symbol.for("react.memo_cache_sentinel")) {
    t14 = /*#__PURE__*/_jsx(Divider, {
      sx: {
        mt: 1.5
      }
    });
    $[12] = t14;
  } else {
    t14 = $[12];
  }
  let t15;
  if ($[13] === Symbol.for("react.memo_cache_sentinel")) {
    t15 = {
      alignItems: "center",
      justifyContent: "space-between",
      mt: 1.5
    };
    $[13] = t15;
  } else {
    t15 = $[13];
  }
  const t16 = panel.draft.length === 0;
  let t17;
  if ($[14] !== panel) {
    t17 = () => panel.setDraft([]);
    $[14] = panel;
    $[15] = t17;
  } else {
    t17 = $[15];
  }
  let t18;
  if ($[16] !== t16 || $[17] !== t17) {
    t18 = /*#__PURE__*/_jsx(Button, {
      variant: "text",
      disabled: t16,
      onClick: t17,
      children: "Clear"
    });
    $[16] = t16;
    $[17] = t17;
    $[18] = t18;
  } else {
    t18 = $[18];
  }
  let t19;
  if ($[19] !== api.groupBy || $[20] !== panel.draft) {
    t19 = changedFrom(panel.draft, api.groupBy);
    $[19] = api.groupBy;
    $[20] = panel.draft;
    $[21] = t19;
  } else {
    t19 = $[21];
  }
  const t20 = !t19;
  let t21;
  if ($[22] !== panel.apply || $[23] !== t20) {
    t21 = /*#__PURE__*/_jsx(Button, {
      variant: "contained",
      disabled: t20,
      onClick: panel.apply,
      children: "Apply"
    });
    $[22] = panel.apply;
    $[23] = t20;
    $[24] = t21;
  } else {
    t21 = $[24];
  }
  let t22;
  if ($[25] !== t18 || $[26] !== t21) {
    t22 = /*#__PURE__*/_jsxs(Stack, {
      direction: "row",
      sx: t15,
      children: [t18, t21]
    });
    $[25] = t18;
    $[26] = t21;
    $[27] = t22;
  } else {
    t22 = $[27];
  }
  let t23;
  if ($[28] !== t11 || $[29] !== t13 || $[30] !== t22) {
    t23 = /*#__PURE__*/_jsxs(Box, {
      sx: t6,
      children: [t11, t12, t13, t14, t22]
    });
    $[28] = t11;
    $[29] = t13;
    $[30] = t22;
    $[31] = t23;
  } else {
    t23 = $[31];
  }
  let t24;
  if ($[32] !== panel.anchor || $[33] !== panel.close || $[34] !== panel.isOpen || $[35] !== t23) {
    t24 = /*#__PURE__*/_jsx(Popover, {
      anchorEl: t1,
      open: t2,
      onClose: t3,
      anchorOrigin: t4,
      transformOrigin: t5,
      "aria-label": "Group rows",
      sx: _temp,
      children: t23
    });
    $[32] = panel.anchor;
    $[33] = panel.close;
    $[34] = panel.isOpen;
    $[35] = t23;
    $[36] = t24;
  } else {
    t24 = $[36];
  }
  return t24;
}
function _temp(theme) {
  return {
    width: 320,
    maxWidth: `calc(100vw - 2 * ${theme.spacing(2)})`
  };
}
export function DataTableGroupSheet(t0) {
  const $ = _c(26);
  const {
    panel
  } = t0;
  const api = useDataTableContext();
  const t1 = panel.isOpen;
  const t2 = panel.close;
  let t3;
  if ($[0] === Symbol.for("react.memo_cache_sentinel")) {
    t3 = {
      px: 2
    };
    $[0] = t3;
  } else {
    t3 = $[0];
  }
  let t4;
  if ($[1] === Symbol.for("react.memo_cache_sentinel")) {
    t4 = {
      alignItems: "center",
      justifyContent: "space-between",
      pb: 1.5
    };
    $[1] = t4;
  } else {
    t4 = $[1];
  }
  let t5;
  if ($[2] === Symbol.for("react.memo_cache_sentinel")) {
    t5 = /*#__PURE__*/_jsx(Typography, {
      sx: {
        fontSize: 17,
        fontWeight: 600,
        color: "text.primary"
      },
      children: "Group"
    });
    $[2] = t5;
  } else {
    t5 = $[2];
  }
  const t6 = panel.draft.length === 0;
  let t7;
  if ($[3] !== panel) {
    t7 = () => panel.setDraft([]);
    $[3] = panel;
    $[4] = t7;
  } else {
    t7 = $[4];
  }
  let t8;
  if ($[5] !== t6 || $[6] !== t7) {
    t8 = /*#__PURE__*/_jsxs(Stack, {
      direction: "row",
      sx: t4,
      children: [t5, /*#__PURE__*/_jsx(Button, {
        variant: "text",
        disabled: t6,
        onClick: t7,
        children: "Clear"
      })]
    });
    $[5] = t6;
    $[6] = t7;
    $[7] = t8;
  } else {
    t8 = $[7];
  }
  let t9;
  if ($[8] === Symbol.for("react.memo_cache_sentinel")) {
    t9 = /*#__PURE__*/_jsx(Divider, {});
    $[8] = t9;
  } else {
    t9 = $[8];
  }
  let t10;
  if ($[9] !== panel) {
    t10 = /*#__PURE__*/_jsx(DataTableGroupFields, {
      panel: panel
    });
    $[9] = panel;
    $[10] = t10;
  } else {
    t10 = $[10];
  }
  let t11;
  if ($[11] !== t10 || $[12] !== t8) {
    t11 = /*#__PURE__*/_jsxs(Box, {
      sx: t3,
      children: [t8, t9, t10]
    });
    $[11] = t10;
    $[12] = t8;
    $[13] = t11;
  } else {
    t11 = $[13];
  }
  let t12;
  if ($[14] === Symbol.for("react.memo_cache_sentinel")) {
    t12 = {
      position: "sticky",
      bottom: 0,
      px: 2,
      pt: 2,
      pb: 2,
      bgcolor: "background.paper"
    };
    $[14] = t12;
  } else {
    t12 = $[14];
  }
  let t13;
  if ($[15] !== api.groupBy || $[16] !== panel.draft) {
    t13 = changedFrom(panel.draft, api.groupBy);
    $[15] = api.groupBy;
    $[16] = panel.draft;
    $[17] = t13;
  } else {
    t13 = $[17];
  }
  const t14 = !t13;
  let t15;
  if ($[18] !== panel.apply || $[19] !== t14) {
    t15 = /*#__PURE__*/_jsx(Box, {
      sx: t12,
      children: /*#__PURE__*/_jsx(Button, {
        variant: "contained",
        size: "large",
        fullWidth: true,
        disabled: t14,
        onClick: panel.apply,
        children: "Apply"
      })
    });
    $[18] = panel.apply;
    $[19] = t14;
    $[20] = t15;
  } else {
    t15 = $[20];
  }
  let t16;
  if ($[21] !== panel.close || $[22] !== panel.isOpen || $[23] !== t11 || $[24] !== t15) {
    t16 = /*#__PURE__*/_jsxs(Sheet, {
      open: t1,
      onClose: t2,
      "aria-label": "Group rows",
      children: [t11, t15]
    });
    $[21] = panel.close;
    $[22] = panel.isOpen;
    $[23] = t11;
    $[24] = t15;
    $[25] = t16;
  } else {
    t16 = $[25];
  }
  return t16;
}
export function DataTableGroupPanel(t0) {
  const $ = _c(11);
  const {
    anchor,
    onClose
  } = t0;
  const api = useDataTableContext();
  let t1;
  if ($[0] === Symbol.for("react.memo_cache_sentinel")) {
    t1 = [];
    $[0] = t1;
  } else {
    t1 = $[0];
  }
  const [draft, setDraft] = useState(t1);
  const [openedFor, setOpenedFor] = useState(null);
  if (anchor !== openedFor) {
    setOpenedFor(anchor);
    if (anchor) {
      setDraft(api.groupBy);
    }
  }
  const t2 = Boolean(anchor);
  let t3;
  if ($[1] !== api || $[2] !== draft || $[3] !== onClose) {
    t3 = () => {
      api.setGroupBy(draft);
      onClose();
    };
    $[1] = api;
    $[2] = draft;
    $[3] = onClose;
    $[4] = t3;
  } else {
    t3 = $[4];
  }
  let t4;
  if ($[5] !== anchor || $[6] !== draft || $[7] !== onClose || $[8] !== t2 || $[9] !== t3) {
    const panel = {
      isOpen: t2,
      anchor,
      close: onClose,
      draft,
      setDraft,
      apply: t3
    };
    t4 = /*#__PURE__*/_jsx(DataTableGroupPopover, {
      panel: panel
    });
    $[5] = anchor;
    $[6] = draft;
    $[7] = onClose;
    $[8] = t2;
    $[9] = t3;
    $[10] = t4;
  } else {
    t4 = $[10];
  }
  return t4;
}
export function DataTableGroupMenu() {
  const $ = _c(19);
  const api = useDataTableContext();
  const panel = useGroupPanel(api);
  const levels = api.groupBy;
  let t0;
  if ($[0] !== api.groupByColumns) {
    t0 = field => api.groupByColumns?.find(c => c.field === field)?.label ?? field;
    $[0] = api.groupByColumns;
    $[1] = t0;
  } else {
    t0 = $[1];
  }
  const labelOf = t0;
  let t1;
  if ($[2] !== labelOf || $[3] !== levels[0] || $[4] !== levels.length) {
    t1 = levels.length === 0 ? "Group" : `Group: ${labelOf(levels[0])}${levels.length > 1 ? ` +${levels.length - 1}` : ""}`;
    $[2] = labelOf;
    $[3] = levels[0];
    $[4] = levels.length;
    $[5] = t1;
  } else {
    t1 = $[5];
  }
  const label = t1;
  let t2;
  let t3;
  if ($[6] === Symbol.for("react.memo_cache_sentinel")) {
    t2 = /*#__PURE__*/_jsx(GroupIcon, {});
    t3 = /*#__PURE__*/_jsx(ExpandMoreIcon, {});
    $[6] = t2;
    $[7] = t3;
  } else {
    t2 = $[6];
    t3 = $[7];
  }
  let t4;
  if ($[8] !== panel) {
    t4 = e => panel.open(e.currentTarget);
    $[8] = panel;
    $[9] = t4;
  } else {
    t4 = $[9];
  }
  let t5;
  if ($[10] !== label || $[11] !== panel.isOpen || $[12] !== t4) {
    t5 = /*#__PURE__*/_jsx(Button, {
      variant: "outlined",
      startIcon: t2,
      endIcon: t3,
      "aria-haspopup": "dialog",
      "aria-expanded": panel.isOpen,
      onClick: t4,
      children: label
    });
    $[10] = label;
    $[11] = panel.isOpen;
    $[12] = t4;
    $[13] = t5;
  } else {
    t5 = $[13];
  }
  let t6;
  if ($[14] !== panel) {
    t6 = /*#__PURE__*/_jsx(DataTableGroupPopover, {
      panel: panel
    });
    $[14] = panel;
    $[15] = t6;
  } else {
    t6 = $[15];
  }
  let t7;
  if ($[16] !== t5 || $[17] !== t6) {
    t7 = /*#__PURE__*/_jsxs(_Fragment, {
      children: [t5, t6]
    });
    $[16] = t5;
    $[17] = t6;
    $[18] = t7;
  } else {
    t7 = $[18];
  }
  return t7;
}