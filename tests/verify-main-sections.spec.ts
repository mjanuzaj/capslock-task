import { sectionTitles } from "../data/general-test-data";
import { test } from "../fixtures/base-fixture"

test.describe('Section Verifications', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto('/');
    });
    test('Verify that main sections titles are present', async ({ corePage }) => {

        await test.step('Verify that Walk-in Bath first title exists', async () => {
            await corePage.assertSectionTitleExists(sectionTitles.firstTitle);
        });

        await test.step('Verify that Stats title exists', async () => {
            await corePage.assertSectionTitleExists(sectionTitles.statsTitle);
        });

        await test.step('Verify that Walk-In Bath Health Benefits exists', async () => {
            await corePage.assertSectionTitleExists(sectionTitles.healthBenefitsTitle);
        });

        await test.step('Verify that Built To Last A Lifetime title exists', async () => {
            await corePage.assertSectionTitleExists(sectionTitles.builtToLastTitle);
        });

        await test.step('Verify that Our Price Promice title exists', async () => {
            await corePage.assertSectionTitleExists(sectionTitles.ourPriceTitle);
        });

        await test.step('Verify that the First Cost Form title exists', async () => {
            await corePage.assertSectionFormTitle(0, sectionTitles.formTitle);
        });

        await test.step('Verify that Walk-In Bath Benefits title exists', async () => {
            await corePage.assertSectionTitleExists(sectionTitles.walkInBenefitsTitle);
        });

        await test.step('Verify that Bath Walls title exists', async () => {
            await corePage.assertSectionTitleExists(sectionTitles.bathWalls);
        });

        await test.step('Verify that Comments section title exists', async () => {
            await corePage.assertSectionTitleExists(sectionTitles.commentsTitle);
        });

        await test.step('Verify that the Second Cost Form title exists', async () => {
            await corePage.assertSectionFormTitle(1, sectionTitles.formTitle);
        });
    });
});