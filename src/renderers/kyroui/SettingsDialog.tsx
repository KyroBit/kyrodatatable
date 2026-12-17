import { Box, FormDialog, Stack, Switch, Typography } from '@kyrobit/kyroui'
import { ChevronRightIcon } from './icons.js'
import { useDataTableContext } from './context.js'
import { useDialogSize } from './dialogSize.js'

export interface DataTableSettingsDialogProps {
  open: boolean
  onClose: () => void
  onManageViews?: () => void
}

function SectionLabel({ children }: { children: string }) {
  return (
    <Typography sx={{ fontSize: 13, fontWeight: 600, color: 'text.secondary', mb: 1 }}>
      {children}
    </Typography>
  )
}

function Group({ children }: { children: React.ReactNode }) {
  return (
    <Box sx={{ borderRadius: 1.5, overflow: 'hidden', bgcolor: 'grey.50' }}>
      {children}
    </Box>
  )
}

function Row({
  title,
  description,
  control,
  onClick,
}: {
  title: string
  description?: string
  control?: React.ReactNode
  onClick?: () => void
}) {
  return (
    <Stack
      direction="row"
      onClick={onClick}
      sx={(theme) => ({
        alignItems: 'center',
        gap: 2,
        px: 2,
        py: 1.5,
        cursor: onClick ? 'pointer' : 'default',
        '& + &': { boxShadow: `inset 0 1px 0 ${theme.vars.palette.divider}` },
        '&:hover': onClick ? { bgcolor: 'action.hover' } : undefined,
      })}
    >
      <Box sx={{ flex: 1, minWidth: 0 }}>
        <Typography sx={{ fontSize: 14 }}>{title}</Typography>
        {description && (
          <Typography sx={{ fontSize: 13, color: 'text.secondary' }}>{description}</Typography>
        )}
      </Box>
      {control}
    </Stack>
  )
}

export function DataTableSettingsDialog({
  open,
  onClose,
  onManageViews,
}: DataTableSettingsDialogProps) {
  const api = useDataTableContext()
  const lastVisible = api.visibleColumns.length === 1
  const size = useDialogSize()

  return (
    <FormDialog open={open} onClose={onClose} title="Settings" {...size}>
      <Box>
        <SectionLabel>Columns</SectionLabel>
        <Group>
          {api.columns.map((column) => {
            const visible = !api.hiddenColumns.includes(column.field)
            return (
              <Row
                key={column.field}
                title={column.headerName}
                control={
                  <Switch
                    checked={visible}
                    // A table with no columns left has nothing to show, so the last one stays.
                    disabled={visible && lastVisible}
                    onChange={(_, checked) => api.setColumnHidden(column.field, !checked)}
                    aria-label={column.headerName}
                  />
                }
              />
            )
          })}
        </Group>

        {onManageViews && (
          <Box sx={{ mt: 3 }}>
            <SectionLabel>Views</SectionLabel>
            <Group>
              <Row
                title="Manage views"
                description="Rename, reorder or delete your saved views"
                onClick={onManageViews}
                control={<ChevronRightIcon sx={{ color: 'text.disabled' }} />}
              />
            </Group>
          </Box>
        )}
      </Box>
    </FormDialog>
  )
}
