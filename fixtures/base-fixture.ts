import { test as base, expect } from "@playwright/test";
import { CorePage } from "../pages/CorePage";
import { FormPage } from "../pages/FormPage";

type AppFixtures = {
    corePage: CorePage;
    formPage: FormPage;
};

    export const test = base.extend<AppFixtures>({
        corePage: async ({ page }, use) => {
            const corePage = new CorePage(page);
            await use(corePage);
        },
        formPage: async ({ page }, use) => {
            const formPage = new FormPage(page);
            await use(formPage);
        }
});

export { expect } from "@playwright/test";