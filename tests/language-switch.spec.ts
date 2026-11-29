import { expect, test } from "@playwright/test";

test.describe("Language switch", () => {
	test("switches the landing page to English", async ({ page }) => {
		await page.goto("/");

		await page.locator('[data-lang-switch="en"]').click();

		await expect(page).toHaveURL(/\/en\/?$/);
		await expect(page).toHaveTitle(/Timetable\.icu/);
	});

	test("preserves the current page and query when switching languages", async ({
		page,
	}) => {
		await page.goto("/explore?q=Physics");
		await page.locator("#dropdown-button").click();
		await page.locator('[data-lang-switch="en"]').click();

		await expect(page).toHaveURL(/\/en\/explore\?q=Physics/);
		await expect(page).toHaveTitle(/Explore Courses/);
	});

	test("includes the current page in header and landing-page support links", async ({
		page,
	}) => {
		await page.goto("/explore");
		await page.locator("#dropdown-button").click();

		const formUrl =
			"https://docs.google.com/forms/d/e/1FAIpQLSe_76F-MOJhkuG0346otCkCn3KlSqTTHXulhTNGNozNRXUqdg/viewform?usp=pp_url&entry.1846364970=";

		await expect(
			page.getByRole("link", { name: "サポートに連絡する" }),
		).toHaveAttribute(
			"href",
			`${formUrl}${encodeURIComponent("http://localhost:4321/explore")}`,
		);

		await page.goto("/");
		await expect(
			page
				.getByRole("contentinfo")
				.getByRole("link", { name: "サポート / 要望" }),
		).toHaveAttribute(
			"href",
			`${formUrl}${encodeURIComponent("http://localhost:4321/")}`,
		);
	});
});
