import { expect, test } from "./fixtures/test";

const email = process.env.MOCKATOO_TEST_EMAIL;
const password = process.env.MOCKATOO_TEST_PASSWORD;
const username = email?.split("@")[0] || "mockatoo";
const socialUsername = /Username \(for social login\)/i;

test("GitHub sign-in reaches the Mockatoo login page", async ({ page }) => {
  await page.goto("/en/login");
  await page.getByLabel(socialUsername).fill(username);
  await page.getByRole("button", { name: /Sign in with GitHub/i }).click();

  await expect(page).toHaveURL(/app\.mockatoo\.globalunderdog\.com\/login/);
  await expect(page.getByLabel("Email", { exact: true })).toBeVisible();
});

test("GitHub sign-in lands in the application", async ({ page }) => {
  test.skip(
    !email || !password,
    "Mockatoo test credentials are not configured",
  );

  await page.goto("/en/login");
  await page.getByLabel(socialUsername).fill(username);
  await page.getByRole("button", { name: /Sign in with GitHub/i }).click();
  await page.getByLabel("Email", { exact: true }).fill(email as string);
  await page.getByLabel("Password").fill(password as string);
  await page.getByRole("button", { name: /Log in with password/i }).click();
  await page.getByRole("button", { name: "Authorize" }).click();

  await expect(page).toHaveURL(/\/en\/?$/);
  await expect(
    page.getByRole("heading", { name: "GitHub Release Monitor" }),
  ).toBeVisible();
});
