import { useState } from 'react'
import { arrayMove } from '@dnd-kit/sortable'
import { Box, Button, Chip, Divider, IconButton, Popover, Sheet, Stack, Typography } from '@kyrobit/kyroui'
import { useGroupPanel, type GroupPanel } from '@kyrobit/datatable'
import { useDataTableContext } from './context.js'
import { SortableList, SortableRow } from './Sortable.js'
import { CloseIcon, ExpandMoreIcon, GroupIcon } from './icons.js'

type GroupPanelView = Pick<GroupPanel, 'isOpen' | 'close' | 'draft' | 'setDraft' | 'apply'>

export interface DataTableGroupFieldsProps {
  panel: Pick<GroupPanel, 'draft' | 'setDraft'>
}

export function DataTableGroupFields({ panel }: DataTableGroupFieldsProps) {
  const api = useDataTableContext()
  const { draft, setDraft } = panel
  const columns = api.groupByColumns ?? []
  const unused = columns.filter((c) => !draft.includes(c.field))
  const labelOf = (field: string) => columns.find((c) => c.field === field)?.label ?? field

  return (
    <>
      <Box sx={{ mt: 1 }}>
        {draft.length === 0 && (
          <Typography sx={{ fontSize: 13, color: 'text.secondary', px: 1, py: 1.5 }}>Not grouped</Typography>
        )}
        <SortableList ids={draft} onMove={(from, to) => setDraft(arrayMove(draft, from, to))}>
          {draft.map((field) => (
            <SortableRow key={field} id={field}>
              <Typography noWrap sx={{ flex: 1, fontSize: 14, fontWeight: 500, color: 'text.primary' }}>{labelOf(field)}</Typography>
              <IconButton size="small" onClick={() => setDraft(draft.filter((f) => f !== field))} aria-label={`Remove ${labelOf(field)}`}>
                <CloseIcon fontSize="small" />
              </IconButton>
            </SortableRow>
          ))}
        </SortableList>
      </Box>
      {unused.length > 0 && (
        <Stack direction="row" role="group" aria-label="Add a level" sx={{ flexWrap: 'wrap', gap: 0.5, mt: 1 }}>
          {unused.map((c) => (
            <Chip
              key={c.field}
              label={c.label}
              onClick={() => setDraft([...draft, c.field])}
              sx={{
                borderRadius: 0.75,
                fontSize: 13,
                '&': { bgcolor: 'action.hover' },
                '&:hover': { bgcolor: 'action.selected' },
              }}
            />
          ))}
        </Stack>
      )}
    </>
  )
}

const changedFrom = (draft: string[], levels: string[]) =>
  draft.length !== levels.length || draft.some((field, i) => field !== levels[i])

export interface DataTableGroupPopoverProps {
  panel: GroupPanelView & Pick<GroupPanel, 'anchor'>
}

export function DataTableGroupPopover({ panel }: DataTableGroupPopoverProps) {
  const api = useDataTableContext()

  return (
    <Popover
      anchorEl={panel.anchor}
      open={panel.isOpen}
      onClose={panel.close}
      anchorOrigin={{ vertical: 'bottom', horizontal: 'left' }}
      transformOrigin={{ vertical: 'top', horizontal: 'left' }}
      aria-label="Group rows"
      sx={(theme) => ({ width: 320, maxWidth: `calc(100vw - 2 * ${theme.spacing(2)})` })}
    >
      <Box sx={{ px: 2, pt: 1.5, pb: 2 }}>
        <Stack direction="row" sx={{ alignItems: 'center', justifyContent: 'space-between', mb: 1.5 }}>
          <Typography sx={{ fontSize: 17, fontWeight: 600, color: 'text.primary' }}>Group</Typography>
          <IconButton sx={{ backgroundColor: 'grey.50' }} size="small" onClick={panel.close} aria-label="Close grouping">
            <CloseIcon fontSize="small" />
          </IconButton>
        </Stack>
        <Divider />
        <DataTableGroupFields panel={panel} />
        <Divider sx={{ mt: 1.5 }} />
        <Stack direction="row" sx={{ alignItems: 'center', justifyContent: 'space-between', mt: 1.5 }}>
          <Button variant="text" disabled={panel.draft.length === 0} onClick={() => panel.setDraft([])}>Clear</Button>
          <Button variant="contained" disabled={!changedFrom(panel.draft, api.groupBy)} onClick={panel.apply}>
            Apply
          </Button>
        </Stack>
      </Box>
    </Popover>
  )
}

export interface DataTableGroupSheetProps {
  panel: GroupPanelView
}

export function DataTableGroupSheet({ panel }: DataTableGroupSheetProps) {
  const api = useDataTableContext()

  return (
    <Sheet open={panel.isOpen} onClose={panel.close} aria-label="Group rows">
      <Box sx={{ px: 2 }}>
        <Stack direction="row" sx={{ alignItems: 'center', justifyContent: 'space-between', pb: 1.5 }}>
          <Typography sx={{ fontSize: 17, fontWeight: 600, color: 'text.primary' }}>Group</Typography>
          <Button variant="text" disabled={panel.draft.length === 0} onClick={() => panel.setDraft([])}>Clear</Button>
        </Stack>
        <Divider />
        <DataTableGroupFields panel={panel} />
      </Box>
      <Box sx={{ position: 'sticky', bottom: 0, px: 2, pt: 2, pb: 2, bgcolor: 'background.paper' }}>
        <Button variant="contained" size="large" fullWidth disabled={!changedFrom(panel.draft, api.groupBy)} onClick={panel.apply}>
          Apply
        </Button>
      </Box>
    </Sheet>
  )
}

export interface DataTableGroupPanelProps {
  anchor: HTMLElement | null
  onClose: () => void
}

export function DataTableGroupPanel({ anchor, onClose }: DataTableGroupPanelProps) {
  const api = useDataTableContext()
  const [draft, setDraft] = useState<string[]>([])
  const [openedFor, setOpenedFor] = useState<HTMLElement | null>(null)
  if (anchor !== openedFor) {
    setOpenedFor(anchor)
    if (anchor) setDraft(api.groupBy)
  }
  const panel = {
    isOpen: Boolean(anchor),
    anchor,
    close: onClose,
    draft,
    setDraft,
    apply: () => {
      api.setGroupBy(draft)
      onClose()
    },
  }
  return <DataTableGroupPopover panel={panel} />
}

export function DataTableGroupMenu() {
  const api = useDataTableContext()
  const panel = useGroupPanel(api)
  const levels = api.groupBy
  const labelOf = (field: string) => api.groupByColumns?.find((c) => c.field === field)?.label ?? field
  const label = levels.length === 0 ? 'Group' : `Group: ${labelOf(levels[0]!)}${levels.length > 1 ? ` +${levels.length - 1}` : ''}`

  return (
    <>
      <Button
        variant="outlined"
        startIcon={<GroupIcon />}
        endIcon={<ExpandMoreIcon />}
        aria-haspopup="dialog"
        aria-expanded={panel.isOpen}
        onClick={(e) => panel.open(e.currentTarget)}
      >
        {label}
      </Button>
      <DataTableGroupPopover panel={panel} />
    </>
  )
}
