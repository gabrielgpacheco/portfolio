import { test, expect } from "@playwright/test"

test("homepage has correct title", async ({ page }) => {
  await page.goto("/")
  await expect(page).toHaveTitle(/Gabriel Pacheco/)
})

test("navigation links are visible", async ({ page }) => {
  await page.goto("/")
  const nav = page.locator("nav")
  await expect(nav.getByText("Home")).toBeVisible()
  await expect(nav.getByText("Sobre")).toBeVisible()
  await expect(nav.getByText("Projetos")).toBeVisible()
  await expect(nav.getByText("Contato")).toBeVisible()
})

test("hero section has title text", async ({ page }) => {
  await page.goto("/")
  await expect(
    page.getByText("experiências digitais")
  ).toBeVisible()
})

test("theme toggle works", async ({ page }) => {
  await page.goto("/")
  const toggleButton = page.getByRole("button", { name: "Ativar modo claro" }).first()
  await toggleButton.click()
  await expect(page.locator("html")).toHaveClass(/light/)
})
