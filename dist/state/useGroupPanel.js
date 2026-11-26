import { c as _c } from "react/compiler-runtime";
import { useState } from 'react';
export function useGroupPanel(api) {
  const $ = _c(16);
  const [isOpen, setOpen] = useState(false);
  const [anchor, setAnchor] = useState(null);
  const [draft, setDraft] = useState(api.groupBy);
  let t0;
  if ($[0] === Symbol.for("react.memo_cache_sentinel")) {
    t0 = () => {
      setOpen(false);
      setAnchor(null);
    };
    $[0] = t0;
  } else {
    t0 = $[0];
  }
  const close = t0;
  let t1;
  if ($[1] !== api.groupBy) {
    t1 = t2 => {
      const next = t2 === undefined ? null : t2;
      setDraft(api.groupBy);
      setAnchor(next);
      setOpen(true);
    };
    $[1] = api.groupBy;
    $[2] = t1;
  } else {
    t1 = $[2];
  }
  let t2;
  if ($[3] !== api || $[4] !== draft) {
    t2 = () => {
      api.setGroupBy(draft);
      close();
    };
    $[3] = api;
    $[4] = draft;
    $[5] = t2;
  } else {
    t2 = $[5];
  }
  let t3;
  if ($[6] !== api) {
    t3 = () => {
      api.setGroupBy([]);
      close();
    };
    $[6] = api;
    $[7] = t3;
  } else {
    t3 = $[7];
  }
  let t4;
  if ($[8] !== anchor || $[9] !== api.groupBy.length || $[10] !== draft || $[11] !== isOpen || $[12] !== t1 || $[13] !== t2 || $[14] !== t3) {
    t4 = {
      activeCount: api.groupBy.length,
      isOpen,
      anchor,
      open: t1,
      close,
      draft,
      setDraft,
      apply: t2,
      clear: t3
    };
    $[8] = anchor;
    $[9] = api.groupBy.length;
    $[10] = draft;
    $[11] = isOpen;
    $[12] = t1;
    $[13] = t2;
    $[14] = t3;
    $[15] = t4;
  } else {
    t4 = $[15];
  }
  return t4;
}