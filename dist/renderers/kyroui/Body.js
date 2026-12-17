import { c as _c } from "react/compiler-runtime";
import { memo, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { measureElement, useVirtualizer, useWindowVirtualizer } from '@tanstack/react-virtual';
import { Box, Button, Card, Checkbox, IconButton, List, ListItem, ListItemButton, ListItemText, Skeleton, SvgIcon, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Typography, useTheme } from '@kyrobit/kyroui';
import { useDataTableContext, useDrillTrail, useSelectMode } from './context.js';
import { ChevronLeftIcon, ChevronRightIcon, ExpandMoreIcon } from './icons.js';
import { countFilterValues } from '@kyrobit/datatable';
import { jsx as _jsx, jsxs as _jsxs, Fragment as _Fragment } from "react/jsx-runtime";
/**
 * Stacked up/down triangles — the "double arrow" sort indicator modern apps
 * use. Both grey when the column is unsorted; the active direction darkens.
 */
function SortChevron(t0) {
  const $ = _c(7);
  const {
    points,
    active
  } = t0;
  let t1;
  if ($[0] !== active) {
    t1 = theme => ({
      display: "block",
      fill: "none",
      color: active ? "text.primary" : "text.disabled",
      transition: theme.transitions.create("color", {
        duration: theme.transitions.duration.shortest
      })
    });
    $[0] = active;
    $[1] = t1;
  } else {
    t1 = $[1];
  }
  let t2;
  if ($[2] !== points) {
    t2 = /*#__PURE__*/_jsx("path", {
      d: points,
      stroke: "currentColor",
      strokeWidth: 2.5,
      strokeLinecap: "round",
      strokeLinejoin: "round"
    });
    $[2] = points;
    $[3] = t2;
  } else {
    t2 = $[3];
  }
  let t3;
  if ($[4] !== t1 || $[5] !== t2) {
    t3 = /*#__PURE__*/_jsx(SvgIcon, {
      width: 11,
      height: 7,
      viewBox: "0 0 24 14",
      sx: t1,
      children: t2
    });
    $[4] = t1;
    $[5] = t2;
    $[6] = t3;
  } else {
    t3 = $[6];
  }
  return t3;
}
function SortArrows(t0) {
  const $ = _c(8);
  const {
    direction
  } = t0;
  let t1;
  if ($[0] === Symbol.for("react.memo_cache_sentinel")) {
    t1 = {
      display: "inline-flex",
      flexDirection: "column",
      ml: 0.5,
      flex: "none"
    };
    $[0] = t1;
  } else {
    t1 = $[0];
  }
  const t2 = direction === "asc";
  let t3;
  if ($[1] !== t2) {
    t3 = /*#__PURE__*/_jsx(SortChevron, {
      points: "M5 9.5 L12 3.5 L19 9.5",
      active: t2
    });
    $[1] = t2;
    $[2] = t3;
  } else {
    t3 = $[2];
  }
  const t4 = direction === "desc";
  let t5;
  if ($[3] !== t4) {
    t5 = /*#__PURE__*/_jsx(SortChevron, {
      points: "M5 4.5 L12 10.5 L19 4.5",
      active: t4
    });
    $[3] = t4;
    $[4] = t5;
  } else {
    t5 = $[4];
  }
  let t6;
  if ($[5] !== t3 || $[6] !== t5) {
    t6 = /*#__PURE__*/_jsxs(Box, {
      component: "span",
      className: "KyroTable-sortArrows",
      sx: t1,
      children: [t3, t5]
    });
    $[5] = t3;
    $[6] = t5;
    $[7] = t6;
  } else {
    t6 = $[7];
  }
  return t6;
}

/**
 * Compact inline pager shown at the right edge of an expanded group's header
 * row — each group paginates independently (`api.setGroupPage`).
 */
function GroupPager(t0) {
  const $ = _c(29);
  const {
    groupId,
    api
  } = t0;
  let t1;
  if ($[0] !== api || $[1] !== groupId) {
    t1 = api.groupPagination(groupId);
    $[0] = api;
    $[1] = groupId;
    $[2] = t1;
  } else {
    t1 = $[2];
  }
  const pagination = t1;
  const total = api.groupTotal(groupId);
  if (total <= 0) {
    return null;
  }
  const from = (pagination.page - 1) * pagination.pageSize + 1;
  const to = Math.min(pagination.page * pagination.pageSize, total);
  let t2;
  if ($[3] === Symbol.for("react.memo_cache_sentinel")) {
    t2 = {
      display: "flex",
      alignItems: "center",
      gap: 0.5,
      flex: "none"
    };
    $[3] = t2;
  } else {
    t2 = $[3];
  }
  let t3;
  if ($[4] === Symbol.for("react.memo_cache_sentinel")) {
    t3 = {
      fontSize: 12,
      color: "text.secondary",
      fontVariantNumeric: "tabular-nums",
      mr: 0.5
    };
    $[4] = t3;
  } else {
    t3 = $[4];
  }
  let t4;
  if ($[5] !== from || $[6] !== to || $[7] !== total) {
    t4 = /*#__PURE__*/_jsxs(Typography, {
      component: "span",
      sx: t3,
      children: [from, "\u2013", to, " of ", total]
    });
    $[5] = from;
    $[6] = to;
    $[7] = total;
    $[8] = t4;
  } else {
    t4 = $[8];
  }
  const t5 = pagination.page <= 1;
  let t6;
  if ($[9] !== api || $[10] !== groupId || $[11] !== pagination.page) {
    t6 = () => api.setGroupPage(groupId, pagination.page - 1);
    $[9] = api;
    $[10] = groupId;
    $[11] = pagination.page;
    $[12] = t6;
  } else {
    t6 = $[12];
  }
  let t7;
  if ($[13] === Symbol.for("react.memo_cache_sentinel")) {
    t7 = /*#__PURE__*/_jsx(ChevronLeftIcon, {
      fontSize: "small"
    });
    $[13] = t7;
  } else {
    t7 = $[13];
  }
  let t8;
  if ($[14] !== t5 || $[15] !== t6) {
    t8 = /*#__PURE__*/_jsx(IconButton, {
      size: "small",
      disabled: t5,
      onClick: t6,
      "aria-label": "Previous page",
      children: t7
    });
    $[14] = t5;
    $[15] = t6;
    $[16] = t8;
  } else {
    t8 = $[16];
  }
  const t9 = to >= total;
  let t10;
  if ($[17] !== api || $[18] !== groupId || $[19] !== pagination.page) {
    t10 = () => api.setGroupPage(groupId, pagination.page + 1);
    $[17] = api;
    $[18] = groupId;
    $[19] = pagination.page;
    $[20] = t10;
  } else {
    t10 = $[20];
  }
  let t11;
  if ($[21] === Symbol.for("react.memo_cache_sentinel")) {
    t11 = /*#__PURE__*/_jsx(ChevronRightIcon, {
      fontSize: "small"
    });
    $[21] = t11;
  } else {
    t11 = $[21];
  }
  let t12;
  if ($[22] !== t10 || $[23] !== t9) {
    t12 = /*#__PURE__*/_jsx(IconButton, {
      size: "small",
      disabled: t9,
      onClick: t10,
      "aria-label": "Next page",
      children: t11
    });
    $[22] = t10;
    $[23] = t9;
    $[24] = t12;
  } else {
    t12 = $[24];
  }
  let t13;
  if ($[25] !== t12 || $[26] !== t4 || $[27] !== t8) {
    t13 = /*#__PURE__*/_jsxs(Box, {
      className: "KyroTable-groupPager",
      onClick: _temp,
      sx: t2,
      children: [t4, t8, t12]
    });
    $[25] = t12;
    $[26] = t4;
    $[27] = t8;
    $[28] = t13;
  } else {
    t13 = $[28];
  }
  return t13;
}
function _temp(e) {
  return e.stopPropagation();
}
const SKELETON_ROWS = 10;
const ESTIMATED_ROW_HEIGHT = 41;
const OVERSCAN = 10;
const PREFETCH_SCREENS = 3;
const ROW_INTENT_DELAY = 80;
const HOLD_DELAY = 500;
const HOLD_SLOP = 10;
const views = new Map();
const scrollParentOf = node => {
  for (let el = node.parentElement; el && el !== document.body && el !== document.documentElement; el = el.parentElement) {
    if (/auto|scroll|overlay/.test(getComputedStyle(el).overflowY)) return el;
  }
  return window;
};
const offsetOf = scroller => scroller instanceof Window ? scroller.scrollY : scroller.scrollTop;
const rectOf = scroller => scroller instanceof Window ? {
  width: scroller.innerWidth,
  height: scroller.innerHeight
} : {
  width: scroller.clientWidth,
  height: scroller.clientHeight
};
const marginOf = (node, scroller) => node.getBoundingClientRect().top + offsetOf(scroller) - (scroller instanceof Window ? 0 : scroller.getBoundingClientRect().top + scroller.clientTop);
/** The table itself: sortable headers, rows, and — for grouped items — an expandable header row. Reads `api.visibleItems`, so grouped and flat modes share one render path instead of two. */
export function DataTableBody(t0) {
  const $ = _c(123);
  const {
    onRowClick,
    onRowIntent,
    emptyMessage: t1,
    noResultsMessage: t2,
    errorMessage,
    selectable: t3,
    stickyHeader: t4,
    rowClass,
    infiniteScroll: t5,
    pageScroll: t6,
    restoreScroll: t7,
    stickyTop,
    renderListItem,
    listVariant: t8,
    variant: t9
  } = t0;
  const emptyMessage = t1 === undefined ? "No records found." : t1;
  const noResultsMessage = t2 === undefined ? "No records match your search." : t2;
  const selectable = t3 === undefined ? false : t3;
  const stickyHeader = t4 === undefined ? true : t4;
  const infiniteScroll = t5 === undefined ? false : t5;
  const pageScroll = t6 === undefined ? false : t6;
  const restoreScroll = t7 === undefined ? true : t7;
  const listVariant = t8 === undefined ? "plain" : t8;
  const variant = t9 === undefined ? "auto" : t9;
  const api = useDataTableContext();
  const fetching = api.loading || api.groupsLoading;
  let t10;
  if ($[0] !== api.visibleColumns) {
    t10 = api.visibleColumns.some(_temp2);
    $[0] = api.visibleColumns;
    $[1] = t10;
  } else {
    t10 = $[1];
  }
  const hasExplicitWidths = t10;
  const containerRef = useRef(null);
  const [scroller, setScroller] = useState(null);
  const [rowHeight, setRowHeight] = useState(0);
  let t11;
  if ($[2] !== api.visibleColumns) {
    t11 = api.visibleColumns.map(_temp3).join("|");
    $[2] = api.visibleColumns;
    $[3] = t11;
  } else {
    t11 = $[3];
  }
  const columnsKey = t11;
  const [locked, setLocked] = useState(null);
  const lockedWidths = locked?.key === columnsKey ? locked.widths : null;
  const snapshot = useRef(_temp4);
  const placed = useRef(null);
  const narrowBelow = useTheme().breakpoints.values.sm;
  const [narrow, setNarrow] = useState(false);
  const watchWidth = variant === "auto";
  const list = renderListItem !== undefined && (variant === "list" || narrow);
  const sideways = narrow && !list;
  const cards = list && listVariant === "cards";
  const drilling = list && api.groupBy.length > 0;
  const groupsKey = api.groupBy.join("|");
  const [trailState, setTrailState] = useDrillTrail();
  const stored = drilling && trailState.key === groupsKey ? trailState.ids : [];
  let t12;
  if ($[4] !== api.visibleItems) {
    t12 = new Set(api.visibleItems.flatMap(_temp5));
    $[4] = api.visibleItems;
    $[5] = t12;
  } else {
    t12 = $[5];
  }
  const shownGroups = t12;
  let t13;
  if ($[6] !== shownGroups) {
    t13 = id => !shownGroups.has(id);
    $[6] = shownGroups;
    $[7] = t13;
  } else {
    t13 = $[7];
  }
  const reachable = stored.findIndex(t13);
  const trail = reachable === -1 ? stored : stored.slice(0, reachable);
  const setTrail = ids => setTrailState({
    key: groupsKey,
    ids
  });
  const drilled = trail.at(-1);
  const viewKey = api.cacheKey === undefined || !restoreScroll ? null : `${api.listKey}${drilled ?? ""}`;
  let t14;
  if ($[8] !== viewKey) {
    t14 = viewKey === null ? undefined : views.get(viewKey);
    $[8] = viewKey;
    $[9] = t14;
  } else {
    t14 = $[9];
  }
  const view = t14;
  let t15;
  if ($[10] !== api) {
    t15 = id_0 => !api.isGroupExpanded(id_0);
    $[10] = api;
    $[11] = t15;
  } else {
    t15 = $[11];
  }
  const closedOnTrail = trail.find(t15);
  useEffect(() => {
    if (closedOnTrail !== undefined) {
      api.toggleGroup(closedOnTrail);
    }
  }, [closedOnTrail]);
  const drilledGroup = api.visibleItems.find(item_0 => item_0.type === "group" && item_0.id === drilled);
  const items = !drilling ? api.visibleItems : api.visibleItems.filter(item_1 => drilled === undefined ? item_1.type === "group" && item_1.depth === 0 : item_1.type === "group" ? item_1.depth === trail.length && item_1.id.startsWith(drilled.slice(0, -1)) : item_1.type === "group-row" && item_1.groupId === drilled);
  const empty = items.length === 0 && !fetching && drilled === undefined;
  const skeletonShape = cards ? "cards" : list ? "list" : "table";
  const more = drilled === undefined ? {
    has: api.hasMore,
    load: api.loadMore,
    loading: api.loadingMore
  } : {
    has: api.groupHasMore(drilled),
    load: () => api.loadMoreInGroup(drilled),
    loading: api.groupLoading(drilled)
  };
  const navigating = drilling && items.length > 0 && items.every(_temp6);
  const drillInto = id_1 => {
    if (!api.isGroupExpanded(id_1)) {
      api.toggleGroup(id_1);
    }
    setTrail([...trail, id_1]);
  };
  const holding = list && selectable;
  const [selectMode, setSelectMode] = useSelectMode();
  const selecting = holding && selectMode;
  const checkboxes = selectable && !list;
  const colSpan = api.visibleColumns.length + (checkboxes ? 1 : 0);
  const [events] = useState(rowEvents);
  let t16;
  if ($[12] !== api || $[13] !== events || $[14] !== onRowClick || $[15] !== onRowIntent || $[16] !== selecting || $[17] !== setSelectMode) {
    t16 = () => {
      events.sync({
        api,
        selecting,
        setSelectMode,
        onRowClick,
        onRowIntent
      });
    };
    $[12] = api;
    $[13] = events;
    $[14] = onRowClick;
    $[15] = onRowIntent;
    $[16] = selecting;
    $[17] = setSelectMode;
    $[18] = t16;
  } else {
    t16 = $[18];
  }
  useLayoutEffect(t16);
  let t17;
  if ($[19] !== events.dispose) {
    t17 = () => events.dispose;
    $[19] = events.dispose;
    $[20] = t17;
  } else {
    t17 = $[20];
  }
  let t18;
  if ($[21] !== events) {
    t18 = [events];
    $[21] = events;
    $[22] = t18;
  } else {
    t18 = $[22];
  }
  useEffect(t17, t18);
  const t19 = Boolean(onRowClick) || selecting;
  const t20 = Boolean(onRowIntent);
  let t21;
  if ($[23] !== api.visibleColumns || $[24] !== cards || $[25] !== checkboxes || $[26] !== colSpan || $[27] !== events || $[28] !== holding || $[29] !== list || $[30] !== renderListItem || $[31] !== rowClass || $[32] !== selectable || $[33] !== t19 || $[34] !== t20) {
    t21 = {
      list,
      cards,
      checkboxes,
      selectable,
      colSpan,
      holding,
      clickable: t19,
      intent: t20,
      columns: api.visibleColumns,
      rowClass,
      renderListItem,
      events
    };
    $[23] = api.visibleColumns;
    $[24] = cards;
    $[25] = checkboxes;
    $[26] = colSpan;
    $[27] = events;
    $[28] = holding;
    $[29] = list;
    $[30] = renderListItem;
    $[31] = rowClass;
    $[32] = selectable;
    $[33] = t19;
    $[34] = t20;
    $[35] = t21;
  } else {
    t21 = $[35];
  }
  const look = t21;
  let t22;
  if ($[36] !== narrowBelow || $[37] !== watchWidth) {
    t22 = () => {
      const container = containerRef.current;
      if (!container || !watchWidth) {
        return;
      }
      setNarrow(container.clientWidth < narrowBelow);
      const observer = new ResizeObserver(t23 => {
        const [entry] = t23;
        return setNarrow(entry.contentRect.width < narrowBelow);
      });
      observer.observe(container);
      return () => observer.disconnect();
    };
    $[36] = narrowBelow;
    $[37] = watchWidth;
    $[38] = t22;
  } else {
    t22 = $[38];
  }
  let t23;
  if ($[39] !== empty || $[40] !== narrowBelow || $[41] !== watchWidth) {
    t23 = [empty, watchWidth, narrowBelow];
    $[39] = empty;
    $[40] = narrowBelow;
    $[41] = watchWidth;
    $[42] = t23;
  } else {
    t23 = $[42];
  }
  useLayoutEffect(t22, t23);
  let t24;
  if ($[43] !== pageScroll || $[44] !== scroller) {
    t24 = () => {
      const container_0 = containerRef.current;
      if (!container_0) {
        return;
      }
      const next = pageScroll ? scrollParentOf(container_0) : container_0;
      if (next !== scroller) {
        setScroller(next);
      }
    };
    $[43] = pageScroll;
    $[44] = scroller;
    $[45] = t24;
  } else {
    t24 = $[45];
  }
  useLayoutEffect(t24);
  useLayoutEffect(() => {
    const container_1 = containerRef.current;
    if (!container_1) {
      return;
    }
    const target = pageScroll ? scrollParentOf(container_1) : container_1;
    const place = `${api.listKey}\n${groupsKey}\n${drilled ?? ""}`;
    if (placed.current !== place) {
      placed.current = place;
      const edge = target instanceof Window ? 0 : target.getBoundingClientRect().top;
      const pin = container_1.querySelector("thead th")?.getBoundingClientRect().top ?? edge;
      const passed = container_1.getBoundingClientRect().top < Math.max(edge, pin) - 1;
      if (view) {
        target.scrollTo({
          top: view.top,
          behavior: "instant"
        });
      } else {
        if (!pageScroll) {
          container_1.scrollTop = 0;
        } else {
          if (passed) {
            container_1.scrollIntoView({
              block: "start",
              behavior: "instant"
            });
          }
        }
      }
    }
    return () => {
      if (viewKey === null) {
        return;
      }
      const saved = snapshot.current();
      views.set(viewKey, {
        ...saved,
        top: saved.top ?? offsetOf(target),
        rect: rectOf(target)
      });
    };
  }, [api.listKey, groupsKey, drilled]);
  let t25;
  if ($[46] !== checkboxes || $[47] !== columnsKey || $[48] !== hasExplicitWidths || $[49] !== list || $[50] !== lockedWidths || $[51] !== sideways) {
    t25 = () => {
      const container_2 = containerRef.current;
      if (!container_2) {
        return;
      }
      if (list || sideways || hasExplicitWidths || lockedWidths || !container_2.querySelector("tbody tr[data-row]")) {
        return;
      }
      const table = container_2.querySelector("table").getBoundingClientRect().width;
      const cells = Array.from(container_2.querySelectorAll("thead th")).slice(checkboxes ? 1 : 0);
      setLocked({
        key: columnsKey,
        widths: cells.map(cell => `${cell.getBoundingClientRect().width / table * 100}%`)
      });
    };
    $[46] = checkboxes;
    $[47] = columnsKey;
    $[48] = hasExplicitWidths;
    $[49] = list;
    $[50] = lockedWidths;
    $[51] = sideways;
    $[52] = t25;
  } else {
    t25 = $[52];
  }
  useLayoutEffect(t25);
  const fixedWidths = hasExplicitWidths || lockedWidths !== null;
  const estimate = rowHeight || ESTIMATED_ROW_HEIGHT;
  if (empty) {
    let t26;
    if ($[53] !== api.filters || $[54] !== api.search) {
      t26 = Boolean(api.search) || countFilterValues(api.filters ?? {}) > 0;
      $[53] = api.filters;
      $[54] = api.search;
      $[55] = t26;
    } else {
      t26 = $[55];
    }
    const filtered = t26;
    let t27;
    if ($[56] !== api || $[57] !== emptyMessage || $[58] !== errorMessage || $[59] !== filtered || $[60] !== noResultsMessage) {
      t27 = api.error ? errorMessage ?? /*#__PURE__*/_jsxs(Box, {
        sx: {
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 1.5,
          py: 3
        },
        children: [/*#__PURE__*/_jsx(Typography, {
          sx: {
            color: "text.secondary"
          },
          children: "These records could not be loaded."
        }), /*#__PURE__*/_jsx(Button, {
          variant: "outlined",
          onClick: () => api.refetch(),
          children: "Try again"
        })]
      }) : filtered ? noResultsMessage : emptyMessage;
      $[56] = api;
      $[57] = emptyMessage;
      $[58] = errorMessage;
      $[59] = filtered;
      $[60] = noResultsMessage;
      $[61] = t27;
    } else {
      t27 = $[61];
    }
    const message = t27;
    let t28;
    if ($[62] === Symbol.for("react.memo_cache_sentinel")) {
      t28 = {
        flex: 1,
        py: 3
      };
      $[62] = t28;
    } else {
      t28 = $[62];
    }
    let t29;
    if ($[63] !== message) {
      t29 = typeof message === "string" ? /*#__PURE__*/_jsx(Typography, {
        sx: {
          color: "text.secondary",
          textAlign: "center",
          py: 3
        },
        children: message
      }) : message;
      $[63] = message;
      $[64] = t29;
    } else {
      t29 = $[64];
    }
    let t30;
    if ($[65] !== t29) {
      t30 = /*#__PURE__*/_jsx(Box, {
        className: "KyroTable-empty",
        sx: t28,
        children: t29
      });
      $[65] = t29;
      $[66] = t30;
    } else {
      t30 = $[66];
    }
    return t30;
  }
  const renderItem = (index, measure) => {
    const item_3 = items[index];
    const measured = measure ? {
      "data-index": index,
      ref: measure
    } : {};
    if (item_3.type === "group") {
      return /*#__PURE__*/_jsx(TableRow, {
        "data-row": "",
        ...measured,
        className: "KyroTable-groupRow",
        onClick: () => api.toggleGroup(item_3.id),
        style: {
          cursor: "pointer"
        },
        children: /*#__PURE__*/_jsx(TableCell, {
          className: "KyroTable-groupCell",
          colSpan: colSpan,
          children: /*#__PURE__*/_jsxs(Box, {
            sx: {
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              gap: 1,
              pl: item_3.depth * 3
            },
            children: [/*#__PURE__*/_jsxs(Box, {
              sx: {
                display: "flex",
                alignItems: "center",
                gap: 1,
                minWidth: 0
              },
              children: [item_3.expanded ? /*#__PURE__*/_jsx(ExpandMoreIcon, {
                fontSize: "small",
                sx: {
                  color: "text.secondary"
                }
              }) : /*#__PURE__*/_jsx(ChevronRightIcon, {
                fontSize: "small",
                sx: {
                  color: "text.secondary"
                }
              }), selectable && (!list || selecting) && /*#__PURE__*/_jsx(Box, {
                component: "span",
                sx: {
                  display: "inline-flex"
                },
                onClick: _temp7,
                children: /*#__PURE__*/_jsx(Checkbox, {
                  checked: api.groupAllSelected(item_3.id),
                  indeterminate: api.groupSomeSelected(item_3.id) && !api.groupAllSelected(item_3.id),
                  onChange: () => api.toggleSelectGroup(item_3.id),
                  "aria-label": `Select all rows in ${item_3.group.label}`
                })
              }), /*#__PURE__*/_jsx(Box, {
                component: "span",
                sx: {
                  fontWeight: 600,
                  color: "text.primary"
                },
                children: item_3.group.label
              }), /*#__PURE__*/_jsx(Box, {
                component: "span",
                className: "KyroTable-groupCount",
                sx: {
                  fontSize: 12,
                  fontWeight: 600,
                  lineHeight: 1,
                  px: 1,
                  py: 0.5,
                  borderRadius: "999px",
                  bgcolor: "action.hover",
                  color: "text.secondary"
                },
                children: item_3.group.count
              }), api.groupLoading(item_3.id) && api.groupRows(item_3.id).length === 0 && /*#__PURE__*/_jsx(Box, {
                component: "span",
                sx: {
                  color: "text.secondary",
                  fontSize: 12
                },
                children: "loading\u2026"
              })]
            }), item_3.expanded && /*#__PURE__*/_jsx(GroupPager, {
              groupId: item_3.id,
              api: api
            })]
          })
        })
      }, `group-${item_3.id}`);
    }
    const rowId = api.getRowId(item_3.row);
    return /*#__PURE__*/_jsx(DataRow, {
      row: item_3.row,
      id: rowId,
      index: index,
      measure: measure,
      child: item_3.type === "group-row",
      selected: api.isSelected(rowId),
      look: look
    }, rowId);
  };
  let t26;
  if ($[67] === Symbol.for("react.memo_cache_sentinel")) {
    t26 = size => setRowHeight(tallest => Math.max(tallest, size));
    $[67] = t26;
  } else {
    t26 = $[67];
  }
  const rowsProps = {
    count: items.length,
    body: () => containerRef.current?.querySelector("tbody") ?? null,
    view,
    snapshot,
    rowHeight: estimate,
    onRowSize: t26,
    colSpan,
    render: renderItem
  };
  const T0 = TableContainer;
  const t27 = `KyroTable-root ${cards ? "KyroTable-cards" : list ? "KyroTable-list" : "KyroTable-table"}`;
  const t28 = pageScroll ? undefined : "";
  let t29;
  if ($[68] !== pageScroll || $[69] !== sideways || $[70] !== stickyTop) {
    t29 = pageScroll ? {
      ...(sideways ? {
        overflowX: "auto",
        overflowY: "hidden"
      } : {
        overflow: "visible"
      }),
      scrollMarginTop: stickyTop
    } : {
      flex: "1 1 0",
      minHeight: 144,
      overflowY: "auto",
      contain: "size"
    };
    $[68] = pageScroll;
    $[69] = sideways;
    $[70] = stickyTop;
    $[71] = t29;
  } else {
    t29 = $[71];
  }
  const T1 = Table;
  const t30 = "small";
  let t31;
  if ($[72] !== fixedWidths || $[73] !== sideways) {
    t31 = fixedWidths && !sideways && {
      tableLayout: "fixed"
    };
    $[72] = fixedWidths;
    $[73] = sideways;
    $[74] = t31;
  } else {
    t31 = $[74];
  }
  let t32;
  if ($[75] !== sideways) {
    t32 = sideways && {
      width: "max-content",
      minWidth: "100%"
    };
    $[75] = sideways;
    $[76] = t32;
  } else {
    t32 = $[76];
  }
  let t33;
  if ($[77] !== sideways || $[78] !== stickyTop) {
    t33 = stickyTop && !sideways && {
      "& thead th": {
        top: stickyTop
      }
    };
    $[77] = sideways;
    $[78] = stickyTop;
    $[79] = t33;
  } else {
    t33 = $[79];
  }
  let t34;
  if ($[80] !== t31 || $[81] !== t32 || $[82] !== t33) {
    t34 = {
      ...t31,
      ...t32,
      ...t33
    };
    $[80] = t31;
    $[81] = t32;
    $[82] = t33;
    $[83] = t34;
  } else {
    t34 = $[83];
  }
  let t35;
  if ($[84] !== api.visibleColumns || $[85] !== checkboxes || $[86] !== hasExplicitWidths || $[87] !== list || $[88] !== lockedWidths || $[89] !== sideways) {
    t35 = list || sideways ? null : hasExplicitWidths ? /*#__PURE__*/_jsxs("colgroup", {
      children: [checkboxes && /*#__PURE__*/_jsx("col", {}), api.visibleColumns.map(_temp8)]
    }) : lockedWidths ? /*#__PURE__*/_jsxs("colgroup", {
      children: [checkboxes && /*#__PURE__*/_jsx("col", {}), lockedWidths.map(_temp9)]
    }) : null;
    $[84] = api.visibleColumns;
    $[85] = checkboxes;
    $[86] = hasExplicitWidths;
    $[87] = list;
    $[88] = lockedWidths;
    $[89] = sideways;
    $[90] = t35;
  } else {
    t35 = $[90];
  }
  const t36 = drilledGroup?.type === "group" && /*#__PURE__*/_jsx(TableHead, {
    children: /*#__PURE__*/_jsx(TableRow, {
      children: /*#__PURE__*/_jsx(TableCell, {
        variant: "head",
        colSpan: colSpan,
        sx: {
          px: 0,
          py: 1,
          border: "none"
        },
        children: /*#__PURE__*/_jsxs(Box, {
          sx: {
            display: "flex",
            alignItems: "center",
            gap: 1
          },
          children: [/*#__PURE__*/_jsx(IconButton, {
            size: "small",
            edge: "start",
            "aria-label": "Back",
            onClick: () => setTrail(trail.slice(0, -1)),
            children: /*#__PURE__*/_jsx(ChevronLeftIcon, {})
          }), /*#__PURE__*/_jsx(Typography, {
            noWrap: true,
            sx: {
              flex: 1,
              minWidth: 0,
              fontSize: 17,
              fontWeight: 600,
              color: "text.primary",
              textTransform: "none",
              letterSpacing: 0
            },
            children: drilledGroup.group.label
          }), !infiniteScroll && api.groupTotal(drilledGroup.id) > api.groupPagination(drilledGroup.id).pageSize ? /*#__PURE__*/_jsx(GroupPager, {
            groupId: drilledGroup.id,
            api: api
          }) : /*#__PURE__*/_jsx(Typography, {
            sx: {
              color: "text.secondary",
              fontVariantNumeric: "tabular-nums",
              textTransform: "none",
              letterSpacing: 0,
              fontWeight: 400
            },
            children: drilledGroup.group.count
          })]
        })
      })
    })
  });
  let t37;
  if ($[91] !== api || $[92] !== checkboxes || $[93] !== list) {
    t37 = !list && /*#__PURE__*/_jsx(TableHead, {
      children: /*#__PURE__*/_jsxs(TableRow, {
        children: [checkboxes && /*#__PURE__*/_jsx(TableCell, {
          variant: "head",
          padding: "checkbox",
          children: /*#__PURE__*/_jsx(Checkbox, {
            checked: api.allSelected,
            indeterminate: api.someSelected && !api.allSelected,
            onChange: () => api.toggleSelectAll(),
            "aria-label": "Select all rows"
          })
        }), api.visibleColumns.map(col_2 => /*#__PURE__*/_jsx(TableCell, {
          variant: "head",
          align: col_2.align,
          sortDirection: api.sort?.field === col_2.field ? api.sort.direction : false,
          onClick: col_2.sortable === false ? undefined : () => api.toggleSort(col_2.field),
          sx: col_2.sortable === false ? undefined : {
            cursor: "pointer",
            userSelect: "none"
          },
          children: col_2.sortable === false ? col_2.headerName : /*#__PURE__*/_jsxs("button", {
            type: "button",
            className: "KyroTable-sortButton",
            style: {
              display: "flex",
              width: "100%",
              alignItems: "center",
              justifyContent: "space-between",
              background: "none",
              border: "none",
              padding: 0,
              margin: 0,
              font: "inherit",
              textTransform: "inherit",
              letterSpacing: "inherit",
              color: "inherit",
              cursor: "pointer",
              userSelect: "none",
              whiteSpace: "nowrap"
            },
            children: [col_2.headerName, /*#__PURE__*/_jsx(SortArrows, {
              direction: api.sort?.field === col_2.field ? api.sort.direction : null
            })]
          })
        }, col_2.field))]
      })
    });
    $[91] = api;
    $[92] = checkboxes;
    $[93] = list;
    $[94] = t37;
  } else {
    t37 = $[94];
  }
  const T2 = TableBody;
  const t38 = navigating ? /*#__PURE__*/_jsx(TableRow, {
    children: /*#__PURE__*/_jsx(TableCell, {
      colSpan: colSpan,
      sx: {
        border: "none",
        p: 0
      },
      children: /*#__PURE__*/_jsx(List, {
        sx: _temp0,
        children: items.map(item_4 => item_4.type === "group" && /*#__PURE__*/_jsx(ListItem, {
          disablePadding: true,
          children: /*#__PURE__*/_jsxs(ListItemButton, {
            onClick: () => drillInto(item_4.id),
            children: [selectable && selecting && /*#__PURE__*/_jsx(Box, {
              component: "span",
              sx: {
                display: "inline-flex"
              },
              onClick: _temp1,
              children: /*#__PURE__*/_jsx(Checkbox, {
                checked: api.groupAllSelected(item_4.id),
                indeterminate: api.groupSomeSelected(item_4.id) && !api.groupAllSelected(item_4.id),
                onChange: () => api.toggleSelectGroup(item_4.id),
                "aria-label": `Select all rows in ${item_4.group.label}`
              })
            }), /*#__PURE__*/_jsx(ListItemText, {
              primary: item_4.group.label
            }), /*#__PURE__*/_jsx(Typography, {
              sx: {
                color: "text.secondary",
                fontVariantNumeric: "tabular-nums"
              },
              children: item_4.group.count
            }), /*#__PURE__*/_jsx(ChevronRightIcon, {
              fontSize: "small",
              sx: {
                color: "text.disabled",
                flex: "none"
              }
            })]
          })
        }, item_4.id))
      })
    })
  }) : items.length === 0 ? /*#__PURE__*/_jsx(SkeletonRows, {
    count: Math.min(api.pagination.pageSize, SKELETON_ROWS),
    selectable: checkboxes,
    shape: skeletonShape,
    colSpan: colSpan
  }) : infiniteScroll ? scroller && (scroller instanceof Window ? /*#__PURE__*/_jsx(WindowRows, {
    ...rowsProps
  }) : /*#__PURE__*/_jsx(ElementRows, {
    scroller: scroller,
    ...rowsProps
  })) : items.map((_, index_1) => renderItem(index_1));
  let t39;
  if ($[95] !== api.error || $[96] !== checkboxes || $[97] !== colSpan || $[98] !== estimate || $[99] !== infiniteScroll || $[100] !== items || $[101] !== more || $[102] !== scroller || $[103] !== skeletonShape) {
    t39 = infiniteScroll && more.has && scroller && /*#__PURE__*/_jsx(ScrollEnd, {
      scroller: scroller,
      colSpan: colSpan,
      load: more.load,
      rowHeight: estimate,
      count: items.length,
      placeholder: count => !api.error && /*#__PURE__*/_jsx(SkeletonRows, {
        count: count,
        selectable: checkboxes,
        shape: skeletonShape,
        colSpan: colSpan
      })
    });
    $[95] = api.error;
    $[96] = checkboxes;
    $[97] = colSpan;
    $[98] = estimate;
    $[99] = infiniteScroll;
    $[100] = items;
    $[101] = more;
    $[102] = scroller;
    $[103] = skeletonShape;
    $[104] = t39;
  } else {
    t39 = $[104];
  }
  let t40;
  if ($[105] !== T2 || $[106] !== t38 || $[107] !== t39) {
    t40 = /*#__PURE__*/_jsxs(T2, {
      children: [t38, t39]
    });
    $[105] = T2;
    $[106] = t38;
    $[107] = t39;
    $[108] = t40;
  } else {
    t40 = $[108];
  }
  let t41;
  if ($[109] !== T1 || $[110] !== stickyHeader || $[111] !== t34 || $[112] !== t35 || $[113] !== t36 || $[114] !== t37 || $[115] !== t40) {
    t41 = /*#__PURE__*/_jsxs(T1, {
      size: t30,
      stickyHeader: stickyHeader,
      sx: t34,
      children: [t35, t36, t37, t40]
    });
    $[109] = T1;
    $[110] = stickyHeader;
    $[111] = t34;
    $[112] = t35;
    $[113] = t36;
    $[114] = t37;
    $[115] = t40;
    $[116] = t41;
  } else {
    t41 = $[116];
  }
  let t42;
  if ($[117] !== T0 || $[118] !== t27 || $[119] !== t28 || $[120] !== t29 || $[121] !== t41) {
    t42 = /*#__PURE__*/_jsx(T0, {
      ref: containerRef,
      className: t27,
      "data-scroll-root": t28,
      sx: t29,
      children: t41
    });
    $[117] = T0;
    $[118] = t27;
    $[119] = t28;
    $[120] = t29;
    $[121] = t41;
    $[122] = t42;
  } else {
    t42 = $[122];
  }
  return t42;
}
function _temp1(e_0) {
  return e_0.stopPropagation();
}
function _temp0(theme) {
  return {
    p: 0,
    overflow: "hidden",
    bgcolor: "grey.50",
    borderRadius: 1,
    "& > li + li": {
      boxShadow: `inset 0 1px 0 ${theme.vars.palette.divider}`
    }
  };
}
function _temp9(width, index_0) {
  return /*#__PURE__*/_jsx("col", {
    style: {
      width
    }
  }, index_0);
}
function _temp8(col_1) {
  return /*#__PURE__*/_jsx("col", {
    style: col_1.width ? {
      width: col_1.width
    } : undefined
  }, col_1.field);
}
function _temp7(e) {
  return e.stopPropagation();
}
function _temp6(item_2) {
  return item_2.type === "group";
}
function _temp5(item) {
  return item.type === "group" ? [item.id] : [];
}
function _temp4() {
  return {
    rows: [],
    margin: 0
  };
}
function _temp3(col_0) {
  return col_0.field;
}
function _temp2(col) {
  return col.width;
}
const initialFrame = (scroller, view) => ({
  margin: view?.margin ?? 0,
  rect: view?.rect ?? rectOf(scroller)
});
const virtualOptions = (props, scroller, frame) => ({
  count: props.count,
  initialOffset: () => props.view?.top ?? offsetOf(scroller),
  initialRect: frame.rect,
  initialMeasurementsCache: props.view?.rows,
  estimateSize: () => props.rowHeight,
  overscan: Math.max(OVERSCAN, Math.ceil(frame.rect.height / props.rowHeight)),
  scrollMargin: frame.margin,
  measureElement: (...args) => {
    const size = measureElement(...args);
    if (size > props.rowHeight) props.onRowSize(size);
    return size;
  }
});
function ElementRows({
  scroller,
  ...props
}) {
  'use no memo';

  const [frame, setFrame] = useState(() => initialFrame(scroller, props.view));
  const virtualizer = useVirtualizer({
    ...virtualOptions(props, scroller, frame),
    getScrollElement: () => scroller
  });
  return /*#__PURE__*/_jsx(Windowed, {
    virtualizer: virtualizer,
    scroller: scroller,
    frame: frame,
    setFrame: setFrame,
    ...props
  });
}
function WindowRows(props) {
  'use no memo';

  const [frame, setFrame] = useState(() => initialFrame(window, props.view));
  const virtualizer = useWindowVirtualizer(virtualOptions(props, window, frame));
  return /*#__PURE__*/_jsx(Windowed, {
    virtualizer: virtualizer,
    scroller: window,
    frame: frame,
    setFrame: setFrame,
    ...props
  });
}
/** Only the rows in view, plus a margin, are in the document; spacer rows stand in for the rest so the scrollbar stays true. */
function Windowed({
  virtualizer,
  scroller,
  frame,
  setFrame,
  body,
  snapshot,
  colSpan,
  render
}) {
  'use no memo';

  snapshot.current = () => ({
    rows: virtualizer.takeSnapshot(),
    margin: frame.margin,
    top: virtualizer.scrollOffset ?? 0
  });
  useLayoutEffect(() => {
    const node = body();
    if (!node || virtualizer.isScrolling) return;
    const next = {
      margin: marginOf(node, scroller),
      rect: rectOf(scroller)
    };
    if (Math.abs(next.margin - frame.margin) > 0.5 || next.rect.height !== frame.rect.height) setFrame(next);
  });
  const windowed = virtualizer.getVirtualItems();
  const above = windowed.length ? windowed[0].start - frame.margin : 0;
  const below = virtualizer.getTotalSize() - (windowed.length ? windowed.at(-1).end - frame.margin : 0);
  return /*#__PURE__*/_jsxs(_Fragment, {
    children: [above > 0 && /*#__PURE__*/_jsx(Spacer, {
      height: above,
      colSpan: colSpan
    }), windowed.map(entry => render(entry.index, virtualizer.measureElement)), below > 0 && /*#__PURE__*/_jsx(Spacer, {
      height: below,
      colSpan: colSpan
    })]
  });
}
function Spacer(t0) {
  const $ = _c(5);
  const {
    height,
    colSpan
  } = t0;
  let t1;
  if ($[0] !== height) {
    t1 = {
      height,
      padding: 0,
      border: 0
    };
    $[0] = height;
    $[1] = t1;
  } else {
    t1 = $[1];
  }
  let t2;
  if ($[2] !== colSpan || $[3] !== t1) {
    t2 = /*#__PURE__*/_jsx("tr", {
      "aria-hidden": "true",
      children: /*#__PURE__*/_jsx("td", {
        colSpan: colSpan,
        style: t1
      })
    });
    $[2] = colSpan;
    $[3] = t1;
    $[4] = t2;
  } else {
    t2 = $[4];
  }
  return t2;
}
const rowEvents = () => {
  let latest;
  let intentTimer;
  let holdTimer;
  let start = {
    x: 0,
    y: 0
  };
  let held = false;
  return {
    sync: next => {
      latest = next;
    },
    click: (row, id) => {
      const {
        api,
        selecting,
        onRowClick
      } = latest;
      if (held) held = false;else if (selecting) api.toggleSelected(id);else onRowClick?.(row);
    },
    toggle: id => latest.api.toggleSelected(id),
    holdStart: (event, id) => {
      held = false;
      start = {
        x: event.clientX,
        y: event.clientY
      };
      clearTimeout(holdTimer);
      holdTimer = setTimeout(() => {
        held = true;
        latest.setSelectMode(true);
        latest.api.toggleSelected(id);
      }, HOLD_DELAY);
    },
    holdMove: event => {
      if (Math.hypot(event.clientX - start.x, event.clientY - start.y) > HOLD_SLOP) clearTimeout(holdTimer);
    },
    holdEnd: () => clearTimeout(holdTimer),
    intentStart: row => {
      clearTimeout(intentTimer);
      intentTimer = setTimeout(() => latest.onRowIntent?.(row), ROW_INTENT_DELAY);
    },
    intentEnd: () => clearTimeout(intentTimer),
    intentNow: row => latest.onRowIntent?.(row),
    dispose: () => {
      clearTimeout(intentTimer);
      clearTimeout(holdTimer);
    }
  };
};
const DataRow = /*#__PURE__*/memo(function DataRow(t0) {
  const $ = _c(65);
  const {
    row,
    id,
    index,
    measure,
    child,
    selected,
    look
  } = t0;
  const {
    list,
    cards,
    checkboxes,
    selectable,
    colSpan,
    holding,
    clickable,
    intent,
    columns,
    rowClass,
    renderListItem,
    events
  } = look;
  const marked = selectable && selected;
  const t1 = marked && "Kyro-selected";
  const t2 = child && "KyroTable-groupChildRow";
  let t3;
  if ($[0] !== row || $[1] !== rowClass) {
    t3 = rowClass?.(row);
    $[0] = row;
    $[1] = rowClass;
    $[2] = t3;
  } else {
    t3 = $[2];
  }
  let t4;
  if ($[3] !== t1 || $[4] !== t2 || $[5] !== t3) {
    t4 = ["KyroTable-row", t1, t2, t3].filter(Boolean);
    $[3] = t1;
    $[4] = t2;
    $[5] = t3;
    $[6] = t4;
  } else {
    t4 = $[6];
  }
  const classes = t4.join(" ");
  let t5;
  if ($[7] !== index || $[8] !== measure) {
    t5 = measure && {
      "data-index": index,
      ref: measure
    };
    $[7] = index;
    $[8] = measure;
    $[9] = t5;
  } else {
    t5 = $[9];
  }
  let t6;
  if ($[10] !== events || $[11] !== holding || $[12] !== id) {
    t6 = holding && {
      onPointerDown: event => events.holdStart(event, id),
      onPointerMove: events.holdMove,
      onPointerUp: events.holdEnd,
      onPointerCancel: events.holdEnd,
      onContextMenu: _temp10
    };
    $[10] = events;
    $[11] = holding;
    $[12] = id;
    $[13] = t6;
  } else {
    t6 = $[13];
  }
  const t7 = !cards;
  const t8 = clickable ? "pointer" : undefined;
  let t9;
  if ($[14] !== holding) {
    t9 = holding && {
      WebkitTouchCallout: "none",
      userSelect: "none"
    };
    $[14] = holding;
    $[15] = t9;
  } else {
    t9 = $[15];
  }
  let t10;
  if ($[16] !== cards) {
    t10 = cards && {
      background: "transparent"
    };
    $[16] = cards;
    $[17] = t10;
  } else {
    t10 = $[17];
  }
  let t11;
  if ($[18] !== t10 || $[19] !== t8 || $[20] !== t9) {
    t11 = {
      cursor: t8,
      ...t9,
      ...t10
    };
    $[18] = t10;
    $[19] = t8;
    $[20] = t9;
    $[21] = t11;
  } else {
    t11 = $[21];
  }
  let t12;
  if ($[22] !== cards || $[23] !== events || $[24] !== id || $[25] !== row) {
    t12 = cards ? undefined : () => events.click(row, id);
    $[22] = cards;
    $[23] = events;
    $[24] = id;
    $[25] = row;
    $[26] = t12;
  } else {
    t12 = $[26];
  }
  const t13 = intent ? 0 : undefined;
  let t14;
  if ($[27] !== events || $[28] !== intent || $[29] !== row) {
    t14 = intent ? () => events.intentStart(row) : undefined;
    $[27] = events;
    $[28] = intent;
    $[29] = row;
    $[30] = t14;
  } else {
    t14 = $[30];
  }
  const t15 = intent ? events.intentEnd : undefined;
  let t16;
  if ($[31] !== events || $[32] !== intent || $[33] !== row) {
    t16 = intent ? event_1 => event_1.target === event_1.currentTarget && events.intentNow(row) : undefined;
    $[31] = events;
    $[32] = intent;
    $[33] = row;
    $[34] = t16;
  } else {
    t16 = $[34];
  }
  let t17;
  if ($[35] !== checkboxes || $[36] !== events || $[37] !== id || $[38] !== selected) {
    t17 = checkboxes && /*#__PURE__*/_jsx(TableCell, {
      padding: "checkbox",
      onClick: _temp11,
      children: /*#__PURE__*/_jsx(Checkbox, {
        checked: selected,
        onChange: () => events.toggle(id),
        "aria-label": "Select row"
      })
    });
    $[35] = checkboxes;
    $[36] = events;
    $[37] = id;
    $[38] = selected;
    $[39] = t17;
  } else {
    t17 = $[39];
  }
  let t18;
  if ($[40] !== cards || $[41] !== clickable || $[42] !== colSpan || $[43] !== columns || $[44] !== events || $[45] !== id || $[46] !== list || $[47] !== marked || $[48] !== renderListItem || $[49] !== row) {
    t18 = list ? cards ? /*#__PURE__*/_jsx(TableCell, {
      colSpan: colSpan,
      sx: {
        border: "none",
        px: 0,
        py: 0.5
      },
      children: /*#__PURE__*/_jsx(ListCard, {
        selected: marked,
        onOpen: clickable ? () => events.click(row, id) : undefined,
        children: renderListItem(row)
      })
    }) : /*#__PURE__*/_jsx(TableCell, {
      colSpan: colSpan,
      children: renderListItem(row)
    }) : columns.map(col => /*#__PURE__*/_jsx(TableCell, {
      align: col.align,
      children: col.render ? col.render(row) : row[col.field]
    }, col.field));
    $[40] = cards;
    $[41] = clickable;
    $[42] = colSpan;
    $[43] = columns;
    $[44] = events;
    $[45] = id;
    $[46] = list;
    $[47] = marked;
    $[48] = renderListItem;
    $[49] = row;
    $[50] = t18;
  } else {
    t18 = $[50];
  }
  let t19;
  if ($[51] !== classes || $[52] !== marked || $[53] !== t11 || $[54] !== t12 || $[55] !== t13 || $[56] !== t14 || $[57] !== t15 || $[58] !== t16 || $[59] !== t17 || $[60] !== t18 || $[61] !== t5 || $[62] !== t6 || $[63] !== t7) {
    t19 = /*#__PURE__*/_jsxs(TableRow, {
      "data-row": "",
      ...t5,
      ...t6,
      hover: t7,
      selected: marked,
      className: classes,
      style: t11,
      onClick: t12,
      tabIndex: t13,
      onPointerEnter: t14,
      onPointerLeave: t15,
      onFocus: t16,
      children: [t17, t18]
    });
    $[51] = classes;
    $[52] = marked;
    $[53] = t11;
    $[54] = t12;
    $[55] = t13;
    $[56] = t14;
    $[57] = t15;
    $[58] = t16;
    $[59] = t17;
    $[60] = t18;
    $[61] = t5;
    $[62] = t6;
    $[63] = t7;
    $[64] = t19;
  } else {
    t19 = $[64];
  }
  return t19;
});
const CONTROLS = 'button, a[href], input, select, textarea, label, summary, [contenteditable="true"], [role="button"], [role="link"], [role="menuitem"], [role="menuitemradio"], [role="checkbox"], [role="switch"], [role="tab"], [role="option"]';
const insideControl = event => {
  const target = event.target;
  if (!(target instanceof Element) || !event.currentTarget.contains(target)) return true;
  const control = target.closest(CONTROLS);
  return control !== null && control !== event.currentTarget && event.currentTarget.contains(control);
};
function ListCard(t0) {
  const $ = _c(16);
  const {
    selected,
    onOpen,
    children
  } = t0;
  const [pressed, setPressed] = useState(false);
  const [focusVisible, setFocusVisible] = useState(false);
  const t1 = selected && "Kyro-selected";
  const t2 = pressed && "Kyro-pressed";
  const t3 = focusVisible && "Kyro-focusVisible";
  let t4;
  if ($[0] !== t1 || $[1] !== t2 || $[2] !== t3) {
    t4 = ["KyroTable-card", t1, t2, t3];
    $[0] = t1;
    $[1] = t2;
    $[2] = t3;
    $[3] = t4;
  } else {
    t4 = $[3];
  }
  const classes = t4;
  let t5;
  if ($[4] === Symbol.for("react.memo_cache_sentinel")) {
    t5 = event => {
      if (event.button !== 0 || event.target !== event.currentTarget && insideControl(event)) {
        return;
      }
      setPressed(true);
      const release = () => {
        setPressed(false);
        window.removeEventListener("pointerup", release);
        window.removeEventListener("pointercancel", release);
      };
      window.addEventListener("pointerup", release);
      window.addEventListener("pointercancel", release);
    };
    $[4] = t5;
  } else {
    t5 = $[4];
  }
  const press = t5;
  let t6;
  if ($[5] !== classes) {
    t6 = classes.filter(Boolean);
    $[5] = classes;
    $[6] = t6;
  } else {
    t6 = $[6];
  }
  const t7 = t6.join(" ");
  let t8;
  if ($[7] !== onOpen) {
    t8 = onOpen && {
      role: undefined,
      onClick: event_0 => {
        if (event_0.target === event_0.currentTarget || !insideControl(event_0)) {
          onOpen();
        }
      },
      onPointerDownCapture: press,
      onFocus: event_1 => {
        if (event_1.target === event_1.currentTarget) {
          setFocusVisible(event_1.currentTarget.matches(":focus-visible"));
        }
      },
      onBlur: event_2 => {
        if (event_2.target === event_2.currentTarget) {
          setFocusVisible(false);
        }
      }
    };
    $[7] = onOpen;
    $[8] = t8;
  } else {
    t8 = $[8];
  }
  let t9;
  if ($[9] !== children || $[10] !== onOpen) {
    t9 = onOpen ? /*#__PURE__*/_jsx(Box, {
      sx: {
        display: "contents"
      },
      onPointerDown: _temp13,
      onKeyDown: _temp14,
      children: children
    }) : children;
    $[9] = children;
    $[10] = onOpen;
    $[11] = t9;
  } else {
    t9 = $[11];
  }
  let t10;
  if ($[12] !== t7 || $[13] !== t8 || $[14] !== t9) {
    t10 = /*#__PURE__*/_jsx(Card, {
      className: t7,
      sx: _temp12,
      ...t8,
      children: t9
    });
    $[12] = t7;
    $[13] = t8;
    $[14] = t9;
    $[15] = t10;
  } else {
    t10 = $[15];
  }
  return t10;
}
function _temp14(event_4) {
  return event_4.stopPropagation();
}
function _temp13(event_3) {
  return insideControl(event_3) && event_3.stopPropagation();
}
function _temp12(theme) {
  return {
    p: 1.5,
    "&.Kyro-selected": {
      bgcolor: "action.selected",
      boxShadow: `inset 0 0 0 2px ${theme.vars.palette.primary.main}`
    },
    "&.Kyro-pressed": {
      bgcolor: "grey.100"
    },
    "&.Kyro-focusVisible": {
      outline: `2px solid ${theme.vars.palette.primary.main}`,
      outlineOffset: "2px"
    }
  };
}
function SkeletonRows(t0) {
  const $ = _c(14);
  const {
    count,
    selectable,
    shape,
    colSpan
  } = t0;
  const api = useDataTableContext();
  let t1;
  if ($[0] === Symbol.for("react.memo_cache_sentinel")) {
    t1 = {
      display: "flex",
      flexDirection: "column",
      gap: 1,
      py: 0.5
    };
    $[0] = t1;
  } else {
    t1 = $[0];
  }
  let t2;
  if ($[1] === Symbol.for("react.memo_cache_sentinel")) {
    t2 = /*#__PURE__*/_jsx(Skeleton, {
      variant: "rounded",
      sx: {
        width: "55%",
        height: 14,
        borderRadius: "999px"
      }
    });
    $[1] = t2;
  } else {
    t2 = $[1];
  }
  let t3;
  if ($[2] === Symbol.for("react.memo_cache_sentinel")) {
    t3 = /*#__PURE__*/_jsxs(Box, {
      sx: t1,
      children: [t2, /*#__PURE__*/_jsx(Skeleton, {
        variant: "rounded",
        sx: {
          width: "35%",
          height: 10,
          borderRadius: "999px"
        }
      })]
    });
    $[2] = t3;
  } else {
    t3 = $[2];
  }
  const lines = t3;
  let t4;
  if ($[3] !== api || $[4] !== colSpan || $[5] !== count || $[6] !== selectable || $[7] !== shape) {
    let t5;
    if ($[9] !== api || $[10] !== colSpan || $[11] !== selectable || $[12] !== shape) {
      t5 = (_, index) => /*#__PURE__*/_jsx(TableRow, {
        className: "KyroTable-skeletonRow",
        children: shape === "cards" ? /*#__PURE__*/_jsx(TableCell, {
          colSpan: colSpan,
          sx: {
            border: "none",
            px: 0,
            py: 0.5
          },
          children: /*#__PURE__*/_jsx(Card, {
            className: "KyroTable-card",
            sx: {
              p: 1.5
            },
            children: lines
          })
        }) : shape === "list" ? /*#__PURE__*/_jsx(TableCell, {
          colSpan: colSpan,
          children: lines
        }) : /*#__PURE__*/_jsxs(_Fragment, {
          children: [selectable && /*#__PURE__*/_jsx(TableCell, {
            padding: "checkbox"
          }), api.visibleColumns.map(_temp15)]
        })
      }, `skeleton-${index}`);
      $[9] = api;
      $[10] = colSpan;
      $[11] = selectable;
      $[12] = shape;
      $[13] = t5;
    } else {
      t5 = $[13];
    }
    t4 = Array.from({
      length: count
    }, t5);
    $[3] = api;
    $[4] = colSpan;
    $[5] = count;
    $[6] = selectable;
    $[7] = shape;
    $[8] = t4;
  } else {
    t4 = $[8];
  }
  return t4;
}
function _temp15(col) {
  return /*#__PURE__*/_jsx(TableCell, {
    align: col.align,
    children: /*#__PURE__*/_jsx(Skeleton, {
      variant: "rounded",
      sx: {
        display: "inline-block",
        width: "60%",
        maxWidth: 120,
        height: 12,
        borderRadius: "999px"
      }
    })
  }, col.field);
}
function ScrollEnd(t0) {
  const $ = _c(20);
  const {
    scroller,
    colSpan,
    load,
    rowHeight,
    count,
    placeholder
  } = t0;
  const marker = useRef(null);
  let t1;
  if ($[0] !== scroller) {
    t1 = () => rectOf(scroller).height;
    $[0] = scroller;
    $[1] = t1;
  } else {
    t1 = $[1];
  }
  const [screen] = useState(t1);
  let t2;
  if ($[2] !== load || $[3] !== screen || $[4] !== scroller) {
    t2 = () => {
      const node = marker.current;
      if (!node) {
        return;
      }
      const observer = new IntersectionObserver(t3 => {
        const [entry] = t3;
        return entry?.isIntersecting && load();
      }, {
        root: scroller instanceof Window ? scroller.document : scroller,
        rootMargin: `${screen * PREFETCH_SCREENS}px 0px`
      });
      observer.observe(node);
      return () => observer.disconnect();
    };
    $[2] = load;
    $[3] = screen;
    $[4] = scroller;
    $[5] = t2;
  } else {
    t2 = $[5];
  }
  let t3;
  if ($[6] !== count || $[7] !== load || $[8] !== screen || $[9] !== scroller) {
    t3 = [load, count, scroller, screen];
    $[6] = count;
    $[7] = load;
    $[8] = screen;
    $[9] = scroller;
    $[10] = t3;
  } else {
    t3 = $[10];
  }
  useEffect(t2, t3);
  let t4;
  if ($[11] === Symbol.for("react.memo_cache_sentinel")) {
    t4 = {
      padding: 0,
      height: 1,
      border: 0
    };
    $[11] = t4;
  } else {
    t4 = $[11];
  }
  let t5;
  if ($[12] !== colSpan) {
    t5 = /*#__PURE__*/_jsx("tr", {
      ref: marker,
      "aria-hidden": "true",
      children: /*#__PURE__*/_jsx("td", {
        colSpan: colSpan,
        style: t4
      })
    });
    $[12] = colSpan;
    $[13] = t5;
  } else {
    t5 = $[13];
  }
  const t6 = Math.ceil(screen / rowHeight);
  let t7;
  if ($[14] !== placeholder || $[15] !== t6) {
    t7 = placeholder(t6);
    $[14] = placeholder;
    $[15] = t6;
    $[16] = t7;
  } else {
    t7 = $[16];
  }
  let t8;
  if ($[17] !== t5 || $[18] !== t7) {
    t8 = /*#__PURE__*/_jsxs(_Fragment, {
      children: [t5, t7]
    });
    $[17] = t5;
    $[18] = t7;
    $[19] = t8;
  } else {
    t8 = $[19];
  }
  return t8;
}
function _temp10(event_0) {
  return event_0.preventDefault();
}
function _temp11(e) {
  return e.stopPropagation();
}