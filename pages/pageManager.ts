import { Page } from 'playwright';
import { HomePage } from './homePage';
import { SearchResultsPage } from './searchResults';
export class PageManager {
    private readonly page: Page;
    private readonly homePage: HomePage;
    private readonly searchResultsPage: SearchResultsPage;

    constructor(page: Page) {
        this.page = page;
        this.homePage = new HomePage(page);
        this.searchResultsPage = new SearchResultsPage(page);
    }

    getHomePage(): HomePage {
        return this.homePage;
    }
    getSearchResultsPage(): SearchResultsPage {
        return this.searchResultsPage;
    }
}