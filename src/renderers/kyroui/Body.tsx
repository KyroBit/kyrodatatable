import { memo, useEffect, useLayoutEffect, useRef, useState, type FocusEvent, type KeyboardEvent, type MouseEvent, type PointerEvent, type ReactNode, type RefObject, type SyntheticEvent } from 'react'
import { measureElement, useVirtualizer, useWindowVirtualizer, type Rect, type VirtualItem, type Virtualizer } from '@tanstack/react-virtual'
import {
  Box, Button, Card, Checkbox, IconButton, List, ListItem, ListItemButton, ListItemText, Skeleton, SvgIcon, Table, TableBody,
  TableCell, TableContainer, TableHead, TableRow, Typography, useTheme,
} from '@kyrobit/kyroui'
import { useDataTableContext, useDrillTrail, useSelectMode } from './context.js'
import { ChevronLeftIcon, ChevronRightIcon, ExpandMoreIcon } from './icons.js'
import { countFilterValues } from '@kyrobit/datatable'
import type { DataTableApi, FilterValues, SortDirection } from '@kyrobit/datatable'

/**
 * Stacked up/down triangles — the "double arrow" sort indicator modern apps
 * use. Both grey when the column is unsorted; the active direction darkens.
 */
function SortChevron({ points, active }: { points: string; active: boolean }) {
  return (
    <SvgIcon
      width={11}
      height={7}
      viewBox="0 0 24 14"
      sx={(theme) => ({
        display: 'block',
        fill: 'none',
        color: active ? 'text.primary' : 'text.disabled',
        transition: theme.transitions.create('color', { duration: theme.transitions.duration.shortest }),
      })}
    >
      <path
        d={points}
        stroke="currentColor"
        strokeWidth={2.5}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </SvgIcon>
  )
}

function SortArrows({ direction }: { direction: SortDirection | null }) {
  return (
    <Box
      component="span"
      className="KyroTable-sortArrows"
      sx={{ display: 'inline-flex', flexDirection: 'column', ml: 0.5, flex: 'none' }}
    >
      <SortChevron points="M5 9.5 L12 3.5 L19 9.5" active={direction === 'asc'} />
      <SortChevron points="M5 4.5 L12 10.5 L19 4.5" active={direction === 'desc'} />
    </Box>
  )
}

/**
 * Compact inline pager shown at the right edge of an expanded group's header
 * row — each group paginates independently (`api.setGroupPage`).
 */
function GroupPager({ groupId, api }: { groupId: string; api: DataTableApi<unknown, string, undefined> }) {
  const pagination = api.groupPagination(groupId)
  const total = api.groupTotal(groupId)
  if (total <= 0) return null

  const from = (pagination.page - 1) * pagination.pageSize + 1
  const to = Math.min(pagination.page * pagination.pageSize, total)

  return (
    <Box
      className="KyroTable-groupPager"
      onClick={(e: MouseEvent<HTMLElement>) => e.stopPropagation()}
      sx={{ display: 'flex', alignItems: 'center', gap: 0.5, flex: 'none' }}
    >
      <Typography component="span" sx={{ fontSize: 12, color: 'text.secondary', fontVariantNumeric: 'tabular-nums', mr: 0.5 }}>
        {from}–{to} of {total}
      </Typography>
      <IconButton
        size="small"
        disabled={pagination.page <= 1}
        onClick={() => api.setGroupPage(groupId, pagination.page - 1)}
        aria-label="Previous page"
      >
        <ChevronLeftIcon fontSize="small" />
      </IconButton>
      <IconButton
        size="small"
        disabled={to >= total}
        onClick={() => api.setGroupPage(groupId, pagination.page + 1)}
        aria-label="Next page"
      >
        <ChevronRightIcon fontSize="small" />
      </IconButton>
    </Box>
  )
}

const SKELETON_ROWS = 10
const ESTIMATED_ROW_HEIGHT = 41
const OVERSCAN = 10
const PREFETCH_SCREENS = 3
const ROW_INTENT_DELAY = 80
const HOLD_DELAY = 500
const HOLD_SLOP = 10

interface View {
  top: number
  rect: Rect
  rows: VirtualItem[]
  margin: number
}

interface Snapshot {
  rows: VirtualItem[]
  margin: number
  top?: number
}

type Scroller = HTMLElement | Window

type Windowing = Pick<Virtualizer<Scroller, Element>, 'takeSnapshot' | 'getVirtualItems' | 'getTotalSize' | 'measureElement' | 'isScrolling' | 'scrollOffset'>

const views = new Map<string, View>()

const scrollParentOf = (node: HTMLElement): Scroller => {
  for (let el = node.parentElement; el && el !== document.body && el !== document.documentElement; el = el.parentElement) {
    if (/auto|scroll|overlay/.test(getComputedStyle(el).overflowY)) return el
  }
  return window
}

const offsetOf = (scroller: Scroller) => (scroller instanceof Window ? scroller.scrollY : scroller.scrollTop)

const rectOf = (scroller: Scroller): Rect =>
  scroller instanceof Window
    ? { width: scroller.innerWidth, height: scroller.innerHeight }
    : { width: scroller.clientWidth, height: scroller.clientHeight }

const marginOf = (node: HTMLElement, scroller: Scroller) =>
  node.getBoundingClientRect().top + offsetOf(scroller) -
  (scroller instanceof Window ? 0 : scroller.getBoundingClientRect().top + scroller.clientTop)

export interface DataTableBodyProps<Row> {
  onRowClick?: (row: Row) => void
  onRowIntent?: (row: Row) => void
  /** Shown in place of the table when there are no records at all. */
  emptyMessage?: ReactNode
  /** Shown in place of the table when a search or filter matches nothing. */
  noResultsMessage?: ReactNode
  /** Shown in place of the table when the fetch fails. Defaults to a message with a retry button. */
  errorMessage?: ReactNode
  /** Renders a leading checkbox column wired to `api.selection`. */
  selectable?: boolean
  /** Keeps the header row visible while rows scroll inside the container. Default `true`. */
  stickyHeader?: boolean
  /** Extra class name(s) per data row. */
  rowClass?: (row: Row) => string
  /** Scrolls rows inside a bounded box and loads the next page near its end, in place of page controls. */
  infiniteScroll?: boolean
  pageScroll?: boolean
  restoreScroll?: boolean
  stickyTop?: string
  renderListItem?: (row: Row) => ReactNode
  listVariant?: 'plain' | 'cards'
  variant?: 'auto' | 'list'
}

/** The table itself: sortable headers, rows, and — for grouped items — an expandable header row. Reads `api.visibleItems`, so grouped and flat modes share one render path instead of two. */
export function DataTableBody<Row>({
  onRowClick,
  onRowIntent,
  emptyMessage = 'No records found.',
  noResultsMessage = 'No records match your search.',
  errorMessage,
  selectable = false,
  stickyHeader = true,
  rowClass,
  infiniteScroll = false,
  pageScroll = false,
  restoreScroll = true,
  stickyTop,
  renderListItem,
  listVariant = 'plain',
  variant = 'auto',
}: DataTableBodyProps<Row>) {
  const api = useDataTableContext<Row>()
  const fetching = api.loading || api.groupsLoading
  const hasExplicitWidths = api.visibleColumns.some((col) => col.width)
  const containerRef = useRef<HTMLDivElement>(null)
  const [scroller, setScroller] = useState<Scroller | null>(null)
  const [rowHeight, setRowHeight] = useState(0)
  const columnsKey = api.visibleColumns.map((col) => col.field).join('|')
  const [locked, setLocked] = useState<{ key: string; widths: string[] } | null>(null)
  const lockedWidths = locked?.key === columnsKey ? locked.widths : null
  const snapshot = useRef<() => Snapshot>(() => ({ rows: [], margin: 0 }))
  const placed = useRef<string>(null)
  const narrowBelow = useTheme().breakpoints.values.sm
  const [narrow, setNarrow] = useState(false)
  const watchWidth = variant === 'auto'
  const list = renderListItem !== undefined && (variant === 'list' || narrow)
  const sideways = narrow && !list
  const cards = list && listVariant === 'cards'
  const drilling = list && api.groupBy.length > 0
  const groupsKey = api.groupBy.join('|')
  const [trailState, setTrailState] = useDrillTrail()
  const stored = drilling && trailState.key === groupsKey ? trailState.ids : []
  const shownGroups = new Set(api.visibleItems.flatMap((item) => (item.type === 'group' ? [item.id] : [])))
  const reachable = stored.findIndex((id) => !shownGroups.has(id))
  const trail = reachable === -1 ? stored : stored.slice(0, reachable)
  const setTrail = (ids: string[]) => setTrailState({ key: groupsKey, ids })
  const drilled = trail.at(-1)
  const viewKey = api.cacheKey === undefined || !restoreScroll ? null : `${api.listKey}${drilled ?? ''}`
  const view = viewKey === null ? undefined : views.get(viewKey)
  const closedOnTrail = trail.find((id) => !api.isGroupExpanded(id))

  useEffect(() => {
    if (closedOnTrail !== undefined) api.toggleGroup(closedOnTrail)
  }, [closedOnTrail])
  const drilledGroup = api.visibleItems.find((item) => item.type === 'group' && item.id === drilled)
  const items = !drilling
    ? api.visibleItems
    : api.visibleItems.filter((item) =>
        drilled === undefined
          ? item.type === 'group' && item.depth === 0
          : item.type === 'group'
            ? item.depth === trail.length && item.id.startsWith(drilled.slice(0, -1))
            : item.type === 'group-row' && item.groupId === drilled,
      )
  const empty = items.length === 0 && !fetching && drilled === undefined
  const skeletonShape: SkeletonShape = cards ? 'cards' : list ? 'list' : 'table'
  const more = drilled === undefined
    ? { has: api.hasMore, load: api.loadMore, loading: api.loadingMore }
    : { has: api.groupHasMore(drilled), load: () => api.loadMoreInGroup(drilled), loading: api.groupLoading(drilled) }
  const navigating = drilling && items.length > 0 && items.every((item) => item.type === 'group')
  const drillInto = (id: string) => {
    if (!api.isGroupExpanded(id)) api.toggleGroup(id)
    setTrail([...trail, id])
  }
  const holding = list && selectable
  const [selectMode, setSelectMode] = useSelectMode()
  const selecting = holding && selectMode
  const checkboxes = selectable && !list
  const colSpan = api.visibleColumns.length + (checkboxes ? 1 : 0)
  const [events] = useState(rowEvents<Row>)

  useLayoutEffect(() => {
    events.sync({ api, selecting, setSelectMode, onRowClick, onRowIntent })
  })

  useEffect(() => events.dispose, [events])

  const look: RowLook<Row> = {
    list,
    cards,
    checkboxes,
    selectable,
    colSpan,
    holding,
    clickable: Boolean(onRowClick) || selecting,
    intent: Boolean(onRowIntent),
    columns: api.visibleColumns,
    rowClass,
    renderListItem,
    events,
  }

  useLayoutEffect(() => {
    const container = containerRef.current
    if (!container || !watchWidth) return
    setNarrow(container.clientWidth < narrowBelow)
    const observer = new ResizeObserver(([entry]) => setNarrow(entry!.contentRect.width < narrowBelow))
    observer.observe(container)
    return () => observer.disconnect()
  }, [empty, watchWidth, narrowBelow])

  useLayoutEffect(() => {
    const container = containerRef.current
    if (!container) return
    const next = pageScroll ? scrollParentOf(container) : container
    if (next !== scroller) setScroller(next)
  })

  useLayoutEffect(() => {
    const container = containerRef.current
    if (!container) return
    const target = pageScroll ? scrollParentOf(container) : container
    const place = `${api.listKey}\n${groupsKey}\n${drilled ?? ''}`
    if (placed.current !== place) {
      placed.current = place
      const edge = target instanceof Window ? 0 : target.getBoundingClientRect().top
      const pin = container.querySelector('thead th')?.getBoundingClientRect().top ?? edge
      const passed = container.getBoundingClientRect().top < Math.max(edge, pin) - 1
      if (view) target.scrollTo({ top: view.top, behavior: 'instant' })
      else if (!pageScroll) container.scrollTop = 0
      else if (passed) container.scrollIntoView({ block: 'start', behavior: 'instant' })
    }
    return () => {
      if (viewKey === null) return
      const saved = snapshot.current()
      views.set(viewKey, { ...saved, top: saved.top ?? offsetOf(target), rect: rectOf(target) })
    }
  }, [api.listKey, groupsKey, drilled])

  useLayoutEffect(() => {
    const container = containerRef.current
    if (!container) return
    if (list || sideways || hasExplicitWidths || lockedWidths || !container.querySelector('tbody tr[data-row]')) return
    const table = container.querySelector('table')!.getBoundingClientRect().width
    const cells = Array.from(container.querySelectorAll('thead th')).slice(checkboxes ? 1 : 0)
    setLocked({
      key: columnsKey,
      widths: cells.map((cell) => `${(cell.getBoundingClientRect().width / table) * 100}%`),
    })
  })

  const fixedWidths = hasExplicitWidths || lockedWidths !== null
  const estimate = rowHeight || ESTIMATED_ROW_HEIGHT

  // An empty message describes a finished result, so it never stands in for one still loading:
  // a list with rows keeps them while the next page arrives, an empty one shows placeholders.
  if (empty) {
    const filtered = Boolean(api.search) || countFilterValues((api.filters ?? {}) as FilterValues) > 0
    const message = api.error
      ? (errorMessage ?? (
          <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 1.5, py: 3 }}>
            <Typography sx={{ color: 'text.secondary' }}>These records could not be loaded.</Typography>
            <Button variant="outlined" onClick={() => api.refetch()}>Try again</Button>
          </Box>
        ))
      : filtered ? noResultsMessage : emptyMessage

    return (
      <Box className="KyroTable-empty" sx={{ flex: 1, py: 3 }}>
        {typeof message === 'string'
          ? <Typography sx={{ color: 'text.secondary', textAlign: 'center', py: 3 }}>{message}</Typography>
          : message}
      </Box>
    )
  }

  const renderItem = (index: number, measure?: (row: HTMLTableRowElement | null) => void) => {
    const item = items[index]!
    const measured = measure ? { 'data-index': index, ref: measure } : {}
    if (item.type === 'group') {
      return (
        <TableRow
          key={`group-${item.id}`}
          data-row=""
          {...measured}
          className="KyroTable-groupRow"
          onClick={() => api.toggleGroup(item.id)}
          style={{ cursor: 'pointer' }}
        >
          <TableCell className="KyroTable-groupCell" colSpan={colSpan}>
            <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 1, pl: item.depth * 3 }}>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, minWidth: 0 }}>
                {item.expanded
                  ? <ExpandMoreIcon fontSize="small" sx={{ color: 'text.secondary' }} />
                  : <ChevronRightIcon fontSize="small" sx={{ color: 'text.secondary' }} />}
                {selectable && (!list || selecting) && (
                  <Box component="span" sx={{ display: 'inline-flex' }} onClick={(e: MouseEvent<HTMLElement>) => e.stopPropagation()}>
                    <Checkbox
                      checked={api.groupAllSelected(item.id)}
                      indeterminate={api.groupSomeSelected(item.id) && !api.groupAllSelected(item.id)}
                      onChange={() => api.toggleSelectGroup(item.id)}
                      aria-label={`Select all rows in ${item.group.label}`}
                    />
                  </Box>
                )}
                <Box component="span" sx={{ fontWeight: 600, color: 'text.primary' }}>
                  {item.group.label}
                </Box>
                <Box
                  component="span"
                  className="KyroTable-groupCount"
                  sx={{
                    fontSize: 12, fontWeight: 600, lineHeight: 1,
                    px: 1, py: 0.5, borderRadius: '999px',
                    bgcolor: 'action.hover', color: 'text.secondary',
                  }}
                >
                  {item.group.count}
                </Box>
                {api.groupLoading(item.id) && api.groupRows(item.id).length === 0 && (
                  <Box component="span" sx={{ color: 'text.secondary', fontSize: 12 }}>loading…</Box>
                )}
              </Box>
              {item.expanded && <GroupPager groupId={item.id} api={api as DataTableApi<unknown, string, undefined>} />}
            </Box>
          </TableCell>
        </TableRow>
      )
    }
    const rowId = api.getRowId(item.row)
    return (
      <DataRow
        key={rowId}
        row={item.row}
        id={rowId}
        index={index}
        measure={measure}
        child={item.type === 'group-row'}
        selected={api.isSelected(rowId)}
        look={look}
      />
    )
  }

  const rowsProps: RowsProps = {
    count: items.length,
    body: () => containerRef.current?.querySelector('tbody') ?? null,
    view,
    snapshot,
    rowHeight: estimate,
    onRowSize: (size) => setRowHeight((tallest) => Math.max(tallest, size)),
    colSpan,
    render: renderItem,
  }

  return (
    <TableContainer
      ref={containerRef}
      className={`KyroTable-root ${cards ? 'KyroTable-cards' : list ? 'KyroTable-list' : 'KyroTable-table'}`}
      data-scroll-root={pageScroll ? undefined : ""}
      sx={pageScroll
        ? { ...(sideways ? { overflowX: 'auto', overflowY: 'hidden' } : { overflow: 'visible' }), scrollMarginTop: stickyTop }
        : { flex: '1 1 0', minHeight: 144, overflowY: 'auto', contain: 'size' }}
    >
      <Table
        size="small"
        stickyHeader={stickyHeader}
        sx={{
          ...(fixedWidths && !sideways && { tableLayout: 'fixed' }),
          ...(sideways && { width: 'max-content', minWidth: '100%' }),
          ...(stickyTop && !sideways && { '& thead th': { top: stickyTop } }),
        }}
      >
        {list || sideways ? null : hasExplicitWidths ? (
          <colgroup>
            {checkboxes && <col />}
            {api.visibleColumns.map((col) => (
              <col key={col.field} style={col.width ? { width: col.width } : undefined} />
            ))}
          </colgroup>
        ) : lockedWidths ? (
          <colgroup>
            {checkboxes && <col />}
            {lockedWidths.map((width, index) => <col key={index} style={{ width }} />)}
          </colgroup>
        ) : null}
        {drilledGroup?.type === 'group' && (
          <TableHead>
            <TableRow>
              <TableCell variant="head" colSpan={colSpan} sx={{ px: 0, py: 1, border: 'none' }}>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                  <IconButton size="small" edge="start" aria-label="Back" onClick={() => setTrail(trail.slice(0, -1))}>
                    <ChevronLeftIcon />
                  </IconButton>
                  <Typography noWrap sx={{ flex: 1, minWidth: 0, fontSize: 17, fontWeight: 600, color: 'text.primary', textTransform: 'none', letterSpacing: 0 }}>
                    {drilledGroup.group.label}
                  </Typography>
                  {!infiniteScroll && api.groupTotal(drilledGroup.id) > api.groupPagination(drilledGroup.id).pageSize ? (
                    <GroupPager groupId={drilledGroup.id} api={api as DataTableApi<unknown, string, undefined>} />
                  ) : (
                    <Typography sx={{ color: 'text.secondary', fontVariantNumeric: 'tabular-nums', textTransform: 'none', letterSpacing: 0, fontWeight: 400 }}>
                      {drilledGroup.group.count}
                    </Typography>
                  )}
                </Box>
              </TableCell>
            </TableRow>
          </TableHead>
        )}
        {!list && (
        <TableHead>
          <TableRow>
            {checkboxes && (
              <TableCell variant="head" padding="checkbox">
                <Checkbox
                  checked={api.allSelected}
                  indeterminate={api.someSelected && !api.allSelected}
                  onChange={() => api.toggleSelectAll()}
                  aria-label="Select all rows"
                />
              </TableCell>
            )}
            {api.visibleColumns.map((col) => (
              <TableCell
                key={col.field}
                variant="head"
                align={col.align}
                sortDirection={api.sort?.field === col.field ? api.sort.direction : false}
                onClick={col.sortable === false ? undefined : () => api.toggleSort(col.field)}
                sx={col.sortable === false ? undefined : { cursor: 'pointer', userSelect: 'none' }}
              >
                {col.sortable === false ? col.headerName : (
                  <button
                    type="button"
                    className="KyroTable-sortButton"
                    style={{
                      display: 'flex',
                      width: '100%',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      background: 'none',
                      border: 'none',
                      padding: 0,
                      margin: 0,
                      font: 'inherit',
                      textTransform: 'inherit',
                      letterSpacing: 'inherit',
                      color: 'inherit',
                      cursor: 'pointer',
                      userSelect: 'none',
                      whiteSpace: 'nowrap',
                    }}
                  >
                    {col.headerName}
                    <SortArrows direction={api.sort?.field === col.field ? api.sort.direction : null} />
                  </button>
                )}
              </TableCell>
            ))}
          </TableRow>
        </TableHead>
        )}
        <TableBody>
          {navigating ? (
            <TableRow>
              <TableCell colSpan={colSpan} sx={{ border: 'none', p: 0 }}>
                <List
                  sx={(theme) => ({
                    p: 0,
                    overflow: 'hidden',
                    bgcolor: 'grey.50',
                    borderRadius: 1,
                    '& > li + li': { boxShadow: `inset 0 1px 0 ${theme.vars.palette.divider}` },
                  })}
                >
                  {items.map((item) => item.type === 'group' && (
                    <ListItem key={item.id} disablePadding>
                      <ListItemButton onClick={() => drillInto(item.id)}>
                        {selectable && selecting && (
                          <Box component="span" sx={{ display: 'inline-flex' }} onClick={(e: MouseEvent<HTMLElement>) => e.stopPropagation()}>
                            <Checkbox
                              checked={api.groupAllSelected(item.id)}
                              indeterminate={api.groupSomeSelected(item.id) && !api.groupAllSelected(item.id)}
                              onChange={() => api.toggleSelectGroup(item.id)}
                              aria-label={`Select all rows in ${item.group.label}`}
                            />
                          </Box>
                        )}
                        <ListItemText primary={item.group.label} />
                        <Typography sx={{ color: 'text.secondary', fontVariantNumeric: 'tabular-nums' }}>{item.group.count}</Typography>
                        <ChevronRightIcon fontSize="small" sx={{ color: 'text.disabled', flex: 'none' }} />
                      </ListItemButton>
                    </ListItem>
                  ))}
                </List>
              </TableCell>
            </TableRow>
          ) : items.length === 0 ? (
            <SkeletonRows count={Math.min(api.pagination.pageSize, SKELETON_ROWS)} selectable={checkboxes} shape={skeletonShape} colSpan={colSpan} />
          ) : (
            infiniteScroll ? (
              scroller && (
                scroller instanceof Window ? (
                  <WindowRows {...rowsProps} />
                ) : (
                  <ElementRows scroller={scroller} {...rowsProps} />
                )
              )
            ) : (
              items.map((_, index) => renderItem(index))
            )
          )}
          {infiniteScroll && more.has && scroller && (
            <ScrollEnd
              scroller={scroller}
              colSpan={colSpan}
              load={more.load}
              rowHeight={estimate}
              count={items.length}
              placeholder={(count) => !api.error && <SkeletonRows count={count} selectable={checkboxes} shape={skeletonShape} colSpan={colSpan} />}
            />
          )}
        </TableBody>
      </Table>
    </TableContainer>
  )
}

interface RowsProps {
  count: number
  body: () => HTMLElement | null
  view: View | undefined
  snapshot: RefObject<() => Snapshot>
  rowHeight: number
  onRowSize: (size: number) => void
  colSpan: number
  render: (index: number, measure: (row: HTMLTableRowElement | null) => void) => ReactNode
}

interface Frame {
  margin: number
  rect: Rect
}

const initialFrame = (scroller: Scroller, view: View | undefined): Frame => ({
  margin: view?.margin ?? 0,
  rect: view?.rect ?? rectOf(scroller),
})

const virtualOptions = (props: RowsProps, scroller: Scroller, frame: Frame) => ({
  count: props.count,
  initialOffset: () => props.view?.top ?? offsetOf(scroller),
  initialRect: frame.rect,
  initialMeasurementsCache: props.view?.rows,
  estimateSize: () => props.rowHeight,
  overscan: Math.max(OVERSCAN, Math.ceil(frame.rect.height / props.rowHeight)),
  scrollMargin: frame.margin,
  measureElement: (...args: Parameters<typeof measureElement<Element>>) => {
    const size = measureElement(...args)
    if (size > props.rowHeight) props.onRowSize(size)
    return size
  },
})

function ElementRows({ scroller, ...props }: RowsProps & { scroller: HTMLElement }) {
  'use no memo'
  const [frame, setFrame] = useState(() => initialFrame(scroller, props.view))
  const virtualizer = useVirtualizer({ ...virtualOptions(props, scroller, frame), getScrollElement: () => scroller })
  return <Windowed virtualizer={virtualizer} scroller={scroller} frame={frame} setFrame={setFrame} {...props} />
}

function WindowRows(props: RowsProps) {
  'use no memo'
  const [frame, setFrame] = useState(() => initialFrame(window, props.view))
  const virtualizer = useWindowVirtualizer(virtualOptions(props, window, frame))
  return <Windowed virtualizer={virtualizer} scroller={window} frame={frame} setFrame={setFrame} {...props} />
}

interface WindowedProps extends RowsProps {
  virtualizer: Windowing
  scroller: Scroller
  frame: Frame
  setFrame: (frame: Frame) => void
}

/** Only the rows in view, plus a margin, are in the document; spacer rows stand in for the rest so the scrollbar stays true. */
function Windowed({ virtualizer, scroller, frame, setFrame, body, snapshot, colSpan, render }: WindowedProps) {
  'use no memo'
  snapshot.current = () => ({ rows: virtualizer.takeSnapshot(), margin: frame.margin, top: virtualizer.scrollOffset ?? 0 })

  useLayoutEffect(() => {
    const node = body()
    if (!node || virtualizer.isScrolling) return
    const next = { margin: marginOf(node, scroller), rect: rectOf(scroller) }
    if (Math.abs(next.margin - frame.margin) > 0.5 || next.rect.height !== frame.rect.height) setFrame(next)
  })

  const windowed = virtualizer.getVirtualItems()
  const above = windowed.length ? windowed[0]!.start - frame.margin : 0
  const below = virtualizer.getTotalSize() - (windowed.length ? windowed.at(-1)!.end - frame.margin : 0)
  return (
    <>
      {above > 0 && <Spacer height={above} colSpan={colSpan} />}
      {windowed.map((entry) => render(entry.index, virtualizer.measureElement))}
      {below > 0 && <Spacer height={below} colSpan={colSpan} />}
    </>
  )
}

function Spacer({ height, colSpan }: { height: number; colSpan: number }) {
  return (
    <tr aria-hidden="true">
      <td colSpan={colSpan} style={{ height, padding: 0, border: 0 }} />
    </tr>
  )
}

interface RowHandlers<Row> {
  api: DataTableApi<Row, string, undefined>
  selecting: boolean
  setSelectMode: (on: boolean) => void
  onRowClick?: (row: Row) => void
  onRowIntent?: (row: Row) => void
}

type RowEvents<Row> = ReturnType<typeof rowEvents<Row>>

const rowEvents = <Row,>() => {
  let latest: RowHandlers<Row> | undefined
  let intentTimer: ReturnType<typeof setTimeout> | undefined
  let holdTimer: ReturnType<typeof setTimeout> | undefined
  let start = { x: 0, y: 0 }
  let held = false
  return {
    sync: (next: RowHandlers<Row>) => {
      latest = next
    },
    click: (row: Row, id: string) => {
      const { api, selecting, onRowClick } = latest!
      if (held) held = false
      else if (selecting) api.toggleSelected(id)
      else onRowClick?.(row)
    },
    toggle: (id: string) => latest!.api.toggleSelected(id),
    holdStart: (event: PointerEvent<HTMLTableRowElement>, id: string) => {
      held = false
      start = { x: event.clientX, y: event.clientY }
      clearTimeout(holdTimer)
      holdTimer = setTimeout(() => {
        held = true
        latest!.setSelectMode(true)
        latest!.api.toggleSelected(id)
      }, HOLD_DELAY)
    },
    holdMove: (event: PointerEvent<HTMLTableRowElement>) => {
      if (Math.hypot(event.clientX - start.x, event.clientY - start.y) > HOLD_SLOP) clearTimeout(holdTimer)
    },
    holdEnd: () => clearTimeout(holdTimer),
    intentStart: (row: Row) => {
      clearTimeout(intentTimer)
      intentTimer = setTimeout(() => latest!.onRowIntent?.(row), ROW_INTENT_DELAY)
    },
    intentEnd: () => clearTimeout(intentTimer),
    intentNow: (row: Row) => latest!.onRowIntent?.(row),
    dispose: () => {
      clearTimeout(intentTimer)
      clearTimeout(holdTimer)
    },
  }
}

interface RowLook<Row> {
  list: boolean
  cards: boolean
  checkboxes: boolean
  selectable: boolean
  colSpan: number
  holding: boolean
  clickable: boolean
  intent: boolean
  columns: DataTableApi<Row, string, undefined>['visibleColumns']
  rowClass?: (row: Row) => string
  renderListItem?: (row: Row) => ReactNode
  events: RowEvents<Row>
}

interface DataRowProps<Row> {
  row: Row
  id: string
  index: number
  measure?: (row: HTMLTableRowElement | null) => void
  child: boolean
  selected: boolean
  look: RowLook<Row>
}

const DataRow = memo(function DataRow<Row>({ row, id, index, measure, child, selected, look }: DataRowProps<Row>) {
  const { list, cards, checkboxes, selectable, colSpan, holding, clickable, intent, columns, rowClass, renderListItem, events } = look
  const marked = selectable && selected
  const classes = ['KyroTable-row', marked && 'Kyro-selected', child && 'KyroTable-groupChildRow', rowClass?.(row)].filter(Boolean).join(' ')
  return (
    <TableRow
      data-row=""
      {...(measure && { 'data-index': index, ref: measure })}
      {...(holding && {
        onPointerDown: (event: PointerEvent<HTMLTableRowElement>) => events.holdStart(event, id),
        onPointerMove: events.holdMove,
        onPointerUp: events.holdEnd,
        onPointerCancel: events.holdEnd,
        onContextMenu: (event: MouseEvent<HTMLTableRowElement>) => event.preventDefault(),
      })}
      hover={!cards}
      selected={marked}
      className={classes}
      style={{
        cursor: clickable ? 'pointer' : undefined,
        ...(holding && { WebkitTouchCallout: 'none', userSelect: 'none' }),
        ...(cards && { background: 'transparent' }),
      }}
      onClick={cards ? undefined : () => events.click(row, id)}
      tabIndex={intent ? 0 : undefined}
      onPointerEnter={intent ? () => events.intentStart(row) : undefined}
      onPointerLeave={intent ? events.intentEnd : undefined}
      onFocus={intent ? (event: FocusEvent<HTMLTableRowElement>) => event.target === event.currentTarget && events.intentNow(row) : undefined}
    >
      {checkboxes && (
        <TableCell padding="checkbox" onClick={(e: MouseEvent<HTMLTableCellElement>) => e.stopPropagation()}>
          <Checkbox checked={selected} onChange={() => events.toggle(id)} aria-label="Select row" />
        </TableCell>
      )}
      {list ? (
        cards ? (
          <TableCell colSpan={colSpan} sx={{ border: 'none', px: 0, py: 0.5 }}>
            <ListCard selected={marked} onOpen={clickable ? () => events.click(row, id) : undefined}>
              {renderListItem!(row)}
            </ListCard>
          </TableCell>
        ) : (
          <TableCell colSpan={colSpan}>{renderListItem!(row)}</TableCell>
        )
      ) : columns.map((col) => (
        <TableCell key={col.field} align={col.align}>
          {(col.render ? col.render(row) : (row as Record<string, unknown>)[col.field]) as ReactNode}
        </TableCell>
      ))}
    </TableRow>
  )
}) as <Row>(props: DataRowProps<Row>) => ReactNode

const CONTROLS =
  'button, a[href], input, select, textarea, label, summary, [contenteditable="true"], [role="button"], [role="link"], [role="menuitem"], [role="menuitemradio"], [role="checkbox"], [role="switch"], [role="tab"], [role="option"]'

const insideControl = (event: SyntheticEvent) => {
  const target = event.target
  if (!(target instanceof Element) || !event.currentTarget.contains(target)) return true
  const control = target.closest(CONTROLS)
  return control !== null && control !== event.currentTarget && event.currentTarget.contains(control)
}

function ListCard({ selected, onOpen, children }: { selected: boolean; onOpen?: () => void; children: ReactNode }) {
  const [pressed, setPressed] = useState(false)
  const [focusVisible, setFocusVisible] = useState(false)
  const classes = ['KyroTable-card', selected && 'Kyro-selected', pressed && 'Kyro-pressed', focusVisible && 'Kyro-focusVisible']
  const press = (event: PointerEvent<HTMLDivElement>) => {
    if (event.button !== 0 || event.target !== event.currentTarget && insideControl(event)) return
    setPressed(true)
    const release = () => {
      setPressed(false)
      window.removeEventListener('pointerup', release)
      window.removeEventListener('pointercancel', release)
    }
    window.addEventListener('pointerup', release)
    window.addEventListener('pointercancel', release)
  }
  return (
    <Card
      className={classes.filter(Boolean).join(' ')}
      sx={(theme) => ({
        p: 1.5,
        '&.Kyro-selected': { bgcolor: 'action.selected', boxShadow: `inset 0 0 0 2px ${theme.vars.palette.primary.main}` },
        '&.Kyro-pressed': { bgcolor: 'grey.100' },
        '&.Kyro-focusVisible': { outline: `2px solid ${theme.vars.palette.primary.main}`, outlineOffset: '2px' },
      })}
      {...(onOpen && {
        role: undefined,
        onClick: (event: MouseEvent<HTMLDivElement>) => {
          if (event.target === event.currentTarget || !insideControl(event)) onOpen()
        },
        onPointerDownCapture: press,
        onFocus: (event: FocusEvent<HTMLDivElement>) => {
          if (event.target === event.currentTarget) setFocusVisible(event.currentTarget.matches(':focus-visible'))
        },
        onBlur: (event: FocusEvent<HTMLDivElement>) => {
          if (event.target === event.currentTarget) setFocusVisible(false)
        },
      })}
    >
      {onOpen ? (
        <Box
          sx={{ display: 'contents' }}
          onPointerDown={(event: PointerEvent<HTMLDivElement>) => insideControl(event) && event.stopPropagation()}
          onKeyDown={(event: KeyboardEvent<HTMLDivElement>) => event.stopPropagation()}
        >
          {children}
        </Box>
      ) : children}
    </Card>
  )
}

type SkeletonShape = 'table' | 'list' | 'cards'

function SkeletonRows({ count, selectable, shape, colSpan }: { count: number; selectable: boolean; shape: SkeletonShape; colSpan: number }) {
  const api = useDataTableContext()
  const lines = (
    <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1, py: 0.5 }}>
      <Skeleton variant="rounded" sx={{ width: '55%', height: 14, borderRadius: '999px' }} />
      <Skeleton variant="rounded" sx={{ width: '35%', height: 10, borderRadius: '999px' }} />
    </Box>
  )
  return Array.from({ length: count }, (_, index) => (
    <TableRow key={`skeleton-${index}`} className="KyroTable-skeletonRow">
      {shape === 'cards' ? (
        <TableCell colSpan={colSpan} sx={{ border: 'none', px: 0, py: 0.5 }}>
          <Card className="KyroTable-card" sx={{ p: 1.5 }}>{lines}</Card>
        </TableCell>
      ) : shape === 'list' ? (
        <TableCell colSpan={colSpan}>{lines}</TableCell>
      ) : (
        <>
          {selectable && <TableCell padding="checkbox" />}
          {api.visibleColumns.map((col) => (
            <TableCell key={col.field} align={col.align}>
              <Skeleton
                variant="rounded"
                sx={{ display: 'inline-block', width: '60%', maxWidth: 120, height: 12, borderRadius: '999px' }}
              />
            </TableCell>
          ))}
        </>
      )}
    </TableRow>
  ))
}

interface ScrollEndProps {
  scroller: Scroller
  colSpan: number
  load: () => void
  rowHeight: number
  count: number
  placeholder: (count: number) => ReactNode
}

function ScrollEnd({ scroller, colSpan, load, rowHeight, count, placeholder }: ScrollEndProps) {
  const marker = useRef<HTMLTableRowElement>(null)
  const [screen] = useState(() => rectOf(scroller).height)

  useEffect(() => {
    const node = marker.current
    if (!node) return
    const observer = new IntersectionObserver(([entry]) => entry?.isIntersecting && load(), {
      root: scroller instanceof Window ? scroller.document : scroller,
      rootMargin: `${screen * PREFETCH_SCREENS}px 0px`,
    })
    observer.observe(node)
    return () => observer.disconnect()
  }, [load, count, scroller, screen])

  return (
    <>
      <tr ref={marker} aria-hidden="true">
        <td colSpan={colSpan} style={{ padding: 0, height: 1, border: 0 }} />
      </tr>
      {placeholder(Math.ceil(screen / rowHeight))}
    </>
  )
}
