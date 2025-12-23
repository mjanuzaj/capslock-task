<h1 align="center">Capslock E2E Tests Setup Guide</h1>
<p align="center">This document provides a step-by-step guide to setting up and running end-to-end tests for Capslock using Playwright.</p>

### Install the required packages

```bash
npm install
```
### Install Browsers

```bash
npx playwright install
```
### Run Tests
This will run all tests by default on Chrome, you can check package.json for more test running options
```bash
npm run tests
```
### Check Test Run Report
After the test have been run, an html report will be generated under playwright-report folder. Run the following command to open the report in the default browser. In case of failures screenshots, videos and trace files will be generated.

```bash
npm run report
```

### GitHub Actions
This repository is configured to run tests on GitHub Actions. The tests will run on every push and pull request to the main or master branch.

### GitHub Actions Report
The test report will be generated and uploaded as an artifact to GitHub Actions. You can find the report in the "Actions" tab of the repository.

####  Short Notes
- I choose testing these scenarios as it is a simple and effective way to test the website and show that we can build a good e2e testing framework using Playwright by combining Page Object Model and Data Driven Testing and Fixtures. I deliberately created some dynamic locators and also some static locators to show that we can handle both cases.
I thought testing form critical scenarios was important as it is the main functionality of the website, then I also made sure to have a simple test case that makes sure website is up and running. Also the redirection case of that article seemed important to me. Maybe I would handle the Availabe Region section case in a real scenario.

- I used Page Object Model to separate the test logic from the test data and make the code more maintainable and readable.
- I used Data Driven Testing to separate the test data from the test logic and make the code more maintainable and readable.
- I used Fixtures to separate the test setup from the test logic and make the code more maintainable and readable.
- if this would be a real we would consider introducing testing id-s in some cases, fix some bug e.g weird forms behavior, and I would be more careful on seperating the test logic from the test data and make the code more maintainable and readable.
