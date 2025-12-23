import { test } from "../fixtures/base-fixture"
import { validFormData, formElements, walkinTubOptions, propertyType, invalidFormData, validationErrors } from "../data/form-test-data";

test.describe('Form Tests', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto('/');
    });
    test('Verify that filling a form with valid data works fine', async ({ formPage }) => {
        await formPage.focusOnForm(1);
        await test.step('Fill Zip Field with valid data', async () => {
            await formPage.fillFormField(1, formElements.zipCodeField, validFormData.zipCode);
            await formPage.clickFormButton(1, formElements.nextButton);
        });

        await test.step('Select a Walk-in Tub Option', async () => {
            await formPage.selectFormCard(1, walkinTubOptions.therapy);
            await formPage.clickFormButton(1, formElements.nextButton);
        });

        await test.step('Select a Property Type', async () => {
            await formPage.selectFormCard(1, propertyType.rentalProperty);
            await formPage.clickFormButton(1, formElements.nextButton);
        });

        await test.step('Fill name and Email fields with valid data', async () => {
            await formPage.fillFormField(1, formElements.nameField, validFormData.fullName);
            await formPage.fillFormField(1, formElements.emailField, validFormData.email);
            await formPage.clickFormButton(1, formElements.goToEstimate);
        });

        await test.step('Fill Phone Field with valid data', async () => {
            await formPage.fillFormField(1, formElements.phoneField, validFormData.phoneNumber);
            await formPage.clickFormButton(1, formElements.submitButton);
        });

        await test.step('Verify that form is submitted successfully', async () => {
            await formPage.assertFormIsSubimittedSuccessfully();
        });
    });

    test('Verify that Form Fields are validated', async ({ formPage, page }) => {
        await formPage.focusOnForm(1);

        await test.step('Assert that Zip Code field is validated', async () => {
            await formPage.clickFormButton(1, formElements.nextButton);
            await formPage.assertValidationErrorIsShown(validationErrors.enterYourZipCodeError);

            await formPage.fillFormField(1, formElements.zipCodeField, invalidFormData.invalidZipCode);
            await formPage.clickFormButton(1, formElements.nextButton);
            await formPage.assertValidationErrorIsShown(validationErrors.wrongZipCodeError);

            await formPage.fillFormField(1, formElements.zipCodeField, validFormData.zipCode);
            await formPage.clickFormButton(1, formElements.nextButton);
            await page.waitForLoadState('networkidle');
        });

        await test.step('Select a Walk-in Tub Option since this field is not validated', async () => {
            await formPage.selectFormCard(1, walkinTubOptions.therapy);
            await formPage.clickFormButton(1, formElements.nextButton);
        });

        await test.step('Select a Property Type', async () => {
            await formPage.selectFormCard(1, propertyType.rentalProperty);
            await formPage.clickFormButton(1, formElements.nextButton);
        });

        await test.step('Validate name and email field', async () => {
            await formPage.clickFormButton(1, formElements.goToEstimate);
            await formPage.assertEmailBrowserDefaultValidationMessage();
            await formPage.fillFormField(1, formElements.emailField, validFormData.email);
            await formPage.fillFormField(1, formElements.nameField, invalidFormData.invalidFullName);
            await formPage.clickFormButton(1, formElements.goToEstimate);
            await formPage.assertValidationErrorIsShown(validationErrors.fullNameError);
            await formPage.fillFormField(1, formElements.nameField, validFormData.fullName);
            await formPage.clickFormButton(1, formElements.goToEstimate);
        });

        await test.step('Validate Phone field', async () => {
            await formPage.clickFormButton(1, formElements.submitButton);
            await formPage.assertValidationErrorIsShown(validationErrors.enterYourPhoneNumberError);

            await formPage.fillFormField(1, formElements.phoneField, invalidFormData.invalidPhoneNumber);
            await formPage.clickFormButton(1, formElements.submitButton);
            await formPage.assertValidationErrorIsShown(validationErrors.wrongPhoneNumberError);

            await formPage.fillFormField(1, formElements.phoneField, validFormData.phoneNumber);
            await formPage.clickFormButton(1, formElements.submitButton);
        });
        await test.step('Verify that form is submitted successfully', async () => {
            await formPage.assertFormIsSubimittedSuccessfully();
        });
    });

    test('Assert not available area for installation scenario', async ({ formPage }) => {
        await formPage.focusOnForm(1);
        await test.step('Fill Zip Field with a not available zip code data and assert the behavior', async () => {
            await formPage.fillFormField(1, formElements.zipCodeField, validFormData.unavailableRegionZipCode);
            await formPage.clickFormButton(1, formElements.nextButton);
            await formPage.assertNotAvailableForInstallationText();
            await formPage.fillFormField(1, formElements.emailAddressField, validFormData.email);
            await formPage.clickFormButton(1, formElements.submitButtonTwo);
            await formPage.assertSuccessfulInterestSubmition();
        });
    });
});