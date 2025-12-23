import { Page } from '@playwright/test';

type TriggerAction = () => Promise<unknown>;

export async function openNewTabFrom(page: Page, trigger: TriggerAction) {
    const [newPage] = await Promise.all([
        page.waitForEvent('popup'),
        trigger(),
    ]);

    await newPage.waitForLoadState();
    return newPage;
}
