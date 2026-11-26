import { type GroupPanel } from '@kyrobit/datatable';
type GroupPanelView = Pick<GroupPanel, 'isOpen' | 'close' | 'draft' | 'setDraft' | 'apply'>;
export interface DataTableGroupFieldsProps {
    panel: Pick<GroupPanel, 'draft' | 'setDraft'>;
}
export declare function DataTableGroupFields({ panel }: DataTableGroupFieldsProps): import("react").JSX.Element;
export interface DataTableGroupPopoverProps {
    panel: GroupPanelView & Pick<GroupPanel, 'anchor'>;
}
export declare function DataTableGroupPopover({ panel }: DataTableGroupPopoverProps): import("react").JSX.Element;
export interface DataTableGroupSheetProps {
    panel: GroupPanelView;
}
export declare function DataTableGroupSheet({ panel }: DataTableGroupSheetProps): import("react").JSX.Element;
export interface DataTableGroupPanelProps {
    anchor: HTMLElement | null;
    onClose: () => void;
}
export declare function DataTableGroupPanel({ anchor, onClose }: DataTableGroupPanelProps): import("react").JSX.Element;
export declare function DataTableGroupMenu(): import("react").JSX.Element;
export {};
//# sourceMappingURL=GroupMenu.d.ts.map