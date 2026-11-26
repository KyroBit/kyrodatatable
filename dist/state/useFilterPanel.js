import { c as _c } from "react/compiler-runtime";
import { useEffect, useEffectEvent, useState } from 'react';
import { countFilterValues, filterValuesEqual } from '../filterValues.js';
const COUNT_DELAY = 250;
export function useFilterPanel(api, onApply) {
  const $ = _c(40);
  const commit = onApply ?? api.setFilters;
  let t0;
  if ($[0] !== api.filters) {
    t0 = api.filters ?? {};
    $[0] = api.filters;
    $[1] = t0;
  } else {
    t0 = $[1];
  }
  const applied = t0;
  const [isOpen, setOpen] = useState(false);
  const [anchor, setAnchor] = useState(null);
  const [draft, setDraft] = useState(applied);
  let t1;
  if ($[2] !== api.total || $[3] !== applied) {
    t1 = {
      draft: applied,
      count: api.total
    };
    $[2] = api.total;
    $[3] = applied;
    $[4] = t1;
  } else {
    t1 = $[4];
  }
  const [counted, setCounted] = useState(t1);
  let t2;
  if ($[5] !== applied || $[6] !== draft) {
    t2 = filterValuesEqual(draft, applied);
    $[5] = applied;
    $[6] = draft;
    $[7] = t2;
  } else {
    t2 = $[7];
  }
  const showingApplied = t2;
  let t3;
  if ($[8] !== api) {
    t3 = filters => api.countRows(filters);
    $[8] = api;
    $[9] = t3;
  } else {
    t3 = $[9];
  }
  const count = useEffectEvent(t3);
  let t4;
  if ($[10] !== count || $[11] !== draft || $[12] !== isOpen || $[13] !== showingApplied) {
    t4 = () => {
      if (!isOpen || showingApplied) {
        return;
      }
      let cancelled = false;
      const timer = setTimeout(() => {
        count(draft).then(rows => {
          if (!cancelled) {
            setCounted({
              draft,
              count: rows
            });
          }
        }, () => {
          if (!cancelled) {
            setCounted({
              draft,
              count: undefined
            });
          }
        });
      }, COUNT_DELAY);
      return () => {
        cancelled = true;
        clearTimeout(timer);
      };
    };
    $[10] = count;
    $[11] = draft;
    $[12] = isOpen;
    $[13] = showingApplied;
    $[14] = t4;
  } else {
    t4 = $[14];
  }
  let t5;
  if ($[15] !== draft || $[16] !== isOpen || $[17] !== showingApplied) {
    t5 = [isOpen, draft, showingApplied];
    $[15] = draft;
    $[16] = isOpen;
    $[17] = showingApplied;
    $[18] = t5;
  } else {
    t5 = $[18];
  }
  useEffect(t4, t5);
  let t6;
  if ($[19] === Symbol.for("react.memo_cache_sentinel")) {
    t6 = () => {
      setOpen(false);
      setAnchor(null);
    };
    $[19] = t6;
  } else {
    t6 = $[19];
  }
  const close = t6;
  let t7;
  if ($[20] !== applied) {
    t7 = countFilterValues(applied);
    $[20] = applied;
    $[21] = t7;
  } else {
    t7 = $[21];
  }
  let t8;
  if ($[22] !== api.total || $[23] !== applied) {
    t8 = t9 => {
      const next = t9 === undefined ? null : t9;
      setDraft(applied);
      setCounted({
        draft: applied,
        count: api.total
      });
      setAnchor(next);
      setOpen(true);
    };
    $[22] = api.total;
    $[23] = applied;
    $[24] = t8;
  } else {
    t8 = $[24];
  }
  const t9 = showingApplied ? api.total : counted.count;
  const t10 = isOpen && !showingApplied && counted.draft !== draft;
  let t11;
  if ($[25] !== commit || $[26] !== draft) {
    t11 = presetId => {
      commit(draft, presetId);
      close();
    };
    $[25] = commit;
    $[26] = draft;
    $[27] = t11;
  } else {
    t11 = $[27];
  }
  let t12;
  if ($[28] !== commit) {
    t12 = () => {
      commit({});
      close();
    };
    $[28] = commit;
    $[29] = t12;
  } else {
    t12 = $[29];
  }
  let t13;
  if ($[30] !== anchor || $[31] !== draft || $[32] !== isOpen || $[33] !== t10 || $[34] !== t11 || $[35] !== t12 || $[36] !== t7 || $[37] !== t8 || $[38] !== t9) {
    t13 = {
      activeCount: t7,
      isOpen,
      anchor,
      open: t8,
      close,
      draft,
      setDraft,
      resultCount: t9,
      counting: t10,
      apply: t11,
      clear: t12
    };
    $[30] = anchor;
    $[31] = draft;
    $[32] = isOpen;
    $[33] = t10;
    $[34] = t11;
    $[35] = t12;
    $[36] = t7;
    $[37] = t8;
    $[38] = t9;
    $[39] = t13;
  } else {
    t13 = $[39];
  }
  return t13;
}