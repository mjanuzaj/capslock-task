import { expect, Locator, Page } from "@playwright/test";

export class CorePage {
    readonly page: Page;
    readonly sectionForm: Locator;
    readonly cdnResearchLink: Locator;
    readonly
    constructor(page: Page) {
        this.page = page;
        this.sectionForm = page.locator(`.section_form`);
        this.cdnResearchLink = page.getByRole('link', { name: 'CDC research' });
    }

    // Dynamic Locators
    async getSectionTitle(title: string) {
        return this.page.locator(`.section .blockTitle__hdr:has-text("${title}")`);
    }

    // Actions
    async clickCdnResearchLink() {
        await this.cdnResearchLink.click();
    }

    // Assertions
    async assertSectionTitleExists(title: string) {
        await expect.soft(await this.getSectionTitle(title), `"${title}" section should show`).toBeVisible();
    }

    async assertSectionFormTitle(formNumber: number, title: string) {
        await expect.soft(this.sectionForm.nth(formNumber).locator(`.blockTitle__hdr:has-text("${title}")`)).toBeVisible();
    }
} 