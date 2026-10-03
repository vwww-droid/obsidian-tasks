import { type App, Modal, Setting } from 'obsidian';
import type { QuickSearchSettings } from '../Config/Settings';

export interface QuickSearchOptionsModalParams {
    app: App;
    quickSearch: QuickSearchSettings;
    onChange: (settings: Partial<QuickSearchSettings>) => Promise<void>;
}

/** Allows users to change Quick Search behaviour without leaving the search modal. */
export class QuickSearchOptionsModal extends Modal {
    private readonly quickSearch: QuickSearchSettings;
    private readonly onChange: (settings: Partial<QuickSearchSettings>) => Promise<void>;

    constructor({ app, quickSearch, onChange }: QuickSearchOptionsModalParams) {
        super(app);
        this.quickSearch = quickSearch;
        this.onChange = onChange;
    }

    public onOpen(): void {
        this.titleEl.setText('Quick search');

        new Setting(this.contentEl).setName('Fuzzy matching').addToggle((toggle) => {
            toggle
                .setValue(this.quickSearch.fuzzyMatching)
                .onChange(async (value) => await this.onChange({ fuzzyMatching: value }));
        });

        new Setting(this.contentEl).setName('Include completed tasks').addToggle((toggle) => {
            toggle
                .setValue(this.quickSearch.includeCompleted)
                .onChange(async (value) => await this.onChange({ includeCompleted: value }));
        });
    }

    public onClose(): void {
        this.contentEl.empty();
    }
}
