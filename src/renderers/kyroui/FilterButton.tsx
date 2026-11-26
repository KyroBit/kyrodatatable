import { Badge, IconButton } from '@kyrobit/kyroui'
import type { FilterColumnDef, FilterRenderers, FilterValues, PresetsApi } from '@kyrobit/datatable'
import { useFilterPanel } from '@kyrobit/datatable'
import { useDataTableContext } from './context.js'
import { DataTableFilterPopover } from './FilterMenu.js'
import { FilterIcon } from './icons.js'

export interface DataTableFilterButtonProps {
  filterColumns: FilterColumnDef[]
  presets?: PresetsApi<FilterValues>
  filterRenderers?: FilterRenderers
  onApply?: (filters: FilterValues, presetId?: string) => void
}

export function DataTableFilterButton({ filterColumns, presets, filterRenderers, onApply }: DataTableFilterButtonProps) {
  const api = useDataTableContext<unknown, string, FilterValues>()
  const panel = useFilterPanel(api, onApply)

  return (
    <>
      <Badge badgeContent={panel.activeCount} color="primary">
        <IconButton
          size="small"
          aria-label="Filters"
          aria-haspopup="dialog"
          aria-expanded={panel.isOpen}
          onClick={(e) => panel.open(e.currentTarget.closest<HTMLElement>('.search-field') ?? e.currentTarget)}
        >
          <FilterIcon fontSize="small" />
        </IconButton>
      </Badge>
      <DataTableFilterPopover panel={panel} filterColumns={filterColumns} presets={presets} filterRenderers={filterRenderers} />
    </>
  )
}
