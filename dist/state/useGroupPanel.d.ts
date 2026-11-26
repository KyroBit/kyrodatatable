import type { DataTableApi } from './useDataTable.js';
export interface GroupPanel<Field extends string = string> {
    activeCount: number;
    isOpen: boolean;
    anchor: HTMLElement | null;
    open(anchor?: HTMLElement | null): void;
    close(): void;
    draft: Field[];
    setDraft(draft: Field[]): void;
    apply(): void;
    clear(): void;
}
type GroupSource<Field extends string> = Pick<DataTableApi<unknown, Field, unknown>, 'groupBy' | 'setGroupBy'>;
export declare function useGroupPanel<Field extends string = string>(api: GroupSource<Field>): GroupPanel<Field>;
export {};
//# sourceMappingURL=useGroupPanel.d.ts.map