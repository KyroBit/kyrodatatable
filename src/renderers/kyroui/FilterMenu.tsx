import { useEffect, useEffectEvent, useMemo, useState } from 'react'
import {
  Autocomplete, Box, Button, ChipPicker, DatePicker, DateRangePicker, Divider, FormDialog, IconButton, Link, Popover, Sheet, Stack, TextField, Tooltip, Typography,
} from '@kyrobit/kyroui'
import { countFilterValues, filterValuesEqual, summarizeFilterValues, useFilterLabels } from '@kyrobit/datatable'
import { useDataTableContext } from './context.js'
import { SortableList, SortableRow } from './Sortable.js'
import type {
  FilterPanel, Preset, PresetsApi, ChoiceFilterColumnDef, FilterRenderers, FilterFieldProps, DateFilterColumnDef, DateRangeValue, FilterColumnDef, FilterOption, FilterValues, SelectFilterColumnDef, TextFilterColumnDef,
} from '@kyrobit/datatable'
import { ArrowBackIcon, CloseIcon, TrashIcon } from './icons.js'
import { ConfirmDialog } from './ConfirmDialog.js'
import { useDialogSize } from './dialogSize.js'

function ChoiceFilterField({ column, value: raw, onChange }: FilterFieldProps<ChoiceFilterColumnDef>) {
  const value = Array.isArray(raw) ? raw : []
  const multi = column.multi !== false

  return (
    <ChipPicker
      options={column.options}
      multiple={multi}
      value={multi ? value : value[0] ?? null}
      onChange={(next) => onChange(next === null ? [] : Array.isArray(next) ? next : [next])}
    />
  )
}

function SelectFilterField({ column, value: raw, onChange }: FilterFieldProps<SelectFilterColumnDef>) {
  const value = Array.isArray(raw) ? raw : typeof raw === 'string' && raw ? [raw] : []
  const multiple = column.multi !== false
  const source = column.options
  const api = useDataTableContext<unknown, string, FilterValues>()
  const labelOf = useFilterLabels(api, [column], { [column.field]: value })
  const [open, setOpen] = useState(false)
  const [query, setQuery] = useState('')
  const [found, setFound] = useState<{ id: string; label: string }[]>([])
  const [loading, setLoading] = useState(false)

  const remember = useEffectEvent((options: FilterOption[]) => api.rememberFilterLabels(column.field, options))

  const staticOptions = useMemo(
    () => (typeof source === 'function' ? undefined : source.map((option) => ({ id: option.value, label: option.label }))),
    [source],
  )

  useEffect(() => {
    if (!open || typeof source !== 'function') return
    let cancelled = false
    setLoading(true)
    const timer = setTimeout(() => {
      void source(query)
        .then((results) => {
          if (cancelled) return
          remember(results)
          setFound(results.map((option) => ({ id: option.value, label: option.label })))
        })
        .finally(() => { if (!cancelled) setLoading(false) })
    }, query ? 300 : 0)
    return () => {
      cancelled = true
      clearTimeout(timer)
    }
  }, [open, query, source])

  const selected = value.map((id) => ({ id, label: labelOf(column, id) }))

  return (
    <Autocomplete
      multiple={multiple}
      fullWidth
      options={staticOptions ?? found}
      value={multiple ? selected : selected[0] ?? null}
      onChange={(_, next) => onChange(Array.isArray(next) ? next.map((option) => option.id) : next ? [next.id] : [])}
      getOptionLabel={(option) => option.label}
      isOptionEqualToValue={(option, chosen) => option.id === chosen.id}
      filterOptions={staticOptions ? undefined : (options) => options}
      loading={loading}
      onOpen={() => setOpen(true)}
      onClose={() => {
        setOpen(false)
        setFound([])
      }}
      onInputChange={(_, next, reason) => setQuery(reason === 'input' ? next : '')}
      placeholder={`Select ${column.label.toLowerCase()}`}
    />
  )
}

function TextFilterField({ column, value: raw, onChange }: {
  column: TextFilterColumnDef
  value: FilterValues[string] | undefined
  onChange: (next: FilterValues[string]) => void
}) {
  const value = typeof raw === 'string' ? raw : ''
  return (
    <TextField
      size="small"
      fullWidth
      type={column.inputType === 'number' ? 'number' : 'text'}
      placeholder={column.placeholder ?? `Enter ${column.label.toLowerCase()}`}
      value={value}
      onChange={(e) => onChange(e.target.value)}
    />
  )
}

function DateFilterField({ column, value: raw, onChange }: {
  column: DateFilterColumnDef
  value: FilterValues[string] | undefined
  onChange: (next: FilterValues[string]) => void
}) {
  const value: DateRangeValue = raw && typeof raw === 'object' && !Array.isArray(raw) ? raw : {}

  if (!column.range) {
    return (
      <DatePicker
        size="small"
        fullWidth
        clearable
        locale="en-US"
        value={value.from ?? null}
        onChange={(next) => onChange({ from: next || undefined })}
      />
    )
  }

  return (
    <DateRangePicker
      size="small"
      fullWidth
      clearable
      locale="en-US"
      value={[value.from ?? null, value.to ?? null]}
      onChange={([from, to]) => onChange({ from: from ?? undefined, to: to ?? undefined })}
    />
  )
}

function FilterField({ column, value, onChange, renderers }: {
  column: FilterColumnDef
  value: FilterValues[string] | undefined
  onChange: (next: FilterValues[string]) => void
  renderers?: FilterRenderers
}) {
  const Custom = renderers?.[column.type]
  if (Custom) return <>{Custom({ column, value, onChange } as never)}</>

  switch (column.type) {
    case 'select': return <SelectFilterField column={column} value={value} onChange={onChange} />
    case 'choice': return <ChoiceFilterField column={column} value={value} onChange={onChange} />
    case 'text': return <TextFilterField column={column} value={value} onChange={onChange} />
    case 'date': return <DateFilterField column={column} value={value} onChange={onChange} />
  }
}

function FilterFields({ filterColumns, draft, onDraftChange, renderers }: {
  filterColumns: FilterColumnDef[]
  draft: FilterValues
  onDraftChange: (next: FilterValues) => void
  renderers?: FilterRenderers
}) {
  return filterColumns.map((column) => (
    <Box key={column.field}>
      <Typography sx={{ fontSize: 'lg', fontWeight: 600, color: 'text.primary', mt: 'md', mb: 'sm' }}>{column.label}</Typography>
      <FilterField
        column={column}
        value={draft[column.field]}
        onChange={(next) => onDraftChange({ ...draft, [column.field]: next })}
        renderers={renderers}
      />
    </Box>
  ))
}

function ClearAll({ onClick }: { onClick: () => void }) {
  return (
    <Link
      component="button"
      type="button"
      onClick={onClick}
      sx={{ background: 'none', border: 'none', p: 0, fontSize: 'md', fontWeight: 600, color: 'error.main' }}
    >
      Clear all
    </Link>
  )
}

export interface DataTableFilterPopoverProps {
  panel: Pick<FilterPanel, 'isOpen' | 'anchor' | 'close' | 'draft' | 'setDraft' | 'apply' | 'clear'>
  filterColumns: FilterColumnDef[]
  presets?: PresetsApi<FilterValues>
  filterRenderers?: FilterRenderers
}

export function DataTableFilterPopover({ panel, filterColumns, presets, filterRenderers }: DataTableFilterPopoverProps) {
  const [mode, setMode] = useState<'filter' | 'save'>('filter')
  const [name, setName] = useState('')
  const [wasOpen, setWasOpen] = useState(panel.isOpen)
  if (panel.isOpen !== wasOpen) {
    setWasOpen(panel.isOpen)
    setMode('filter')
    setName('')
  }

  const draftEmpty = countFilterValues(panel.draft) === 0

  const saveFilter = () => {
    const trimmed = name.trim()
    if (!trimmed || !presets) return
    panel.apply(presets.create(trimmed, panel.draft))
  }

  return (
    // A Popover, not KyroUI's Menu: Menu's typeahead calls preventDefault on printable keys, so the fields inside could not be typed into.
    <Popover
      anchorEl={panel.anchor}
      open={panel.isOpen}
      onClose={panel.close}
      placement="bottom-end"
      aria-label="Filters"
      sx={(theme) => ({ width: 400, maxWidth: `calc(100vw - 2 * ${theme.spacing('lg')})` })}
    >
      <Box sx={{ px: 'lg', pt: 'md', pb: 'lg' }}>
        <Stack direction="row" alignItems="center" justifyContent="space-between" sx={{ mb: 'md' }}>
          <Stack direction="row" spacing="sm" alignItems="center">
            {mode === 'save' && (
              <IconButton size="small" onClick={() => setMode('filter')} aria-label="Back">
                <ArrowBackIcon fontSize="small" />
              </IconButton>
            )}
            <Typography sx={{ fontSize: 'h5', fontWeight: 600, color: 'text.primary' }}>
              {mode === 'save' ? 'Save as view' : 'Filter'}
            </Typography>
          </Stack>
          <IconButton variant="tonal" size="small" onClick={panel.close} aria-label="Close filters">
            <CloseIcon fontSize="small" />
          </IconButton>
        </Stack>
        <Divider />

        {mode === 'filter' && (
          <>
            <FilterFields filterColumns={filterColumns} draft={panel.draft} onDraftChange={panel.setDraft} renderers={filterRenderers} />
            <Divider sx={{ mt: 'lg' }} />
            <Stack direction="row" alignItems="center" justifyContent="space-between" sx={{ mt: 'md' }}>
              <ClearAll onClick={panel.clear} />
              <Stack direction="row" spacing="sm">
                {presets && (
                  <Button variant="outlined" disabled={draftEmpty} onClick={() => setMode('save')}>
                    Save
                  </Button>
                )}
                <Button variant="contained" onClick={() => panel.apply()}>
                  Apply
                </Button>
              </Stack>
            </Stack>
          </>
        )}

        {mode === 'save' && (
          <>
            <TextField
              autoFocus
              fullWidth
              placeholder="View name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              inputProps={{ onKeyDown: (e) => { if (e.key === 'Enter') { e.preventDefault(); saveFilter() } } }}
              sx={{ mt: 'lg' }}
            />
            <Typography sx={{ fontSize: 'sm', color: 'text.secondary', mt: 'sm' }}>
              {summarizeFilterValues(panel.draft, filterColumns)}
            </Typography>
            <Stack direction="row" justifyContent="flex-end" sx={{ mt: 'lg' }}>
              <Button variant="contained" disabled={!name.trim()} onClick={saveFilter}>
                Save & apply
              </Button>
            </Stack>
          </>
        )}
      </Box>
    </Popover>
  )
}

export interface DataTableFilterSheetProps {
  panel: Pick<FilterPanel, 'isOpen' | 'close' | 'draft' | 'setDraft' | 'apply' | 'clear' | 'resultCount'>
  filterColumns: FilterColumnDef[]
  filterRenderers?: FilterRenderers
}

const showResults = (count: number | undefined) =>
  count === undefined ? 'Show results' : `Show ${count.toLocaleString()} ${count === 1 ? 'result' : 'results'}`

export function DataTableFilterSheet({ panel, filterColumns, filterRenderers }: DataTableFilterSheetProps) {
  return (
    <Sheet open={panel.isOpen} onClose={panel.close} aria-label="Filters">
      <Box sx={{ px: 'lg' }}>
        <Stack direction="row" alignItems="center" justifyContent="space-between" sx={{ pb: 'md' }}>
          <Typography sx={{ fontSize: 'h5', fontWeight: 600, color: 'text.primary' }}>Filter</Typography>
          <ClearAll onClick={panel.clear} />
        </Stack>
        <Divider />
        <FilterFields filterColumns={filterColumns} draft={panel.draft} onDraftChange={panel.setDraft} renderers={filterRenderers} />
      </Box>
      <Box sx={{ position: 'sticky', bottom: 0, px: 'lg', pt: 'lg', pb: 'lg', bgcolor: 'background.paper' }}>
        <Button variant="contained" size="large" fullWidth onClick={() => panel.apply()}>
          {showResults(panel.resultCount)}
        </Button>
      </Box>
    </Sheet>
  )
}

export interface DataTableFilterMenuProps {
  anchorEl: HTMLElement | null
  onClose: () => void
  filterColumns: FilterColumnDef[]
  draft: FilterValues
  onDraftChange: (next: FilterValues) => void
  onApply: (filters: FilterValues, presetId?: string) => void
  presets?: PresetsApi<FilterValues>
  filterRenderers?: FilterRenderers
}

export function DataTableFilterMenu({ anchorEl, onClose, draft, onDraftChange, onApply, ...rest }: DataTableFilterMenuProps) {
  const panel = {
    isOpen: Boolean(anchorEl),
    anchor: anchorEl,
    close: onClose,
    draft,
    setDraft: onDraftChange,
    apply: (presetId?: string) => {
      onApply(draft, presetId)
      onClose()
    },
    clear: () => {
      onApply({})
      onClose()
    },
  }
  return <DataTableFilterPopover panel={panel} {...rest} />
}

export interface ManageViewsDialogProps {
  open: boolean
  onClose: () => void
  presets: PresetsApi<FilterValues>
  filterColumns: FilterColumnDef[]
}

export function ManageViewsDialog({ open, onClose, presets, filterColumns }: ManageViewsDialogProps) {
  const size = useDialogSize()
  const [editingId, setEditingId] = useState<string | null>(null)
  const [editName, setEditName] = useState('')
  const [editFilters, setEditFilters] = useState<FilterValues>({})


  const editing = editingId ? presets.all.find((p) => p.id === editingId) : null

  const close = () => {
    setEditingId(null)
    onClose()
  }

  const startEdit = (id: string) => {
    const preset = presets.all.find((p) => p.id === id)
    if (!preset) return
    setEditName(preset.name)
    setEditFilters(preset.filters)
    setEditingId(id)
  }

  const commitEdit = () => {
    const trimmed = editName.trim()
    if (!editingId || !trimmed) return
    presets.update(editingId, trimmed, editFilters)
    setEditingId(null)
  }

  const isEditDirty = Boolean(
    editing && (editName.trim() !== editing.name || !filterValuesEqual(editFilters, editing.filters)),
  )
  const [confirmDiscardOpen, setConfirmDiscardOpen] = useState(false)
  const [pendingDelete, setPendingDelete] = useState<Preset<FilterValues> | null>(null)

  const discardEdit = () => {
    if (isEditDirty) { setConfirmDiscardOpen(true); return }
    setEditingId(null)
  }


  return (
    <>
      <FormDialog
        open={open}
        onClose={close}
        title={editing ? 'Edit view' : 'Views'}
        {...size}
        {...(editing
          ? { onSubmit: commitEdit, submitLabel: 'Save', submitDisabled: !editName.trim(), onCancel: discardEdit, cancelLabel: 'Discard' }
          : { actions: <Button variant="contained" onClick={close}>Done</Button> })}
      >
        {editing ? (
          <Box>
            <Typography sx={{ fontSize: 'lg', fontWeight: 600, color: 'text.primary', mb: 'sm' }}>Name</Typography>
            <TextField
              autoFocus
              fullWidth
              placeholder="View name"
              value={editName}
              onChange={(e) => setEditName(e.target.value)}
              inputProps={{ onKeyDown: (e) => { if (e.key === 'Enter') { e.preventDefault(); commitEdit() } } }}
            />
            {filterColumns.map((column) => (
              <Box key={column.field}>
                <Typography sx={{ fontSize: 'lg', fontWeight: 600, color: 'text.primary', mt: 'lg', mb: 'sm' }}>{column.label}</Typography>
                <FilterField
                  column={column}
                  value={editFilters[column.field]}
                  onChange={(next) => setEditFilters({ ...editFilters, [column.field]: next })}
                />
              </Box>
            ))}
          </Box>
        ) : (
          <Stack spacing="xs" sx={{ maxHeight: 380, overflowY: 'auto' }}>
              <SortableList ids={presets.all.map((p) => p.id)} onMove={presets.reorder}>
                  {presets.all.map((p) => (
                    <SortableRow key={p.id} id={p.id} onClick={() => startEdit(p.id)}>
                      <Box sx={{ flex: 1, minWidth: 0 }}>
                        <Typography noWrap sx={{ fontSize: 'lg', fontWeight: 600, color: 'text.primary' }}>{p.name}</Typography>
                        <Typography noWrap sx={{ fontSize: 'sm', color: 'text.secondary' }}>
                          {summarizeFilterValues(p.filters, filterColumns)}
                        </Typography>
                      </Box>
                      <Stack direction="row" spacing="xs" onClick={(e) => e.stopPropagation()}>
                        <Tooltip title="Delete">
                          <IconButton size="small" color="error" aria-label={`Delete ${p.name}`} onClick={() => setPendingDelete(p)}>
                            <TrashIcon fontSize="small" />
                          </IconButton>
                        </Tooltip>
                      </Stack>
                    </SortableRow>
                  ))}
              </SortableList>
          </Stack>
        )}
      </FormDialog>

      <ConfirmDialog
        open={Boolean(pendingDelete)}
        title="Delete this view?"
        description={`"${pendingDelete?.name}" will be removed for good.`}
        confirmLabel="Delete"
        confirmColor="error"
        onCancel={() => setPendingDelete(null)}
        onConfirm={() => {
          if (pendingDelete) presets.remove(pendingDelete.id)
          setPendingDelete(null)
        }}
      />

      <ConfirmDialog
        open={confirmDiscardOpen}
        title="Discard your changes?"
        description="Your edits to this view haven't been saved."
        confirmLabel="Discard"
        cancelLabel="Keep editing"
        confirmColor="error"
        onCancel={() => setConfirmDiscardOpen(false)}
        onConfirm={() => { setConfirmDiscardOpen(false); setEditingId(null) }}
      />
    </>
  )
}
