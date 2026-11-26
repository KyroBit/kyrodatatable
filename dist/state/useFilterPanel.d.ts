import type { FilterValues } from '../types/index.js';
import type { DataTableApi } from './useDataTable.js';
export interface FilterPanel {
    activeCount: number;
    isOpen: boolean;
    anchor: HTMLElement | null;
    open: (anchor?: HTMLElement | null) => void;
    close: () => void;
    draft: FilterValues;
    setDraft: (draft: FilterValues) => void;
    resultCount: number | undefined;
    counting: boolean;
    apply: (presetId?: string) => void;
    clear: () => void;
}
type FilterSource = Pick<DataTableApi<unknown, string, FilterValues>, 'filters' | 'setFilters' | 'countRows' | 'total'>;
export declare function useFilterPanel(api: FilterSource, onApply?: (filters: FilterValues, presetId?: string) => void): FilterPanel;
export {};
//# sourceMappingURL=useFilterPanel.d.ts.map