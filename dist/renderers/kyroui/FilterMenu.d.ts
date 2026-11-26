import type { FilterPanel, PresetsApi, FilterRenderers, FilterColumnDef, FilterValues } from '@kyrobit/datatable';
export interface DataTableFilterFieldsProps {
    panel: Pick<FilterPanel, 'draft' | 'setDraft'>;
    filterColumns: FilterColumnDef[];
    filterRenderers?: FilterRenderers;
}
export declare function DataTableFilterFields({ panel, filterColumns, filterRenderers }: DataTableFilterFieldsProps): import("react").JSX.Element[];
export interface DataTableFilterPopoverProps {
    panel: Pick<FilterPanel, 'isOpen' | 'anchor' | 'close' | 'draft' | 'setDraft' | 'apply' | 'clear'>;
    filterColumns: FilterColumnDef[];
    presets?: PresetsApi<FilterValues>;
    filterRenderers?: FilterRenderers;
}
export declare function DataTableFilterPopover({ panel, filterColumns, presets, filterRenderers }: DataTableFilterPopoverProps): import("react").JSX.Element;
export interface DataTableFilterSheetProps {
    panel: Pick<FilterPanel, 'isOpen' | 'close' | 'draft' | 'setDraft' | 'apply' | 'clear' | 'resultCount'>;
    filterColumns: FilterColumnDef[];
    filterRenderers?: FilterRenderers;
}
export declare function DataTableFilterSheet({ panel, filterColumns, filterRenderers }: DataTableFilterSheetProps): import("react").JSX.Element;
export interface DataTableFilterMenuProps {
    anchorEl: HTMLElement | null;
    onClose: () => void;
    filterColumns: FilterColumnDef[];
    draft: FilterValues;
    onDraftChange: (next: FilterValues) => void;
    onApply: (filters: FilterValues, presetId?: string) => void;
    presets?: PresetsApi<FilterValues>;
    filterRenderers?: FilterRenderers;
}
export declare function DataTableFilterMenu({ anchorEl, onClose, draft, onDraftChange, onApply, ...rest }: DataTableFilterMenuProps): import("react").JSX.Element;
export interface ManageViewsDialogProps {
    open: boolean;
    onClose: () => void;
    presets: PresetsApi<FilterValues>;
    filterColumns: FilterColumnDef[];
}
export declare function ManageViewsDialog({ open, onClose, presets, filterColumns }: ManageViewsDialogProps): import("react").JSX.Element;
//# sourceMappingURL=FilterMenu.d.ts.map