import { useState } from 'react'
import type { DataTableApi } from './useDataTable.js'

export interface GroupPanel<Field extends string = string> {
  activeCount: number
  isOpen: boolean
  anchor: HTMLElement | null
  open(anchor?: HTMLElement | null): void
  close(): void
  draft: Field[]
  setDraft(draft: Field[]): void
  apply(): void
  clear(): void
}

type GroupSource<Field extends string> = Pick<DataTableApi<unknown, Field, unknown>, 'groupBy' | 'setGroupBy'>

export function useGroupPanel<Field extends string = string>(api: GroupSource<Field>): GroupPanel<Field> {
  const [isOpen, setOpen] = useState(false)
  const [anchor, setAnchor] = useState<HTMLElement | null>(null)
  const [draft, setDraft] = useState<Field[]>(api.groupBy)

  const close = () => {
    setOpen(false)
    setAnchor(null)
  }

  return {
    activeCount: api.groupBy.length,
    isOpen,
    anchor,
    open: (next = null) => {
      setDraft(api.groupBy)
      setAnchor(next)
      setOpen(true)
    },
    close,
    draft,
    setDraft,
    apply: () => {
      api.setGroupBy(draft)
      close()
    },
    clear: () => {
      api.setGroupBy([])
      close()
    },
  }
}
