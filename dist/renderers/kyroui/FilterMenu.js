import { c as _c } from "react/compiler-runtime";
import { useEffect, useEffectEvent, useMemo, useState } from 'react';
import { Autocomplete, Box, Button, ChipPicker, DatePicker, DateRangePicker, Divider, FormDialog, IconButton, Link, Popover, Sheet, Stack, TextField, Tooltip, Typography } from '@kyrobit/kyroui';
import { countFilterValues, filterValuesEqual, summarizeFilterValues, useFilterLabels } from '@kyrobit/datatable';
import { useDataTableContext } from './context.js';
import { SortableList, SortableRow } from './Sortable.js';
import { ArrowBackIcon, CloseIcon, TrashIcon } from './icons.js';
import { ConfirmDialog } from './ConfirmDialog.js';
import { useDialogSize } from './dialogSize.js';
import { jsx as _jsx, Fragment as _Fragment, jsxs as _jsxs } from "react/jsx-runtime";
function ChoiceFilterField(t0) {
  const $ = _c(9);
  const {
    column,
    value: raw,
    onChange
  } = t0;
  let t1;
  if ($[0] !== raw) {
    t1 = Array.isArray(raw) ? raw : [];
    $[0] = raw;
    $[1] = t1;
  } else {
    t1 = $[1];
  }
  const value = t1;
  const multi = column.multi !== false;
  const t2 = multi ? value : value[0] ?? null;
  let t3;
  if ($[2] !== onChange) {
    t3 = next => onChange(next === null ? [] : Array.isArray(next) ? next : [next]);
    $[2] = onChange;
    $[3] = t3;
  } else {
    t3 = $[3];
  }
  let t4;
  if ($[4] !== column.options || $[5] !== multi || $[6] !== t2 || $[7] !== t3) {
    t4 = /*#__PURE__*/_jsx(ChipPicker, {
      options: column.options,
      multiple: multi,
      value: t2,
      onChange: t3
    });
    $[4] = column.options;
    $[5] = multi;
    $[6] = t2;
    $[7] = t3;
    $[8] = t4;
  } else {
    t4 = $[8];
  }
  return t4;
}
function SelectFilterField(t0) {
  const $ = _c(44);
  const {
    column,
    value: raw,
    onChange
  } = t0;
  let t1;
  if ($[0] !== raw) {
    t1 = Array.isArray(raw) ? raw : typeof raw === "string" && raw ? [raw] : [];
    $[0] = raw;
    $[1] = t1;
  } else {
    t1 = $[1];
  }
  const value = t1;
  const multiple = column.multi !== false;
  const source = column.options;
  const api = useDataTableContext();
  let t2;
  if ($[2] !== column) {
    t2 = [column];
    $[2] = column;
    $[3] = t2;
  } else {
    t2 = $[3];
  }
  let t3;
  if ($[4] !== column.field || $[5] !== value) {
    t3 = {
      [column.field]: value
    };
    $[4] = column.field;
    $[5] = value;
    $[6] = t3;
  } else {
    t3 = $[6];
  }
  const labelOf = useFilterLabels(api, t2, t3);
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  let t4;
  if ($[7] === Symbol.for("react.memo_cache_sentinel")) {
    t4 = [];
    $[7] = t4;
  } else {
    t4 = $[7];
  }
  const [found, setFound] = useState(t4);
  const [loading, setLoading] = useState(false);
  let t5;
  if ($[8] !== api || $[9] !== column.field) {
    t5 = options => api.rememberFilterLabels(column.field, options);
    $[8] = api;
    $[9] = column.field;
    $[10] = t5;
  } else {
    t5 = $[10];
  }
  const remember = useEffectEvent(t5);
  let t6;
  if ($[11] !== source) {
    t6 = typeof source === "function" ? undefined : source.map(_temp);
    $[11] = source;
    $[12] = t6;
  } else {
    t6 = $[12];
  }
  const staticOptions = t6;
  let t7;
  if ($[13] !== open || $[14] !== query || $[15] !== remember || $[16] !== source) {
    t7 = () => {
      if (!open || typeof source !== "function") {
        return;
      }
      let cancelled = false;
      setLoading(true);
      const timer = setTimeout(() => {
        source(query).then(results => {
          if (cancelled) {
            return;
          }
          remember(results);
          setFound(results.map(_temp2));
        }).finally(() => {
          if (!cancelled) {
            setLoading(false);
          }
        });
      }, query ? 300 : 0);
      return () => {
        cancelled = true;
        clearTimeout(timer);
      };
    };
    $[13] = open;
    $[14] = query;
    $[15] = remember;
    $[16] = source;
    $[17] = t7;
  } else {
    t7 = $[17];
  }
  let t8;
  if ($[18] !== open || $[19] !== query || $[20] !== source) {
    t8 = [open, query, source];
    $[18] = open;
    $[19] = query;
    $[20] = source;
    $[21] = t8;
  } else {
    t8 = $[21];
  }
  useEffect(t7, t8);
  let t9;
  if ($[22] !== column || $[23] !== labelOf || $[24] !== value) {
    let t10;
    if ($[26] !== column || $[27] !== labelOf) {
      t10 = id => ({
        id,
        label: labelOf(column, id)
      });
      $[26] = column;
      $[27] = labelOf;
      $[28] = t10;
    } else {
      t10 = $[28];
    }
    t9 = value.map(t10);
    $[22] = column;
    $[23] = labelOf;
    $[24] = value;
    $[25] = t9;
  } else {
    t9 = $[25];
  }
  const selected = t9;
  const t10 = staticOptions ?? found;
  const t11 = multiple ? selected : selected[0] ?? null;
  let t12;
  if ($[29] !== onChange) {
    t12 = (_, next) => onChange(Array.isArray(next) ? next.map(_temp3) : next ? [next.id] : []);
    $[29] = onChange;
    $[30] = t12;
  } else {
    t12 = $[30];
  }
  const t13 = staticOptions ? undefined : _temp6;
  let t14;
  let t15;
  let t16;
  if ($[31] === Symbol.for("react.memo_cache_sentinel")) {
    t14 = () => setOpen(true);
    t15 = () => {
      setOpen(false);
      setFound([]);
    };
    t16 = (__0, next_0, reason) => setQuery(reason === "input" ? next_0 : "");
    $[31] = t14;
    $[32] = t15;
    $[33] = t16;
  } else {
    t14 = $[31];
    t15 = $[32];
    t16 = $[33];
  }
  let t17;
  if ($[34] !== column.label) {
    t17 = column.label.toLowerCase();
    $[34] = column.label;
    $[35] = t17;
  } else {
    t17 = $[35];
  }
  const t18 = `Select ${t17}`;
  let t19;
  if ($[36] !== loading || $[37] !== multiple || $[38] !== t10 || $[39] !== t11 || $[40] !== t12 || $[41] !== t13 || $[42] !== t18) {
    t19 = /*#__PURE__*/_jsx(Autocomplete, {
      multiple: multiple,
      fullWidth: true,
      options: t10,
      value: t11,
      onChange: t12,
      getOptionLabel: _temp4,
      isOptionEqualToValue: _temp5,
      filterOptions: t13,
      loading: loading,
      onOpen: t14,
      onClose: t15,
      onInputChange: t16,
      placeholder: t18
    });
    $[36] = loading;
    $[37] = multiple;
    $[38] = t10;
    $[39] = t11;
    $[40] = t12;
    $[41] = t13;
    $[42] = t18;
    $[43] = t19;
  } else {
    t19 = $[43];
  }
  return t19;
}
function _temp6(options_0) {
  return options_0;
}
function _temp5(option_3, chosen) {
  return option_3.id === chosen.id;
}
function _temp4(option_2) {
  return option_2.label;
}
function _temp3(option_1) {
  return option_1.id;
}
function _temp2(option_0) {
  return {
    id: option_0.value,
    label: option_0.label
  };
}
function _temp(option) {
  return {
    id: option.value,
    label: option.label
  };
}
function TextFilterField(t0) {
  const $ = _c(10);
  const {
    column,
    value: raw,
    onChange
  } = t0;
  const value = typeof raw === "string" ? raw : "";
  const t1 = column.inputType === "number" ? "number" : "text";
  let t2;
  if ($[0] !== column.label || $[1] !== column.placeholder) {
    t2 = column.placeholder ?? `Enter ${column.label.toLowerCase()}`;
    $[0] = column.label;
    $[1] = column.placeholder;
    $[2] = t2;
  } else {
    t2 = $[2];
  }
  let t3;
  if ($[3] !== onChange) {
    t3 = e => onChange(e.target.value);
    $[3] = onChange;
    $[4] = t3;
  } else {
    t3 = $[4];
  }
  let t4;
  if ($[5] !== t1 || $[6] !== t2 || $[7] !== t3 || $[8] !== value) {
    t4 = /*#__PURE__*/_jsx(TextField, {
      size: "small",
      fullWidth: true,
      type: t1,
      placeholder: t2,
      value: value,
      onChange: t3
    });
    $[5] = t1;
    $[6] = t2;
    $[7] = t3;
    $[8] = value;
    $[9] = t4;
  } else {
    t4 = $[9];
  }
  return t4;
}
function DateFilterField(t0) {
  const $ = _c(15);
  const {
    column,
    value: raw,
    onChange
  } = t0;
  let t1;
  if ($[0] !== raw) {
    t1 = raw && typeof raw === "object" && !Array.isArray(raw) ? raw : {};
    $[0] = raw;
    $[1] = t1;
  } else {
    t1 = $[1];
  }
  const value = t1;
  if (!column.range) {
    const t2 = value.from ?? null;
    let t3;
    if ($[2] !== onChange) {
      t3 = next => onChange({
        from: next || undefined
      });
      $[2] = onChange;
      $[3] = t3;
    } else {
      t3 = $[3];
    }
    let t4;
    if ($[4] !== t2 || $[5] !== t3) {
      t4 = /*#__PURE__*/_jsx(DatePicker, {
        size: "small",
        fullWidth: true,
        clearable: true,
        locale: "en-US",
        value: t2,
        onChange: t3
      });
      $[4] = t2;
      $[5] = t3;
      $[6] = t4;
    } else {
      t4 = $[6];
    }
    return t4;
  }
  const t2 = value.from ?? null;
  const t3 = value.to ?? null;
  let t4;
  if ($[7] !== t2 || $[8] !== t3) {
    t4 = [t2, t3];
    $[7] = t2;
    $[8] = t3;
    $[9] = t4;
  } else {
    t4 = $[9];
  }
  let t5;
  if ($[10] !== onChange) {
    t5 = t6 => {
      const [from, to] = t6;
      return onChange({
        from: from ?? undefined,
        to: to ?? undefined
      });
    };
    $[10] = onChange;
    $[11] = t5;
  } else {
    t5 = $[11];
  }
  let t6;
  if ($[12] !== t4 || $[13] !== t5) {
    t6 = /*#__PURE__*/_jsx(DateRangePicker, {
      size: "small",
      fullWidth: true,
      clearable: true,
      locale: "en-US",
      value: t4,
      onChange: t5
    });
    $[12] = t4;
    $[13] = t5;
    $[14] = t6;
  } else {
    t6 = $[14];
  }
  return t6;
}
function FilterField(t0) {
  const $ = _c(23);
  const {
    column,
    value,
    onChange,
    renderers
  } = t0;
  const Custom = renderers?.[column.type];
  if (Custom) {
    let t1;
    if ($[0] !== Custom || $[1] !== column || $[2] !== onChange || $[3] !== value) {
      t1 = Custom({
        column,
        value,
        onChange
      });
      $[0] = Custom;
      $[1] = column;
      $[2] = onChange;
      $[3] = value;
      $[4] = t1;
    } else {
      t1 = $[4];
    }
    let t2;
    if ($[5] !== t1) {
      t2 = /*#__PURE__*/_jsx(_Fragment, {
        children: t1
      });
      $[5] = t1;
      $[6] = t2;
    } else {
      t2 = $[6];
    }
    return t2;
  }
  switch (column.type) {
    case "select":
      {
        let t1;
        if ($[7] !== column || $[8] !== onChange || $[9] !== value) {
          t1 = /*#__PURE__*/_jsx(SelectFilterField, {
            column: column,
            value: value,
            onChange: onChange
          });
          $[7] = column;
          $[8] = onChange;
          $[9] = value;
          $[10] = t1;
        } else {
          t1 = $[10];
        }
        return t1;
      }
    case "choice":
      {
        let t1;
        if ($[11] !== column || $[12] !== onChange || $[13] !== value) {
          t1 = /*#__PURE__*/_jsx(ChoiceFilterField, {
            column: column,
            value: value,
            onChange: onChange
          });
          $[11] = column;
          $[12] = onChange;
          $[13] = value;
          $[14] = t1;
        } else {
          t1 = $[14];
        }
        return t1;
      }
    case "text":
      {
        let t1;
        if ($[15] !== column || $[16] !== onChange || $[17] !== value) {
          t1 = /*#__PURE__*/_jsx(TextFilterField, {
            column: column,
            value: value,
            onChange: onChange
          });
          $[15] = column;
          $[16] = onChange;
          $[17] = value;
          $[18] = t1;
        } else {
          t1 = $[18];
        }
        return t1;
      }
    case "date":
      {
        let t1;
        if ($[19] !== column || $[20] !== onChange || $[21] !== value) {
          t1 = /*#__PURE__*/_jsx(DateFilterField, {
            column: column,
            value: value,
            onChange: onChange
          });
          $[19] = column;
          $[20] = onChange;
          $[21] = value;
          $[22] = t1;
        } else {
          t1 = $[22];
        }
        return t1;
      }
  }
}
function FilterFields({
  filterColumns,
  draft,
  onDraftChange,
  renderers
}) {
  return filterColumns.map(column => /*#__PURE__*/_jsxs(Box, {
    children: [/*#__PURE__*/_jsx(Typography, {
      sx: {
        fontSize: 'lg',
        fontWeight: 600,
        color: 'text.primary',
        mt: 'md',
        mb: 'sm'
      },
      children: column.label
    }), /*#__PURE__*/_jsx(FilterField, {
      column: column,
      value: draft[column.field],
      onChange: next => onDraftChange({
        ...draft,
        [column.field]: next
      }),
      renderers: renderers
    })]
  }, column.field));
}
function ClearAll(t0) {
  const $ = _c(3);
  const {
    onClick
  } = t0;
  let t1;
  if ($[0] === Symbol.for("react.memo_cache_sentinel")) {
    t1 = {
      background: "none",
      border: "none",
      p: 0,
      fontSize: "md",
      fontWeight: 600,
      color: "error.main"
    };
    $[0] = t1;
  } else {
    t1 = $[0];
  }
  let t2;
  if ($[1] !== onClick) {
    t2 = /*#__PURE__*/_jsx(Link, {
      component: "button",
      type: "button",
      onClick: onClick,
      sx: t1,
      children: "Clear all"
    });
    $[1] = onClick;
    $[2] = t2;
  } else {
    t2 = $[2];
  }
  return t2;
}
export function DataTableFilterPopover(t0) {
  const $ = _c(45);
  const {
    panel,
    filterColumns,
    presets,
    filterRenderers
  } = t0;
  const [mode, setMode] = useState("filter");
  const [name, setName] = useState("");
  const [wasOpen, setWasOpen] = useState(panel.isOpen);
  if (panel.isOpen !== wasOpen) {
    setWasOpen(panel.isOpen);
    setMode("filter");
    setName("");
  }
  let t1;
  if ($[0] !== panel.draft) {
    t1 = countFilterValues(panel.draft);
    $[0] = panel.draft;
    $[1] = t1;
  } else {
    t1 = $[1];
  }
  const draftEmpty = t1 === 0;
  let t2;
  if ($[2] !== name || $[3] !== panel || $[4] !== presets) {
    t2 = () => {
      const trimmed = name.trim();
      if (!trimmed || !presets) {
        return;
      }
      panel.apply(presets.create(trimmed, panel.draft));
    };
    $[2] = name;
    $[3] = panel;
    $[4] = presets;
    $[5] = t2;
  } else {
    t2 = $[5];
  }
  const saveFilter = t2;
  let t3;
  if ($[6] === Symbol.for("react.memo_cache_sentinel")) {
    t3 = {
      px: "lg",
      pt: "md",
      pb: "lg"
    };
    $[6] = t3;
  } else {
    t3 = $[6];
  }
  let t4;
  if ($[7] === Symbol.for("react.memo_cache_sentinel")) {
    t4 = {
      mb: "md"
    };
    $[7] = t4;
  } else {
    t4 = $[7];
  }
  let t5;
  if ($[8] !== mode) {
    t5 = mode === "save" && /*#__PURE__*/_jsx(IconButton, {
      size: "small",
      onClick: () => setMode("filter"),
      "aria-label": "Back",
      children: /*#__PURE__*/_jsx(ArrowBackIcon, {
        fontSize: "small"
      })
    });
    $[8] = mode;
    $[9] = t5;
  } else {
    t5 = $[9];
  }
  let t6;
  if ($[10] === Symbol.for("react.memo_cache_sentinel")) {
    t6 = {
      fontSize: "h5",
      fontWeight: 600,
      color: "text.primary"
    };
    $[10] = t6;
  } else {
    t6 = $[10];
  }
  const t7 = mode === "save" ? "Save as view" : "Filter";
  let t8;
  if ($[11] !== t7) {
    t8 = /*#__PURE__*/_jsx(Typography, {
      sx: t6,
      children: t7
    });
    $[11] = t7;
    $[12] = t8;
  } else {
    t8 = $[12];
  }
  let t9;
  if ($[13] !== t5 || $[14] !== t8) {
    t9 = /*#__PURE__*/_jsxs(Stack, {
      direction: "row",
      spacing: "sm",
      alignItems: "center",
      children: [t5, t8]
    });
    $[13] = t5;
    $[14] = t8;
    $[15] = t9;
  } else {
    t9 = $[15];
  }
  let t10;
  if ($[16] === Symbol.for("react.memo_cache_sentinel")) {
    t10 = /*#__PURE__*/_jsx(CloseIcon, {
      fontSize: "small"
    });
    $[16] = t10;
  } else {
    t10 = $[16];
  }
  let t11;
  if ($[17] !== panel.close) {
    t11 = /*#__PURE__*/_jsx(IconButton, {
      variant: "tonal",
      size: "small",
      onClick: panel.close,
      "aria-label": "Close filters",
      children: t10
    });
    $[17] = panel.close;
    $[18] = t11;
  } else {
    t11 = $[18];
  }
  let t12;
  if ($[19] !== t11 || $[20] !== t9) {
    t12 = /*#__PURE__*/_jsxs(Stack, {
      direction: "row",
      alignItems: "center",
      justifyContent: "space-between",
      sx: t4,
      children: [t9, t11]
    });
    $[19] = t11;
    $[20] = t9;
    $[21] = t12;
  } else {
    t12 = $[21];
  }
  let t13;
  if ($[22] === Symbol.for("react.memo_cache_sentinel")) {
    t13 = /*#__PURE__*/_jsx(Divider, {});
    $[22] = t13;
  } else {
    t13 = $[22];
  }
  let t14;
  if ($[23] !== draftEmpty || $[24] !== filterColumns || $[25] !== filterRenderers || $[26] !== mode || $[27] !== panel || $[28] !== presets) {
    t14 = mode === "filter" && /*#__PURE__*/_jsxs(_Fragment, {
      children: [/*#__PURE__*/_jsx(FilterFields, {
        filterColumns: filterColumns,
        draft: panel.draft,
        onDraftChange: panel.setDraft,
        renderers: filterRenderers
      }), /*#__PURE__*/_jsx(Divider, {
        sx: {
          mt: "lg"
        }
      }), /*#__PURE__*/_jsxs(Stack, {
        direction: "row",
        alignItems: "center",
        justifyContent: "space-between",
        sx: {
          mt: "md"
        },
        children: [/*#__PURE__*/_jsx(ClearAll, {
          onClick: panel.clear
        }), /*#__PURE__*/_jsxs(Stack, {
          direction: "row",
          spacing: "sm",
          children: [presets && /*#__PURE__*/_jsx(Button, {
            variant: "outlined",
            disabled: draftEmpty,
            onClick: () => setMode("save"),
            children: "Save"
          }), /*#__PURE__*/_jsx(Button, {
            variant: "contained",
            onClick: () => panel.apply(),
            children: "Apply"
          })]
        })]
      })]
    });
    $[23] = draftEmpty;
    $[24] = filterColumns;
    $[25] = filterRenderers;
    $[26] = mode;
    $[27] = panel;
    $[28] = presets;
    $[29] = t14;
  } else {
    t14 = $[29];
  }
  let t15;
  if ($[30] !== filterColumns || $[31] !== mode || $[32] !== name || $[33] !== panel.draft || $[34] !== saveFilter) {
    t15 = mode === "save" && /*#__PURE__*/_jsxs(_Fragment, {
      children: [/*#__PURE__*/_jsx(TextField, {
        autoFocus: true,
        fullWidth: true,
        placeholder: "View name",
        value: name,
        onChange: e => setName(e.target.value),
        inputProps: {
          onKeyDown: e_0 => {
            if (e_0.key === "Enter") {
              e_0.preventDefault();
              saveFilter();
            }
          }
        },
        sx: {
          mt: "lg"
        }
      }), /*#__PURE__*/_jsx(Typography, {
        sx: {
          fontSize: "sm",
          color: "text.secondary",
          mt: "sm"
        },
        children: summarizeFilterValues(panel.draft, filterColumns)
      }), /*#__PURE__*/_jsx(Stack, {
        direction: "row",
        justifyContent: "flex-end",
        sx: {
          mt: "lg"
        },
        children: /*#__PURE__*/_jsx(Button, {
          variant: "contained",
          disabled: !name.trim(),
          onClick: saveFilter,
          children: "Save & apply"
        })
      })]
    });
    $[30] = filterColumns;
    $[31] = mode;
    $[32] = name;
    $[33] = panel.draft;
    $[34] = saveFilter;
    $[35] = t15;
  } else {
    t15 = $[35];
  }
  let t16;
  if ($[36] !== t12 || $[37] !== t14 || $[38] !== t15) {
    t16 = /*#__PURE__*/_jsxs(Box, {
      sx: t3,
      children: [t12, t13, t14, t15]
    });
    $[36] = t12;
    $[37] = t14;
    $[38] = t15;
    $[39] = t16;
  } else {
    t16 = $[39];
  }
  let t17;
  if ($[40] !== panel.anchor || $[41] !== panel.close || $[42] !== panel.isOpen || $[43] !== t16) {
    t17 = /*#__PURE__*/_jsx(Popover, {
      anchorEl: panel.anchor,
      open: panel.isOpen,
      onClose: panel.close,
      placement: "bottom-end",
      "aria-label": "Filters",
      sx: _temp7,
      children: t16
    });
    $[40] = panel.anchor;
    $[41] = panel.close;
    $[42] = panel.isOpen;
    $[43] = t16;
    $[44] = t17;
  } else {
    t17 = $[44];
  }
  return t17;
}
function _temp7(theme) {
  return {
    width: 400,
    maxWidth: `calc(100vw - 2 * ${theme.spacing("lg")})`
  };
}
const showResults = count => count === undefined ? 'Show results' : `Show ${count.toLocaleString()} ${count === 1 ? 'result' : 'results'}`;
export function DataTableFilterSheet(t0) {
  const $ = _c(27);
  const {
    panel,
    filterColumns,
    filterRenderers
  } = t0;
  const t1 = panel.isOpen;
  const t2 = panel.close;
  let t3;
  if ($[0] === Symbol.for("react.memo_cache_sentinel")) {
    t3 = {
      px: "lg"
    };
    $[0] = t3;
  } else {
    t3 = $[0];
  }
  let t4;
  if ($[1] === Symbol.for("react.memo_cache_sentinel")) {
    t4 = {
      pb: "md"
    };
    $[1] = t4;
  } else {
    t4 = $[1];
  }
  let t5;
  if ($[2] === Symbol.for("react.memo_cache_sentinel")) {
    t5 = /*#__PURE__*/_jsx(Typography, {
      sx: {
        fontSize: "h5",
        fontWeight: 600,
        color: "text.primary"
      },
      children: "Filter"
    });
    $[2] = t5;
  } else {
    t5 = $[2];
  }
  let t6;
  if ($[3] !== panel.clear) {
    t6 = /*#__PURE__*/_jsxs(Stack, {
      direction: "row",
      alignItems: "center",
      justifyContent: "space-between",
      sx: t4,
      children: [t5, /*#__PURE__*/_jsx(ClearAll, {
        onClick: panel.clear
      })]
    });
    $[3] = panel.clear;
    $[4] = t6;
  } else {
    t6 = $[4];
  }
  let t7;
  if ($[5] === Symbol.for("react.memo_cache_sentinel")) {
    t7 = /*#__PURE__*/_jsx(Divider, {});
    $[5] = t7;
  } else {
    t7 = $[5];
  }
  let t8;
  if ($[6] !== filterColumns || $[7] !== filterRenderers || $[8] !== panel.draft || $[9] !== panel.setDraft) {
    t8 = /*#__PURE__*/_jsx(FilterFields, {
      filterColumns: filterColumns,
      draft: panel.draft,
      onDraftChange: panel.setDraft,
      renderers: filterRenderers
    });
    $[6] = filterColumns;
    $[7] = filterRenderers;
    $[8] = panel.draft;
    $[9] = panel.setDraft;
    $[10] = t8;
  } else {
    t8 = $[10];
  }
  let t9;
  if ($[11] !== t6 || $[12] !== t8) {
    t9 = /*#__PURE__*/_jsxs(Box, {
      sx: t3,
      children: [t6, t7, t8]
    });
    $[11] = t6;
    $[12] = t8;
    $[13] = t9;
  } else {
    t9 = $[13];
  }
  let t10;
  if ($[14] === Symbol.for("react.memo_cache_sentinel")) {
    t10 = {
      position: "sticky",
      bottom: 0,
      px: "lg",
      pt: "lg",
      pb: "lg",
      bgcolor: "background.paper"
    };
    $[14] = t10;
  } else {
    t10 = $[14];
  }
  let t11;
  if ($[15] !== panel) {
    t11 = () => panel.apply();
    $[15] = panel;
    $[16] = t11;
  } else {
    t11 = $[16];
  }
  let t12;
  if ($[17] !== panel.resultCount) {
    t12 = showResults(panel.resultCount);
    $[17] = panel.resultCount;
    $[18] = t12;
  } else {
    t12 = $[18];
  }
  let t13;
  if ($[19] !== t11 || $[20] !== t12) {
    t13 = /*#__PURE__*/_jsx(Box, {
      sx: t10,
      children: /*#__PURE__*/_jsx(Button, {
        variant: "contained",
        size: "large",
        fullWidth: true,
        onClick: t11,
        children: t12
      })
    });
    $[19] = t11;
    $[20] = t12;
    $[21] = t13;
  } else {
    t13 = $[21];
  }
  let t14;
  if ($[22] !== panel.close || $[23] !== panel.isOpen || $[24] !== t13 || $[25] !== t9) {
    t14 = /*#__PURE__*/_jsxs(Sheet, {
      open: t1,
      onClose: t2,
      "aria-label": "Filters",
      children: [t9, t13]
    });
    $[22] = panel.close;
    $[23] = panel.isOpen;
    $[24] = t13;
    $[25] = t9;
    $[26] = t14;
  } else {
    t14 = $[26];
  }
  return t14;
}
export function DataTableFilterMenu(t0) {
  const $ = _c(25);
  let anchorEl;
  let draft;
  let onApply;
  let onClose;
  let onDraftChange;
  let rest;
  if ($[0] !== t0) {
    ({
      anchorEl,
      onClose,
      draft,
      onDraftChange,
      onApply,
      ...rest
    } = t0);
    $[0] = t0;
    $[1] = anchorEl;
    $[2] = draft;
    $[3] = onApply;
    $[4] = onClose;
    $[5] = onDraftChange;
    $[6] = rest;
  } else {
    anchorEl = $[1];
    draft = $[2];
    onApply = $[3];
    onClose = $[4];
    onDraftChange = $[5];
    rest = $[6];
  }
  const t1 = Boolean(anchorEl);
  let t2;
  if ($[7] !== draft || $[8] !== onApply || $[9] !== onClose) {
    t2 = presetId => {
      onApply(draft, presetId);
      onClose();
    };
    $[7] = draft;
    $[8] = onApply;
    $[9] = onClose;
    $[10] = t2;
  } else {
    t2 = $[10];
  }
  let t3;
  if ($[11] !== onApply || $[12] !== onClose) {
    t3 = () => {
      onApply({});
      onClose();
    };
    $[11] = onApply;
    $[12] = onClose;
    $[13] = t3;
  } else {
    t3 = $[13];
  }
  let t4;
  if ($[14] !== anchorEl || $[15] !== draft || $[16] !== onClose || $[17] !== onDraftChange || $[18] !== t1 || $[19] !== t2 || $[20] !== t3) {
    t4 = {
      isOpen: t1,
      anchor: anchorEl,
      close: onClose,
      draft,
      setDraft: onDraftChange,
      apply: t2,
      clear: t3
    };
    $[14] = anchorEl;
    $[15] = draft;
    $[16] = onClose;
    $[17] = onDraftChange;
    $[18] = t1;
    $[19] = t2;
    $[20] = t3;
    $[21] = t4;
  } else {
    t4 = $[21];
  }
  const panel = t4;
  let t5;
  if ($[22] !== panel || $[23] !== rest) {
    t5 = /*#__PURE__*/_jsx(DataTableFilterPopover, {
      panel: panel,
      ...rest
    });
    $[22] = panel;
    $[23] = rest;
    $[24] = t5;
  } else {
    t5 = $[24];
  }
  return t5;
}
export function ManageViewsDialog(t0) {
  const $ = _c(60);
  const {
    open,
    onClose,
    presets,
    filterColumns
  } = t0;
  const size = useDialogSize();
  const [editingId, setEditingId] = useState(null);
  const [editName, setEditName] = useState("");
  let t1;
  if ($[0] === Symbol.for("react.memo_cache_sentinel")) {
    t1 = {};
    $[0] = t1;
  } else {
    t1 = $[0];
  }
  const [editFilters, setEditFilters] = useState(t1);
  let close;
  let commitEdit;
  let editing;
  let startEdit;
  let t2;
  let t3;
  if ($[1] !== editFilters || $[2] !== editName || $[3] !== editingId || $[4] !== onClose || $[5] !== presets) {
    editing = editingId ? presets.all.find(p => p.id === editingId) : null;
    let t4;
    if ($[12] !== onClose) {
      t4 = () => {
        setEditingId(null);
        onClose();
      };
      $[12] = onClose;
      $[13] = t4;
    } else {
      t4 = $[13];
    }
    close = t4;
    let t5;
    if ($[14] !== presets) {
      t5 = id => {
        const preset = presets.all.find(p_0 => p_0.id === id);
        if (!preset) {
          return;
        }
        setEditName(preset.name);
        setEditFilters(preset.filters);
        setEditingId(id);
      };
      $[14] = presets;
      $[15] = t5;
    } else {
      t5 = $[15];
    }
    startEdit = t5;
    let t6;
    if ($[16] !== editFilters || $[17] !== editName || $[18] !== editingId || $[19] !== presets) {
      t6 = () => {
        const trimmed = editName.trim();
        if (!editingId || !trimmed) {
          return;
        }
        presets.update(editingId, trimmed, editFilters);
        setEditingId(null);
      };
      $[16] = editFilters;
      $[17] = editName;
      $[18] = editingId;
      $[19] = presets;
      $[20] = t6;
    } else {
      t6 = $[20];
    }
    commitEdit = t6;
    t2 = Boolean;
    t3 = editing && (editName.trim() !== editing.name || !filterValuesEqual(editFilters, editing.filters));
    $[1] = editFilters;
    $[2] = editName;
    $[3] = editingId;
    $[4] = onClose;
    $[5] = presets;
    $[6] = close;
    $[7] = commitEdit;
    $[8] = editing;
    $[9] = startEdit;
    $[10] = t2;
    $[11] = t3;
  } else {
    close = $[6];
    commitEdit = $[7];
    editing = $[8];
    startEdit = $[9];
    t2 = $[10];
    t3 = $[11];
  }
  const isEditDirty = t2(t3);
  const [confirmDiscardOpen, setConfirmDiscardOpen] = useState(false);
  const [pendingDelete, setPendingDelete] = useState(null);
  let t4;
  if ($[21] !== isEditDirty) {
    t4 = () => {
      if (isEditDirty) {
        setConfirmDiscardOpen(true);
        return;
      }
      setEditingId(null);
    };
    $[21] = isEditDirty;
    $[22] = t4;
  } else {
    t4 = $[22];
  }
  const discardEdit = t4;
  const t5 = editing ? "Edit view" : "Views";
  let t6;
  if ($[23] !== close || $[24] !== commitEdit || $[25] !== discardEdit || $[26] !== editName || $[27] !== editing) {
    t6 = editing ? {
      onSubmit: commitEdit,
      submitLabel: "Save",
      submitDisabled: !editName.trim(),
      onCancel: discardEdit,
      cancelLabel: "Discard"
    } : {
      actions: /*#__PURE__*/_jsx(Button, {
        variant: "contained",
        onClick: close,
        children: "Done"
      })
    };
    $[23] = close;
    $[24] = commitEdit;
    $[25] = discardEdit;
    $[26] = editName;
    $[27] = editing;
    $[28] = t6;
  } else {
    t6 = $[28];
  }
  let t7;
  if ($[29] !== commitEdit || $[30] !== editFilters || $[31] !== editName || $[32] !== editing || $[33] !== filterColumns || $[34] !== presets || $[35] !== startEdit) {
    t7 = editing ? /*#__PURE__*/_jsxs(Box, {
      children: [/*#__PURE__*/_jsx(Typography, {
        sx: {
          fontSize: "lg",
          fontWeight: 600,
          color: "text.primary",
          mb: "sm"
        },
        children: "Name"
      }), /*#__PURE__*/_jsx(TextField, {
        autoFocus: true,
        fullWidth: true,
        placeholder: "View name",
        value: editName,
        onChange: e => setEditName(e.target.value),
        inputProps: {
          onKeyDown: e_0 => {
            if (e_0.key === "Enter") {
              e_0.preventDefault();
              commitEdit();
            }
          }
        }
      }), filterColumns.map(column => /*#__PURE__*/_jsxs(Box, {
        children: [/*#__PURE__*/_jsx(Typography, {
          sx: {
            fontSize: "lg",
            fontWeight: 600,
            color: "text.primary",
            mt: "lg",
            mb: "sm"
          },
          children: column.label
        }), /*#__PURE__*/_jsx(FilterField, {
          column: column,
          value: editFilters[column.field],
          onChange: next => setEditFilters({
            ...editFilters,
            [column.field]: next
          })
        })]
      }, column.field))]
    }) : /*#__PURE__*/_jsx(Stack, {
      spacing: "xs",
      sx: {
        maxHeight: 380,
        overflowY: "auto"
      },
      children: /*#__PURE__*/_jsx(SortableList, {
        ids: presets.all.map(_temp8),
        onMove: presets.reorder,
        children: presets.all.map(p_2 => /*#__PURE__*/_jsxs(SortableRow, {
          id: p_2.id,
          onClick: () => startEdit(p_2.id),
          children: [/*#__PURE__*/_jsxs(Box, {
            sx: {
              flex: 1,
              minWidth: 0
            },
            children: [/*#__PURE__*/_jsx(Typography, {
              noWrap: true,
              sx: {
                fontSize: "lg",
                fontWeight: 600,
                color: "text.primary"
              },
              children: p_2.name
            }), /*#__PURE__*/_jsx(Typography, {
              noWrap: true,
              sx: {
                fontSize: "sm",
                color: "text.secondary"
              },
              children: summarizeFilterValues(p_2.filters, filterColumns)
            })]
          }), /*#__PURE__*/_jsx(Stack, {
            direction: "row",
            spacing: "xs",
            onClick: _temp9,
            children: /*#__PURE__*/_jsx(Tooltip, {
              title: "Delete",
              children: /*#__PURE__*/_jsx(IconButton, {
                size: "small",
                color: "error",
                "aria-label": `Delete ${p_2.name}`,
                onClick: () => setPendingDelete(p_2),
                children: /*#__PURE__*/_jsx(TrashIcon, {
                  fontSize: "small"
                })
              })
            })
          })]
        }, p_2.id))
      })
    });
    $[29] = commitEdit;
    $[30] = editFilters;
    $[31] = editName;
    $[32] = editing;
    $[33] = filterColumns;
    $[34] = presets;
    $[35] = startEdit;
    $[36] = t7;
  } else {
    t7 = $[36];
  }
  let t8;
  if ($[37] !== close || $[38] !== open || $[39] !== size || $[40] !== t5 || $[41] !== t6 || $[42] !== t7) {
    t8 = /*#__PURE__*/_jsx(FormDialog, {
      open: open,
      onClose: close,
      title: t5,
      ...size,
      ...t6,
      children: t7
    });
    $[37] = close;
    $[38] = open;
    $[39] = size;
    $[40] = t5;
    $[41] = t6;
    $[42] = t7;
    $[43] = t8;
  } else {
    t8 = $[43];
  }
  const t9 = Boolean(pendingDelete);
  const t10 = `"${pendingDelete?.name}" will be removed for good.`;
  let t11;
  if ($[44] === Symbol.for("react.memo_cache_sentinel")) {
    t11 = () => setPendingDelete(null);
    $[44] = t11;
  } else {
    t11 = $[44];
  }
  let t12;
  if ($[45] !== pendingDelete || $[46] !== presets) {
    t12 = () => {
      if (pendingDelete) {
        presets.remove(pendingDelete.id);
      }
      setPendingDelete(null);
    };
    $[45] = pendingDelete;
    $[46] = presets;
    $[47] = t12;
  } else {
    t12 = $[47];
  }
  let t13;
  if ($[48] !== t10 || $[49] !== t12 || $[50] !== t9) {
    t13 = /*#__PURE__*/_jsx(ConfirmDialog, {
      open: t9,
      title: "Delete this view?",
      description: t10,
      confirmLabel: "Delete",
      confirmColor: "error",
      onCancel: t11,
      onConfirm: t12
    });
    $[48] = t10;
    $[49] = t12;
    $[50] = t9;
    $[51] = t13;
  } else {
    t13 = $[51];
  }
  let t14;
  let t15;
  if ($[52] === Symbol.for("react.memo_cache_sentinel")) {
    t14 = () => setConfirmDiscardOpen(false);
    t15 = () => {
      setConfirmDiscardOpen(false);
      setEditingId(null);
    };
    $[52] = t14;
    $[53] = t15;
  } else {
    t14 = $[52];
    t15 = $[53];
  }
  let t16;
  if ($[54] !== confirmDiscardOpen) {
    t16 = /*#__PURE__*/_jsx(ConfirmDialog, {
      open: confirmDiscardOpen,
      title: "Discard your changes?",
      description: "Your edits to this view haven't been saved.",
      confirmLabel: "Discard",
      cancelLabel: "Keep editing",
      confirmColor: "error",
      onCancel: t14,
      onConfirm: t15
    });
    $[54] = confirmDiscardOpen;
    $[55] = t16;
  } else {
    t16 = $[55];
  }
  let t17;
  if ($[56] !== t13 || $[57] !== t16 || $[58] !== t8) {
    t17 = /*#__PURE__*/_jsxs(_Fragment, {
      children: [t8, t13, t16]
    });
    $[56] = t13;
    $[57] = t16;
    $[58] = t8;
    $[59] = t17;
  } else {
    t17 = $[59];
  }
  return t17;
}
function _temp9(e_1) {
  return e_1.stopPropagation();
}
function _temp8(p_1) {
  return p_1.id;
}