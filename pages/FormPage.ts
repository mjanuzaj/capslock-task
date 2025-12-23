import { expect, Locator, Page } from "@playwright/test";

export class FormPage {
    readonly page: Page;
    readonly sectionForm: Locator;

    constructor(page: Page) {
        this.page = page;
    }

    // Dynamic Locators
    getFormContainer(formNumber: number) {
        return `#form-container-${formNumber}`
    }

    getFormInputField(formNumber: number, inputField: string) {
        return this.page.locator(`#form-container-${formNumber}`).getByRole('textbox', { name: inputField });
    }

    getFormButton(formNumber: number, buttonName: string) {
        return this.page.locator(`#form-container-${formNumber}`).getByRole('button', { name: buttonName });
    }

    getFormCard(formNumber: number, cardName: string) {
        return this.page.locator(`#form-container-${formNumber}`).getByText(cardName);
    }

    // Actions
    async focusOnForm(formNumber: number) {
        await this.page.locator(this.getFormContainer(formNumber)).scrollIntoViewIfNeeded();
    }

    async fillFormField(formNumber: number, inputField: string, value: string) {
        await this.getFormInputField(formNumber, inputField).fill(value);
    }

    async clickFormButton(formNumber: number, buttonName: string) {
        await this.getFormButton(formNumber, buttonName).click({ force: true });
    }

    async selectFormCard(formNumber: number, cardName: string) {
        await this.getFormCard(formNumber, cardName).click();
    }

    // Assertions
    async assertFormIsSubimittedSuccessfully() {
        await expect.soft(this.page.getByRole('heading', { name: 'Thank you!' }), `Thank you! message should show`).toBeVisible();
        await expect.soft(this.page.getByText('We will be calling within the next 10 minutes to confirm your estimate and ensure you get the best price!')).toBeVisible();
        await expect.soft(this.page.getByText('This is not a sales call – we simply have to ask a couple of quick questions.')).toBeVisible();
    }

    async assertValidationErrorIsShown(validationError: string) {
        await expect.soft(this.page.getByText(validationError), `${validationError} should be thrown`).toBeVisible();
    }

    async assertEmailBrowserDefaultValidationMessage() {
        const emailField = this.page.locator('input[type="email"]:invalid');
        await expect(emailField.first()).toBeVisible();
    }

    async assertNotAvailableForInstallationText(){
     await expect.soft(this.page.locator('#form-container-1').getByText(`Sorry, unfortunately we don’t yet install in your area but if you’d like us to notify you when we do please enter your email address below`)).toBeVisible();
    }

    async assertSuccessfulInterestSubmition(){
        await expect.soft(this.page.locator('#form-container-1').getByText('Thank you for your interest,')).toBeVisible();
    }
} 