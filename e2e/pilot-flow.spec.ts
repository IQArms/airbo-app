import { test, expect } from "@playwright/test";
test("landing and assessment are reachable", async ({ page }) => { await page.goto("/"); await expect(page).toHaveTitle(/Air-Bo|air-bo/i); await page.goto("/assessment"); await expect(page.getByText(/assessment/i).first()).toBeVisible(); });
test("registration and login routes render", async ({ page }) => { await page.goto("/register"); await expect(page.getByRole("button", { name: /regisztráció/i })).toBeVisible(); await page.goto("/login"); await expect(page.getByRole("button", { name: /belépés/i })).toBeVisible(); });
test("protected routes redirect anonymous users", async ({ page }) => { await page.goto("/app"); await expect(page).toHaveURL(/\/login/); await page.goto("/journey"); await expect(page).toHaveURL(/\/login/); });
