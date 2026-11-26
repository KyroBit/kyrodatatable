import { c as _c } from "react/compiler-runtime";
import { useCallback, useEffect, useMemo, useState } from 'react';
function isPreset(p) {
  return Boolean(p) && typeof p.id === 'string';
}
const browserStorage = () => typeof localStorage === 'undefined' ? undefined : localStorage;
const isPending = value => typeof value?.then === 'function';
function read(storage, key) {
  try {
    return storage?.getItem(key) ?? null;
  } catch {
    return null;
  }
}
function parse(raw, defaults) {
  if (!raw) return [...defaults];
  try {
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed)) {
      return [...defaults, ...parsed.filter(isPreset)];
    }
    const v2 = parsed;
    if (v2 && v2.v === 2 && Array.isArray(v2.presets)) {
      return v2.presets.filter(isPreset);
    }
    return [...defaults];
  } catch {
    return [...defaults];
  }
}
function newId() {
  if (typeof crypto !== 'undefined' && 'randomUUID' in crypto) return crypto.randomUUID();
  return Math.random().toString(36).slice(2, 11);
}

/**
 * Named, saveable filter sets ("Favorites") for a list view — separate from
 * useDataTable on purpose, since a filter's shape is entirely yours (a list
 * of statuses, a date range, whatever your fetchRecords call understands).
 * Wire the active preset's filters into your fetchRecords closure yourself.
 */
export function usePresets(storageKey, t0, t1) {
  const $ = _c(35);
  let t2;
  if ($[0] !== t0) {
    t2 = t0 === undefined ? [] : t0;
    $[0] = t0;
    $[1] = t2;
  } else {
    t2 = $[1];
  }
  const defaults = t2;
  let t3;
  if ($[2] !== t1) {
    t3 = t1 === undefined ? browserStorage() : t1;
    $[2] = t1;
    $[3] = t3;
  } else {
    t3 = $[3];
  }
  const storage = t3;
  const key = `kyro-datatable:presets:${storageKey}`;
  let t4;
  if ($[4] !== key || $[5] !== storage) {
    t4 = () => read(storage, key);
    $[4] = key;
    $[5] = storage;
    $[6] = t4;
  } else {
    t4 = $[6];
  }
  const [stored] = useState(t4);
  let t5;
  if ($[7] !== defaults || $[8] !== stored) {
    t5 = () => isPending(stored) ? [...defaults] : parse(stored, defaults);
    $[7] = defaults;
    $[8] = stored;
    $[9] = t5;
  } else {
    t5 = $[9];
  }
  const [presets, setPresets] = useState(t5);
  let t6;
  if ($[10] !== stored) {
    t6 = isPending(stored);
    $[10] = stored;
    $[11] = t6;
  } else {
    t6 = $[11];
  }
  const [loaded, setLoaded] = useState(!t6);
  let t7;
  if ($[12] !== defaults || $[13] !== stored) {
    t7 = () => {
      if (!isPending(stored)) {
        return;
      }
      let live = true;
      stored.then(raw => {
        if (!live) {
          return;
        }
        setPresets(parse(raw, defaults));
        setLoaded(true);
      }, () => {
        if (live) {
          setLoaded(true);
        }
      });
      return () => {
        live = false;
      };
    };
    $[12] = defaults;
    $[13] = stored;
    $[14] = t7;
  } else {
    t7 = $[14];
  }
  let t8;
  if ($[15] !== stored) {
    t8 = [stored];
    $[15] = stored;
    $[16] = t8;
  } else {
    t8 = $[16];
  }
  useEffect(t7, t8);
  let t10;
  let t9;
  if ($[17] !== key || $[18] !== loaded || $[19] !== presets || $[20] !== storage) {
    t9 = () => {
      if (!loaded || !storage) {
        return;
      }
      const value = {
        v: 2,
        presets
      };
      storage.setItem(key, JSON.stringify(value));
    };
    t10 = [key, presets, loaded, storage];
    $[17] = key;
    $[18] = loaded;
    $[19] = presets;
    $[20] = storage;
    $[21] = t10;
    $[22] = t9;
  } else {
    t10 = $[21];
    t9 = $[22];
  }
  useEffect(t9, t10);
  let t11;
  if ($[23] !== presets) {
    t11 = presets.filter(_temp);
    $[23] = presets;
    $[24] = t11;
  } else {
    t11 = $[24];
  }
  const builtIn = t11;
  let t12;
  if ($[25] !== presets) {
    t12 = presets.filter(_temp2);
    $[25] = presets;
    $[26] = t12;
  } else {
    t12 = $[26];
  }
  const custom = t12;
  let t13;
  if ($[27] === Symbol.for("react.memo_cache_sentinel")) {
    t13 = (name, filters) => {
      const preset = {
        id: newId(),
        name,
        filters
      };
      setPresets(prev => [...prev, preset]);
      return preset.id;
    };
    $[27] = t13;
  } else {
    t13 = $[27];
  }
  const create = t13;
  let t14;
  if ($[28] === Symbol.for("react.memo_cache_sentinel")) {
    t14 = (id, name_0, filters_0) => {
      setPresets(prev_0 => prev_0.map(p_1 => p_1.id === id ? {
        ...p_1,
        name: name_0,
        filters: filters_0
      } : p_1));
    };
    $[28] = t14;
  } else {
    t14 = $[28];
  }
  const update = t14;
  let t15;
  if ($[29] === Symbol.for("react.memo_cache_sentinel")) {
    t15 = id_0 => {
      setPresets(prev_1 => prev_1.filter(p_2 => p_2.id !== id_0));
    };
    $[29] = t15;
  } else {
    t15 = $[29];
  }
  const remove = t15;
  let t16;
  if ($[30] === Symbol.for("react.memo_cache_sentinel")) {
    t16 = (fromIndex, toIndex) => {
      setPresets(prev_2 => {
        const next = [...prev_2];
        const [moved] = next.splice(fromIndex, 1);
        if (moved) {
          next.splice(toIndex, 0, moved);
        }
        return next;
      });
    };
    $[30] = t16;
  } else {
    t16 = $[30];
  }
  const reorder = t16;
  let t17;
  if ($[31] !== builtIn || $[32] !== custom || $[33] !== presets) {
    t17 = {
      custom,
      all: presets,
      builtIn,
      create,
      update,
      remove,
      reorder
    };
    $[31] = builtIn;
    $[32] = custom;
    $[33] = presets;
    $[34] = t17;
  } else {
    t17 = $[34];
  }
  return t17;
}
function _temp2(p_0) {
  return !p_0.builtIn;
}
function _temp(p) {
  return p.builtIn;
}