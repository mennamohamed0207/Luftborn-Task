import { test, expect } from '../fixtures/createProfile';
import { PageManager } from '../pages/pageManager';
import { appData } from '../data/appData';


test('Validate that you have landed on the main page.', async ({ page }) => {
  const pageManager = new PageManager(page);
  const homePage = pageManager.getHomePage();
  const searchResultsPage = pageManager.getSearchResultsPage();

  await test.step('Navigate to the main page and handle the country code dialog', async () => {
    await homePage.navigateToHomePage(appData.baseUrl);
    await homePage.handleCountryCodeDialog();
    await expect(page).toHaveURL(appData.baseUrl);
  });
  
  await test.step(`Search for "${appData.searchTerm}"`, async () => {
    await homePage.searchForItem(appData.searchTerm);
  });

  await test.step('Validate the results obtained', async () => {
    await searchResultsPage.validateResults(appData.searchTerm, appData.resultKeywords);
  });

  await test.step('Print/log the number of search results', async () => {
    const count = await searchResultsPage.getResultsCount();
    console.log(`Number of search results for "${appData.searchTerm}": ${count}`);
    test.info().annotations.push({ type: 'Search results count', description: String(count) });
    expect(count).toBeGreaterThan(0);
  });

  await test.step('Choose filter transmission - Manual', async () => {
    await searchResultsPage.applyFilter(appData.filter["category"], appData.filter["value"]);
  });

});

