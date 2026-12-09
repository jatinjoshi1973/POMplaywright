import { Locator, Page } from "@playwright/test";

export class DemoWebShopLoginPage {
  readonly loginLink: Locator;
  readonly emailInput: Locator;
  readonly passwordInput: Locator;
  readonly loginButton: Locator;
  readonly logoutLink: Locator;
  readonly loginErrorMessage: Locator;
  readonly noAccountMessage: Locator;

  constructor(private readonly page: Page) {
    this.loginLink = page.getByRole("link", { name: "Log in", exact: true });
    this.emailInput = page.getByLabel("Email:");
    this.passwordInput = page.getByLabel("Password:");
    this.loginButton = page.getByRole("button", {
      name: "Log in",
      exact: true,
    });
    this.logoutLink = page.getByRole("link", {
      name: "Log out",
      exact: true,
    });
    this.loginErrorMessage = page.getByText(
      "Login was unsuccessful. Please correct the errors and try again.",
      { exact: true },
    );
    this.noAccountMessage = page.getByText(
      "No customer account found",
      { exact: true },
    );
  }

  async open(): Promise<void> {
    await this.page.goto("https://demowebshop.tricentis.com/");
    await this.loginLink.click();
  }

  async login(email: string, password: string): Promise<void> {
    await this.emailInput.fill(email);
    await this.passwordInput.fill(password);
    await this.loginButton.click();
  }
}
