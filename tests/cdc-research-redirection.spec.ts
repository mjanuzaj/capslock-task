import { test, expect } from "../fixtures/base-fixture"
import { openNewTabFrom } from "../utils/newTab";

test.describe('CDC Research Link', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto('/');
    });
    test('Assert that clicking on CDC Research Link redirects you to the article in a new tab', async ({ corePage, page }) => {
        const newTab = await openNewTabFrom(page, () => corePage.clickCdnResearchLink())
        await expect(newTab).toHaveTitle('Bathroom Slips And Falls Are Top Causes Of Injuries For The Elderly');
    });
});