import { useEffect, useEffectEvent, useState } from 'react'
import { countFilterValues, filterValuesEqual } from '../filterValues.js'
import type { FilterValues } from '../types/index.js'
import type { DataTableApi } from './useDataTable.js'

const COUNT_DELAY = 250

export interface FilterPanel {
  activeCount: number
  isOpen: boolean
  anchor: HTMLElement | null
  open: (anchor?: HTMLElement | null) => void
  close: () => void
  draft: FilterValues
  setDraft: (draft: FilterValues) => void
  resultCount: number | undefined
  counting: boolean
  apply: (presetId?: string) => void
  clear: () => void
}

type FilterSource = Pick<DataTableApi<unknown, string, FilterValues>, 'filters' | 'setFilters' | 'countRows' | 'total'>

export function useFilterPanel(
  api: FilterSource,
  onApply?: (filters: FilterValues, presetId?: string) => void,
): FilterPanel {
  const commit = onApply ?? api.setFilters
  const applied = api.filters ?? {}
  const [isOpen, setOpen] = useState(false)
  const [anchor, setAnchor] = useState<HTMLElement | null>(null)
  const [draft, setDraft] = useState<FilterValues>(applied)
  const [counted, setCounted] = useState<{ draft: FilterValues; count: number | undefined }>({ draft: applied, count: api.total })
  const showingApplied = filterValuesEqual(draft, applied)

  const count = useEffectEvent((filters: FilterValues) => api.countRows(filters))

  useEffect(() => {
    if (!isOpen || showingApplied) return
    let cancelled = false
    const timer = setTimeout(() => {
      count(draft).then(
        (rows) => { if (!cancelled) setCounted({ draft, count: rows }) },
        () => { if (!cancelled) setCounted({ draft, count: undefined }) },
      )
    }, COUNT_DELAY)
    return () => {
      cancelled = true
      clearTimeout(timer)
    }
  }, [isOpen, draft, showingApplied])

  const close = () => {
    setOpen(false)
    setAnchor(null)
  }

  return {
    activeCount: countFilterValues(applied),
    isOpen,
    anchor,
    open: (next = null) => {
      setDraft(applied)
      setCounted({ draft: applied, count: api.total })
      setAnchor(next)
      setOpen(true)
    },
    close,
    draft,
    setDraft,
    resultCount: showingApplied ? api.total : counted.count,
    counting: isOpen && !showingApplied && counted.draft !== draft,
    apply: (presetId) => {
      commit(draft, presetId)
      close()
    },
    clear: () => {
      commit({})
      close()
    },
  }
}
