import { c as _c } from "react/compiler-runtime";
import { startTransition, useEffect, useLayoutEffect, useMemo, useOptimistic, useState } from 'react';
import { Badge, Box, Button, Card, IconButton, ListItemIcon, ListItemText, Menu, MenuItem, Stack, Submenu, ToggleButton, ToggleButtonGroup, Typography, useTheme } from '@kyrobit/kyroui';
import { countFilterValues, filterValuesEqual, useGroupPanel } from '@kyrobit/datatable';
import { DataTableRoot } from './context.js';
import { DataTableSearchField } from './SearchField.js';
import { DataTableBody } from './Body.js';
import { DataTablePagination } from './Pagination.js';
import { ManageViewsDialog } from './FilterMenu.js';
import { DataTableFilterButton } from './FilterButton.js';
import { DataTableGroupMenu, DataTableGroupPopover } from './GroupMenu.js';
import { DataTableSettingsDialog } from './SettingsDialog.js';
import { ConfirmDialog } from './ConfirmDialog.js';
import { ActionsIcon, CloseIcon, ExpandMoreIcon, ExportIcon, GroupIcon, ImportIcon, MoreIcon, SettingIcon } from './icons.js';
import { jsx as _jsx, jsxs as _jsxs, Fragment as _Fragment } from "react/jsx-runtime";
/**
 * The full list-page assembly: views pills + manage, create, search with the
 * filter popover, group-by, export/import, contextual bulk actions, the table
 * card, and top-right pagination. Every section is opt-in through props; for
 * a custom layout compose the exported pieces yourself.
 */
export function DataTable(t0) {
  const $ = _c(164);
  const {
    api,
    presets,
    filterColumns,
    searchPlaceholder,
    searchWidth,
    toolbarEnd,
    onExport,
    exportFormats: t1,
    filterRenderers,
    onImport,
    exportTooltip,
    importTooltip,
    actions,
    selectable,
    settings: t2,
    onRowClick,
    onRowIntent,
    rowClass,
    emptyMessage,
    noResultsMessage,
    errorMessage,
    stickyHeader,
    rowsPerPageOptions,
    groupsPerPageOptions,
    infiniteScroll,
    restoreScroll,
    renderListItem,
    listVariant,
    variant
  } = t0;
  let t3;
  if ($[0] !== t1) {
    t3 = t1 === undefined ? [{
      id: "csv",
      label: "CSV"
    }] : t1;
    $[0] = t1;
    $[1] = t3;
  } else {
    t3 = $[1];
  }
  const exportFormats = t3;
  const settings = t2 === undefined ? true : t2;
  const [selectedPresetId, setSelectedPresetId] = useState(null);
  const [manageOpen, setManageOpen] = useState(false);
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [moreAnchor, setMoreAnchor] = useState(null);
  const [actionsAnchor, setActionsAnchor] = useState(null);
  const [pendingAction, setPendingAction] = useState(null);
  const [toolbar, setToolbar] = useState(null);
  const [compact, setCompact] = useState(false);
  const groupPanel = useGroupPanel(api);
  const selectMode = useState(false);
  const [selectModeOn, setSelectModeOn] = selectMode;
  let t4;
  if ($[2] === Symbol.for("react.memo_cache_sentinel")) {
    t4 = {
      key: "",
      ids: []
    };
    $[2] = t4;
  } else {
    t4 = $[2];
  }
  const drill = useState(t4);
  const compactBelow = useTheme().breakpoints.values.sm;
  let t5;
  let t6;
  if ($[3] !== compactBelow || $[4] !== toolbar) {
    t5 = () => {
      if (!toolbar) {
        return;
      }
      setCompact(toolbar.clientWidth < compactBelow);
      const observer = new ResizeObserver(t7 => {
        const [entry] = t7;
        return setCompact(entry.contentRect.width < compactBelow);
      });
      observer.observe(toolbar);
      return () => observer.disconnect();
    };
    t6 = [toolbar, compactBelow];
    $[3] = compactBelow;
    $[4] = toolbar;
    $[5] = t5;
    $[6] = t6;
  } else {
    t5 = $[5];
    t6 = $[6];
  }
  useLayoutEffect(t5, t6);
  const {
    page
  } = api.pagination;
  const {
    setPage
  } = api;
  let t7;
  let t8;
  if ($[7] !== infiniteScroll || $[8] !== page || $[9] !== setPage) {
    t7 = () => {
      if (infiniteScroll && page !== 1) {
        setPage(1);
      }
    };
    t8 = [infiniteScroll, page, setPage];
    $[7] = infiniteScroll;
    $[8] = page;
    $[9] = setPage;
    $[10] = t7;
    $[11] = t8;
  } else {
    t7 = $[10];
    t8 = $[11];
  }
  useEffect(t7, t8);
  let t9;
  if ($[12] !== api.filters) {
    t9 = api.filters ?? {};
    $[12] = api.filters;
    $[13] = t9;
  } else {
    t9 = $[13];
  }
  const filters = t9;
  const withSelection = Boolean(selectable || actions && actions.length > 0);
  let t10;
  bb0: {
    if (selectedPresetId && presets) {
      let selected;
      let t11;
      if ($[14] !== filters || $[15] !== presets.all || $[16] !== selectedPresetId) {
        let t12;
        if ($[19] !== selectedPresetId) {
          t12 = p => p.id === selectedPresetId;
          $[19] = selectedPresetId;
          $[20] = t12;
        } else {
          t12 = $[20];
        }
        selected = presets.all.find(t12);
        t11 = selected && filterValuesEqual(selected.filters, filters);
        $[14] = filters;
        $[15] = presets.all;
        $[16] = selectedPresetId;
        $[17] = selected;
        $[18] = t11;
      } else {
        selected = $[17];
        t11 = $[18];
      }
      if (t11) {
        t10 = selected.id;
        break bb0;
      }
    }
    if (countFilterValues(filters) === 0) {
      t10 = "all";
      break bb0;
    }
    let t11;
    if ($[21] !== filters || $[22] !== presets?.all) {
      t11 = presets?.all.find(p_0 => filterValuesEqual(p_0.filters, filters))?.id ?? null;
      $[21] = filters;
      $[22] = presets?.all;
      $[23] = t11;
    } else {
      t11 = $[23];
    }
    t10 = t11;
  }
  const activePresetId = t10;
  const [shownPresetId, showPreset] = useOptimistic(activePresetId);
  let t11;
  if ($[24] !== api) {
    t11 = (next, presetId) => {
      setSelectedPresetId(presetId ?? null);
      api.setFilters(next);
    };
    $[24] = api;
    $[25] = t11;
  } else {
    t11 = $[25];
  }
  const applyFilters = t11;
  let t12;
  if ($[26] !== applyFilters || $[27] !== showPreset) {
    t12 = (presetId_0, next_0) => startTransition(() => {
      showPreset(presetId_0);
      applyFilters(next_0, presetId_0 === "all" ? undefined : presetId_0);
    });
    $[26] = applyFilters;
    $[27] = showPreset;
    $[28] = t12;
  } else {
    t12 = $[28];
  }
  const pickPreset = t12;
  let t13;
  if ($[29] !== api) {
    t13 = async action => {
      await action.handle({
        selection: api.selection,
        count: api.selectedCount,
        search: api.search,
        filters: api.filters
      });
      api.clearSelection();
      setSelectModeOn(false);
      if (api.groupBy.length > 0) {
        api.setGroupBy(api.groupBy);
      }
      api.refetch();
    };
    $[29] = api;
    $[30] = t13;
  } else {
    t13 = $[30];
  }
  const executeAction = t13;
  let t14;
  if ($[31] === Symbol.for("react.memo_cache_sentinel")) {
    t14 = () => {
      setMoreAnchor(null);
      setActionsAnchor(null);
    };
    $[31] = t14;
  } else {
    t14 = $[31];
  }
  const closeMenus = t14;
  let t15;
  if ($[32] !== executeAction) {
    t15 = action_0 => {
      closeMenus();
      if (action_0.confirmationMessage) {
        setPendingAction(action_0);
        return;
      }
      executeAction(action_0);
    };
    $[32] = executeAction;
    $[33] = t15;
  } else {
    t15 = $[33];
  }
  const runAction = t15;
  let t16;
  if ($[34] !== api.filters || $[35] !== api.groupBy || $[36] !== api.search || $[37] !== api.selection || $[38] !== api.sort || $[39] !== onExport) {
    t16 = format => {
      closeMenus();
      onExport?.({
        format,
        search: api.search,
        sort: api.sort,
        filters: api.filters,
        groupBy: api.groupBy,
        selection: api.selection
      });
    };
    $[34] = api.filters;
    $[35] = api.groupBy;
    $[36] = api.search;
    $[37] = api.selection;
    $[38] = api.sort;
    $[39] = onExport;
    $[40] = t16;
  } else {
    t16 = $[40];
  }
  const runExport = t16;
  const groupable = Boolean(api.groupByColumns && api.groupByColumns.length > 0);
  const hasActions = Boolean(actions && actions.length > 0);
  const selecting = compact && selectModeOn;
  const listed = renderListItem !== undefined && (variant === "list" || compact);
  let t17;
  if ($[41] !== api.groupBy || $[42] !== drill || $[43] !== listed) {
    t17 = listed && drill[0].key === api.groupBy.join("|") && drill[0].ids.length > 0;
    $[41] = api.groupBy;
    $[42] = drill;
    $[43] = listed;
    $[44] = t17;
  } else {
    t17 = $[44];
  }
  const drilledIn = t17;
  let t18;
  if ($[45] !== pickPreset || $[46] !== presets || $[47] !== shownPresetId) {
    t18 = presets && presets.all.length > 0 && /*#__PURE__*/_jsxs(ToggleButtonGroup, {
      exclusive: true,
      value: shownPresetId,
      onChange: (_, nextId) => {
        if (!nextId) {
          return;
        }
        if (nextId === "all") {
          pickPreset("all", {});
          return;
        }
        const p_1 = presets.all.find(preset => preset.id === nextId);
        if (p_1) {
          pickPreset(p_1.id, p_1.filters);
        }
      },
      children: [/*#__PURE__*/_jsx(ToggleButton, {
        value: "all",
        "data-label": "All",
        children: "All"
      }), presets.all.map(_temp)]
    });
    $[45] = pickPreset;
    $[46] = presets;
    $[47] = shownPresetId;
    $[48] = t18;
  } else {
    t18 = $[48];
  }
  const views = t18;
  const t19 = compact ? "100%" : searchWidth;
  let t20;
  if ($[49] !== applyFilters || $[50] !== filterColumns || $[51] !== filterRenderers || $[52] !== presets) {
    t20 = filterColumns && /*#__PURE__*/_jsx(DataTableFilterButton, {
      filterColumns: filterColumns,
      presets: presets,
      filterRenderers: filterRenderers,
      onApply: applyFilters
    });
    $[49] = applyFilters;
    $[50] = filterColumns;
    $[51] = filterRenderers;
    $[52] = presets;
    $[53] = t20;
  } else {
    t20 = $[53];
  }
  let t21;
  if ($[54] !== searchPlaceholder || $[55] !== t19 || $[56] !== t20) {
    t21 = /*#__PURE__*/_jsx(DataTableSearchField, {
      placeholder: searchPlaceholder,
      width: t19,
      alwaysOpen: true,
      endAdornment: t20
    });
    $[54] = searchPlaceholder;
    $[55] = t19;
    $[56] = t20;
    $[57] = t21;
  } else {
    t21 = $[57];
  }
  const search = t21;
  let t22;
  if ($[58] !== actions || $[59] !== runAction) {
    t22 = actions?.map(action_1 => /*#__PURE__*/_jsx(MenuItem, {
      onClick: () => runAction(action_1),
      children: action_1.label
    }, action_1.label));
    $[58] = actions;
    $[59] = runAction;
    $[60] = t22;
  } else {
    t22 = $[60];
  }
  const actionItems = t22;
  let t23;
  if ($[61] !== importTooltip || $[62] !== onImport) {
    t23 = onImport && /*#__PURE__*/_jsxs(MenuItem, {
      onClick: () => {
        closeMenus();
        onImport();
      },
      children: [/*#__PURE__*/_jsx(ListItemIcon, {
        children: /*#__PURE__*/_jsx(ImportIcon, {})
      }), /*#__PURE__*/_jsx(ListItemText, {
        primary: "Import",
        secondary: importTooltip
      })]
    }, "import");
    $[61] = importTooltip;
    $[62] = onImport;
    $[63] = t23;
  } else {
    t23 = $[63];
  }
  let t24;
  if ($[64] !== exportFormats || $[65] !== onExport || $[66] !== runExport) {
    t24 = onExport && exportFormats.length > 1 && /*#__PURE__*/_jsx(Submenu, {
      label: "Export",
      icon: /*#__PURE__*/_jsx(ExportIcon, {}),
      children: exportFormats.map(format_0 => /*#__PURE__*/_jsx(MenuItem, {
        onClick: () => runExport(format_0.id),
        children: format_0.label
      }, format_0.id))
    }, "export");
    $[64] = exportFormats;
    $[65] = onExport;
    $[66] = runExport;
    $[67] = t24;
  } else {
    t24 = $[67];
  }
  let t25;
  if ($[68] !== exportFormats || $[69] !== exportTooltip || $[70] !== onExport || $[71] !== runExport) {
    t25 = onExport && exportFormats.length === 1 && /*#__PURE__*/_jsxs(MenuItem, {
      onClick: () => runExport(exportFormats[0].id),
      children: [/*#__PURE__*/_jsx(ListItemIcon, {
        children: /*#__PURE__*/_jsx(ExportIcon, {})
      }), /*#__PURE__*/_jsx(ListItemText, {
        primary: "Export",
        secondary: exportTooltip
      })]
    }, "export");
    $[68] = exportFormats;
    $[69] = exportTooltip;
    $[70] = onExport;
    $[71] = runExport;
    $[72] = t25;
  } else {
    t25 = $[72];
  }
  let t26;
  if ($[73] !== listed || $[74] !== settings) {
    t26 = settings && !listed && /*#__PURE__*/_jsxs(MenuItem, {
      onClick: () => {
        closeMenus();
        setSettingsOpen(true);
      },
      children: [/*#__PURE__*/_jsx(ListItemIcon, {
        children: /*#__PURE__*/_jsx(SettingIcon, {})
      }), /*#__PURE__*/_jsx(ListItemText, {
        primary: "Settings"
      })]
    }, "settings");
    $[73] = listed;
    $[74] = settings;
    $[75] = t26;
  } else {
    t26 = $[75];
  }
  let t27;
  if ($[76] !== filterColumns || $[77] !== listed || $[78] !== presets || $[79] !== settings) {
    t27 = settings && listed && presets && filterColumns && /*#__PURE__*/_jsxs(MenuItem, {
      onClick: () => {
        closeMenus();
        setManageOpen(true);
      },
      children: [/*#__PURE__*/_jsx(ListItemIcon, {
        children: /*#__PURE__*/_jsx(SettingIcon, {})
      }), /*#__PURE__*/_jsx(ListItemText, {
        primary: "Manage views"
      })]
    }, "views");
    $[76] = filterColumns;
    $[77] = listed;
    $[78] = presets;
    $[79] = settings;
    $[80] = t27;
  } else {
    t27 = $[80];
  }
  let t28;
  if ($[81] !== t23 || $[82] !== t24 || $[83] !== t25 || $[84] !== t26 || $[85] !== t27) {
    t28 = [t23, t24, t25, t26, t27];
    $[81] = t23;
    $[82] = t24;
    $[83] = t25;
    $[84] = t26;
    $[85] = t27;
    $[86] = t28;
  } else {
    t28 = $[86];
  }
  const moreItems = t28;
  let t29;
  if ($[87] !== actionItems || $[88] !== actionsAnchor || $[89] !== api || $[90] !== compact || $[91] !== groupPanel || $[92] !== groupable || $[93] !== hasActions || $[94] !== moreAnchor || $[95] !== moreItems || $[96] !== presets || $[97] !== search || $[98] !== selecting || $[99] !== toolbarEnd || $[100] !== views) {
    t29 = compact ? /*#__PURE__*/_jsxs(_Fragment, {
      children: [/*#__PURE__*/_jsxs(Stack, {
        ref: setToolbar,
        direction: "row",
        spacing: 1,
        sx: {
          alignItems: "center"
        },
        children: [/*#__PURE__*/_jsx(Box, {
          sx: {
            flex: 1,
            minWidth: 0
          },
          children: search
        }), groupable && /*#__PURE__*/_jsx(Badge, {
          badgeContent: groupPanel.activeCount,
          color: "primary",
          children: /*#__PURE__*/_jsx(IconButton, {
            sx: {
              border: 1,
              borderColor: "grey.400"
            },
            "aria-label": "Group",
            "aria-haspopup": "dialog",
            "aria-expanded": groupPanel.isOpen,
            onClick: event => groupPanel.open(event.currentTarget),
            children: /*#__PURE__*/_jsx(GroupIcon, {})
          })
        }), !selecting && moreItems.some(Boolean) && /*#__PURE__*/_jsxs(_Fragment, {
          children: [/*#__PURE__*/_jsx(IconButton, {
            sx: {
              border: 1,
              borderColor: "grey.400"
            },
            "aria-label": "More",
            "aria-haspopup": "menu",
            "aria-expanded": Boolean(moreAnchor),
            onClick: event_0 => setMoreAnchor(event_0.currentTarget),
            children: /*#__PURE__*/_jsx(MoreIcon, {})
          }), /*#__PURE__*/_jsx(Menu, {
            open: Boolean(moreAnchor),
            anchorEl: moreAnchor,
            onClose: closeMenus,
            anchorOrigin: {
              vertical: "bottom",
              horizontal: "right"
            },
            transformOrigin: {
              vertical: "top",
              horizontal: "right"
            },
            children: moreItems
          })]
        })]
      }), selecting ? /*#__PURE__*/_jsxs(Stack, {
        direction: "row",
        spacing: 1,
        sx: {
          alignItems: "center",
          minHeight: 36
        },
        children: [/*#__PURE__*/_jsx(IconButton, {
          "aria-label": "Clear selection",
          onClick: () => {
            api.clearSelection();
            setSelectModeOn(false);
          },
          children: /*#__PURE__*/_jsx(CloseIcon, {})
        }), /*#__PURE__*/_jsxs(Typography, {
          sx: {
            flex: 1,
            fontWeight: 600,
            color: "text.primary",
            fontVariantNumeric: "tabular-nums"
          },
          children: [api.selectedCount, " selected"]
        }), /*#__PURE__*/_jsx(Button, {
          variant: "text",
          onClick: () => api.toggleSelectAll(),
          children: api.allSelected ? "Deselect all" : "Select all"
        }), hasActions && /*#__PURE__*/_jsxs(_Fragment, {
          children: [/*#__PURE__*/_jsx(IconButton, {
            sx: {
              border: 1,
              borderColor: "grey.400"
            },
            "aria-label": "Actions",
            "aria-haspopup": "menu",
            "aria-expanded": Boolean(actionsAnchor),
            onClick: event_1 => setActionsAnchor(event_1.currentTarget),
            children: /*#__PURE__*/_jsx(ActionsIcon, {})
          }), /*#__PURE__*/_jsx(Menu, {
            open: Boolean(actionsAnchor),
            anchorEl: actionsAnchor,
            onClose: closeMenus,
            anchorOrigin: {
              vertical: "bottom",
              horizontal: "right"
            },
            transformOrigin: {
              vertical: "top",
              horizontal: "right"
            },
            children: actionItems
          })]
        })]
      }) : views && /*#__PURE__*/_jsx(Box, {
        sx: {
          overflowX: "auto",
          scrollbarWidth: "none",
          "&::-webkit-scrollbar": {
            display: "none"
          }
        },
        children: /*#__PURE__*/_jsx(Box, {
          sx: {
            display: "inline-flex"
          },
          children: views
        })
      })]
    }) : /*#__PURE__*/_jsxs(_Fragment, {
      children: [(presets || toolbarEnd) && /*#__PURE__*/_jsxs(Stack, {
        sx: {
          flexDirection: {
            xs: "column",
            sm: "row"
          },
          alignItems: {
            xs: "stretch",
            sm: "center"
          },
          justifyContent: "space-between",
          gap: 1.5
        },
        children: [/*#__PURE__*/_jsx(Stack, {
          direction: "row",
          spacing: 1,
          sx: {
            alignItems: "center",
            minWidth: 0,
            flexWrap: "wrap"
          },
          children: views
        }), /*#__PURE__*/_jsx(Stack, {
          direction: "row",
          spacing: 1,
          sx: {
            alignItems: "center",
            flexShrink: 0
          },
          children: toolbarEnd
        })]
      }), /*#__PURE__*/_jsx(Stack, {
        ref: setToolbar,
        sx: {
          flexDirection: {
            xs: "column",
            sm: "row"
          },
          alignItems: {
            xs: "stretch",
            sm: "center"
          },
          justifyContent: "space-between",
          gap: 1,
          minHeight: 36
        },
        children: /*#__PURE__*/_jsxs(Stack, {
          direction: "row",
          spacing: 1,
          sx: {
            alignItems: "center",
            flexWrap: "wrap",
            minWidth: 0
          },
          children: [search, groupable && /*#__PURE__*/_jsx(DataTableGroupMenu, {}), hasActions && api.selectedCount > 0 && /*#__PURE__*/_jsxs(_Fragment, {
            children: [/*#__PURE__*/_jsx(Button, {
              variant: "outlined",
              startIcon: /*#__PURE__*/_jsx(ActionsIcon, {}),
              endIcon: /*#__PURE__*/_jsx(ExpandMoreIcon, {}),
              "aria-haspopup": "menu",
              "aria-expanded": Boolean(actionsAnchor),
              onClick: event_2 => setActionsAnchor(event_2.currentTarget),
              children: `Actions (${api.selectedCount})`
            }), /*#__PURE__*/_jsx(Menu, {
              open: Boolean(actionsAnchor),
              anchorEl: actionsAnchor,
              onClose: closeMenus,
              anchorOrigin: {
                vertical: "bottom",
                horizontal: "left"
              },
              transformOrigin: {
                vertical: "top",
                horizontal: "left"
              },
              children: actionItems
            })]
          }), moreItems.some(Boolean) && /*#__PURE__*/_jsxs(_Fragment, {
            children: [/*#__PURE__*/_jsx(IconButton, {
              sx: {
                border: 1,
                borderColor: "grey.400"
              },
              "aria-label": "More",
              "aria-haspopup": "menu",
              "aria-expanded": Boolean(moreAnchor),
              onClick: event_3 => setMoreAnchor(event_3.currentTarget),
              children: /*#__PURE__*/_jsx(MoreIcon, {})
            }), /*#__PURE__*/_jsx(Menu, {
              open: Boolean(moreAnchor),
              anchorEl: moreAnchor,
              onClose: closeMenus,
              anchorOrigin: {
                vertical: "bottom",
                horizontal: "left"
              },
              transformOrigin: {
                vertical: "top",
                horizontal: "left"
              },
              children: moreItems
            })]
          })]
        })
      })]
    });
    $[87] = actionItems;
    $[88] = actionsAnchor;
    $[89] = api;
    $[90] = compact;
    $[91] = groupPanel;
    $[92] = groupable;
    $[93] = hasActions;
    $[94] = moreAnchor;
    $[95] = moreItems;
    $[96] = presets;
    $[97] = search;
    $[98] = selecting;
    $[99] = toolbarEnd;
    $[100] = views;
    $[101] = t29;
  } else {
    t29 = $[101];
  }
  let t30;
  if ($[102] !== groupPanel || $[103] !== groupable) {
    t30 = groupable && /*#__PURE__*/_jsx(DataTableGroupPopover, {
      panel: groupPanel
    });
    $[102] = groupPanel;
    $[103] = groupable;
    $[104] = t30;
  } else {
    t30 = $[104];
  }
  let t31;
  if ($[105] !== api.selectedCount || $[106] !== executeAction || $[107] !== pendingAction) {
    t31 = pendingAction && /*#__PURE__*/_jsx(ConfirmDialog, {
      open: true,
      title: pendingAction.confirmationMessage(api.selectedCount),
      description: pendingAction.confirmationDescription?.(api.selectedCount),
      confirmLabel: pendingAction.label,
      confirmColor: pendingAction.confirmColor ?? "error",
      onCancel: () => setPendingAction(null),
      onConfirm: () => {
        const action_2 = pendingAction;
        setPendingAction(null);
        executeAction(action_2);
      }
    });
    $[105] = api.selectedCount;
    $[106] = executeAction;
    $[107] = pendingAction;
    $[108] = t31;
  } else {
    t31 = $[108];
  }
  let t32;
  if ($[109] !== filterColumns || $[110] !== manageOpen || $[111] !== presets) {
    t32 = presets && filterColumns && /*#__PURE__*/_jsx(ManageViewsDialog, {
      open: manageOpen,
      onClose: () => setManageOpen(false),
      presets: presets,
      filterColumns: filterColumns
    });
    $[109] = filterColumns;
    $[110] = manageOpen;
    $[111] = presets;
    $[112] = t32;
  } else {
    t32 = $[112];
  }
  let t33;
  if ($[113] !== filterColumns || $[114] !== presets || $[115] !== settings || $[116] !== settingsOpen) {
    t33 = settings && /*#__PURE__*/_jsx(DataTableSettingsDialog, {
      open: settingsOpen,
      onClose: () => setSettingsOpen(false),
      onManageViews: presets && filterColumns ? () => {
        setSettingsOpen(false);
        setManageOpen(true);
      } : undefined
    });
    $[113] = filterColumns;
    $[114] = presets;
    $[115] = settings;
    $[116] = settingsOpen;
    $[117] = t33;
  } else {
    t33 = $[117];
  }
  let t34;
  if ($[118] !== compact) {
    t34 = compact && {
      overflow: "clip",
      flex: "none"
    };
    $[118] = compact;
    $[119] = t34;
  } else {
    t34 = $[119];
  }
  let t35;
  if ($[120] !== compact || $[121] !== renderListItem) {
    t35 = compact && renderListItem && {
      overflow: "visible",
      border: "none",
      borderRadius: 0,
      bgcolor: "transparent",
      boxShadow: "none"
    };
    $[120] = compact;
    $[121] = renderListItem;
    $[122] = t35;
  } else {
    t35 = $[122];
  }
  let t36;
  if ($[123] !== t34 || $[124] !== t35) {
    t36 = {
      p: 0,
      overflow: "hidden",
      display: "flex",
      flexDirection: "column",
      flex: "1 1 auto",
      minHeight: 0,
      position: "relative",
      ...t34,
      ...t35
    };
    $[123] = t34;
    $[124] = t35;
    $[125] = t36;
  } else {
    t36 = $[125];
  }
  let t37;
  if ($[126] !== compact || $[127] !== emptyMessage || $[128] !== errorMessage || $[129] !== infiniteScroll || $[130] !== listVariant || $[131] !== noResultsMessage || $[132] !== onRowClick || $[133] !== onRowIntent || $[134] !== renderListItem || $[135] !== restoreScroll || $[136] !== rowClass || $[137] !== stickyHeader || $[138] !== variant || $[139] !== withSelection) {
    t37 = /*#__PURE__*/_jsx(DataTableBody, {
      selectable: withSelection,
      emptyMessage: emptyMessage,
      noResultsMessage: noResultsMessage,
      errorMessage: errorMessage,
      stickyHeader: stickyHeader,
      onRowClick: onRowClick,
      onRowIntent: onRowIntent,
      rowClass: rowClass,
      infiniteScroll: infiniteScroll,
      restoreScroll: restoreScroll,
      renderListItem: renderListItem,
      listVariant: listVariant,
      variant: variant,
      pageScroll: compact
    });
    $[126] = compact;
    $[127] = emptyMessage;
    $[128] = errorMessage;
    $[129] = infiniteScroll;
    $[130] = listVariant;
    $[131] = noResultsMessage;
    $[132] = onRowClick;
    $[133] = onRowIntent;
    $[134] = renderListItem;
    $[135] = restoreScroll;
    $[136] = rowClass;
    $[137] = stickyHeader;
    $[138] = variant;
    $[139] = withSelection;
    $[140] = t37;
  } else {
    t37 = $[140];
  }
  let t38;
  if ($[141] !== t36 || $[142] !== t37) {
    t38 = /*#__PURE__*/_jsx(Card, {
      sx: t36,
      children: t37
    });
    $[141] = t36;
    $[142] = t37;
    $[143] = t38;
  } else {
    t38 = $[143];
  }
  let t39;
  if ($[144] !== api.groupBy.length || $[145] !== api.groupsTotal || $[146] !== api.total || $[147] !== compact || $[148] !== drilledIn || $[149] !== groupsPerPageOptions || $[150] !== infiniteScroll || $[151] !== rowsPerPageOptions) {
    t39 = (!infiniteScroll || api.groupBy.length > 0) && !drilledIn && /*#__PURE__*/_jsxs(Box, {
      "data-table-footer": "",
      sx: {
        minHeight: 36,
        display: "flex",
        alignItems: "center",
        justifyContent: "flex-end"
      },
      children: [!infiniteScroll && /*#__PURE__*/_jsx(DataTablePagination, {
        rowsPerPageOptions: compact ? [] : rowsPerPageOptions,
        groupsPerPageOptions: compact ? [] : groupsPerPageOptions
      }), infiniteScroll && /*#__PURE__*/_jsxs(Typography, {
        sx: {
          fontSize: 13,
          fontWeight: 500,
          color: "text.secondary",
          fontVariantNumeric: "tabular-nums"
        },
        children: [api.groupsTotal, " groups \xB7 ", api.total, " records"]
      })]
    });
    $[144] = api.groupBy.length;
    $[145] = api.groupsTotal;
    $[146] = api.total;
    $[147] = compact;
    $[148] = drilledIn;
    $[149] = groupsPerPageOptions;
    $[150] = infiniteScroll;
    $[151] = rowsPerPageOptions;
    $[152] = t39;
  } else {
    t39 = $[152];
  }
  let t40;
  if ($[153] !== api || $[154] !== drill || $[155] !== selectMode || $[156] !== t29 || $[157] !== t30 || $[158] !== t31 || $[159] !== t32 || $[160] !== t33 || $[161] !== t38 || $[162] !== t39) {
    t40 = /*#__PURE__*/_jsxs(DataTableRoot, {
      api: api,
      selectMode: selectMode,
      drill: drill,
      children: [t29, t30, t31, t32, t33, t38, t39]
    });
    $[153] = api;
    $[154] = drill;
    $[155] = selectMode;
    $[156] = t29;
    $[157] = t30;
    $[158] = t31;
    $[159] = t32;
    $[160] = t33;
    $[161] = t38;
    $[162] = t39;
    $[163] = t40;
  } else {
    t40 = $[163];
  }
  return t40;
}
function _temp(p_2) {
  return /*#__PURE__*/_jsx(ToggleButton, {
    value: p_2.id,
    "data-label": p_2.name,
    children: p_2.name
  }, p_2.id);
}
DataTable.Root = DataTableRoot;
DataTable.SearchField = DataTableSearchField;
DataTable.Body = DataTableBody;
DataTable.Pagination = DataTablePagination;