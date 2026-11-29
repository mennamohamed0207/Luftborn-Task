import {  Locator, Page } from "@playwright/test";
import { expect } from "../fixtures/createProfile";
export class SearchResultsPage {
    private readonly page: Page;
    private readonly filterOptions: Locator;
    readonly resultsHeading: Locator;
    readonly resultItems: Locator;
    constructor(page: Page) {
        this.page = page;
        this.filterOptions = this.page.locator("#srp-filters-trigger");

        this.resultsHeading = page.locator('.srp-controls__count-heading');
        this.resultItems = page.locator('ul.srp-results > li.s-item, ul.srp-results > li.s-card');
    }
    async applyFilter(filterName: string, filterValue: string) {
        //scroll to the filter option
        await this.page.evaluate(() => window.scrollTo(0, 0));
        const filterOption = this.page.locator('summary').filter({ hasText: filterName });
        await filterOption.waitFor({ state: 'visible' });
        await filterOption.click();
        await this.page.getByRole('link', { name: `${filterValue} (1) Items` }).click();
    }
    async getResultsCount(): Promise<number> {
        await this.resultsHeading.first().waitFor({ state: 'visible' });
        const text = await this.resultsHeading.first().innerText();   // e.g. "1,234 results for mazda mx-5"
        const match = text.replace(/,/g, '').match(/\d+/);
        return match ? Number(match[0]) : 0;
    }
    async validateResults(searchTerm: string, keywords: string[], itemsToCheck = 5) {
        await expect(this.page).toHaveURL(new RegExp(`_nkw=${encodeURIComponent(searchTerm).replace(/%20/g, '\\+')}`, 'i'));

        await expect(this.resultsHeading.first()).toContainText(searchTerm, { ignoreCase: true });

        await expect(this.resultItems.first()).toBeVisible();

        const titles = await this.resultItems.locator('.s-item__title, .s-card__title').allInnerTexts();
        for (const title of titles.slice(0, itemsToCheck)) {
            const relevant = keywords.some(k => title.toLowerCase().includes(k.toLowerCase()));
            expect.soft(relevant, `Title not relevant: "${title}"`).toBeTruthy();
        }
    }


}    