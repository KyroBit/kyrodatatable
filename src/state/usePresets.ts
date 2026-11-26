import { useCallback, useEffect, useMemo, useState } from 'react'
import type { FilterValues } from '../types/index.js'

export interface Preset<Filters = FilterValues> {
  id: string
  name: string
  filters: Filters
  builtIn?: boolean
}

export interface PresetsApi<Filters = FilterValues> {
  custom: Preset<Filters>[]
  all: Preset<Filters>[]
  builtIn: Preset<Filters>[]
  create: (name: string, filters: Filters) => string
  update: (id: string, name: string, filters: Filters) => void
  remove: (id: string) => void
  /** Indices into `all`. */
  reorder: (fromIndex: number, toIndex: number) => void
}

interface StoredV2<Filters> {
  v: 2
  presets: Preset<Filters>[]
}

function isPreset<Filters>(p: unknown): p is Preset<Filters> {
  return Boolean(p) && typeof (p as Preset<Filters>).id === 'string'
}

export interface PresetStorage {
  getItem: (key: string) => string | null | Promise<string | null>
  setItem: (key: string, value: string) => void | Promise<void>
}

const browserStorage = (): PresetStorage | undefined =>
  typeof localStorage === 'undefined' ? undefined : localStorage

const isPending = (value: unknown): value is Promise<string | null> =>
  typeof (value as Promise<unknown> | null)?.then === 'function'

function read(storage: PresetStorage | undefined, key: string) {
  try {
    return storage?.getItem(key) ?? null
  } catch {
    return null
  }
}

function parse<Filters>(raw: string | null, defaults: Preset<Filters>[]): Preset<Filters>[] {
  if (!raw) return [...defaults]
  try {
    const parsed = JSON.parse(raw) as unknown
    if (Array.isArray(parsed)) {
      return [...defaults, ...parsed.filter(isPreset<Filters>)]
    }
    const v2 = parsed as StoredV2<Filters>
    if (v2 && v2.v === 2 && Array.isArray(v2.presets)) {
      return v2.presets.filter(isPreset<Filters>)
    }
    return [...defaults]
  } catch {
    return [...defaults]
  }
}

function newId(): string {
  if (typeof crypto !== 'undefined' && 'randomUUID' in crypto) return crypto.randomUUID()
  return Math.random().toString(36).slice(2, 11)
}

/**
 * Named, saveable filter sets ("Favorites") for a list view — separate from
 * useDataTable on purpose, since a filter's shape is entirely yours (a list
 * of statuses, a date range, whatever your fetchRecords call understands).
 * Wire the active preset's filters into your fetchRecords closure yourself.
 */
export function usePresets<Filters = FilterValues>(
  storageKey: string,
  defaults: Preset<Filters>[] = [],
  storage: PresetStorage | undefined = browserStorage(),
): PresetsApi<Filters> {
  const key = `kyro-datatable:presets:${storageKey}`
  const [stored] = useState(() => read(storage, key))
  const [presets, setPresets] = useState<Preset<Filters>[]>(() => (isPending(stored) ? [...defaults] : parse(stored, defaults)))
  const [loaded, setLoaded] = useState(!isPending(stored))

  useEffect(() => {
    if (!isPending(stored)) return
    let live = true
    stored.then(
      (raw) => {
        if (!live) return
        setPresets(parse(raw, defaults))
        setLoaded(true)
      },
      () => { if (live) setLoaded(true) },
    )
    return () => { live = false }
  }, [stored])

  useEffect(() => {
    if (!loaded || !storage) return
    const value: StoredV2<Filters> = { v: 2, presets }
    void storage.setItem(key, JSON.stringify(value))
  }, [key, presets, loaded, storage])

  const builtIn = useMemo(() => presets.filter((p) => p.builtIn), [presets])
  const custom = useMemo(() => presets.filter((p) => !p.builtIn), [presets])

  const create = useCallback((name: string, filters: Filters) => {
    const preset: Preset<Filters> = { id: newId(), name, filters }
    setPresets((prev) => [...prev, preset])
    return preset.id
  }, [])

  const update = useCallback((id: string, name: string, filters: Filters) => {
    setPresets((prev) => prev.map((p) => (p.id === id ? { ...p, name, filters } : p)))
  }, [])

  const remove = useCallback((id: string) => {
    setPresets((prev) => prev.filter((p) => p.id !== id))
  }, [])

  const reorder = useCallback((fromIndex: number, toIndex: number) => {
    setPresets((prev) => {
      const next = [...prev]
      const [moved] = next.splice(fromIndex, 1)
      if (moved) next.splice(toIndex, 0, moved)
      return next
    })
  }, [])

  return { custom, all: presets, builtIn, create, update, remove, reorder }
}
