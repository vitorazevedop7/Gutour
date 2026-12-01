import { expect, test } from "@playwright/test"
import { getTripHref, trips } from "../src/data/trips"

const publishedTrips = trips.filter((trip) => getTripHref(trip))

test.describe("Home", () => {
  test("exibe o hero, o header compacto e todas as viagens do catálogo", async ({ page }) => {
    await page.goto("/")

    await expect(page).toHaveTitle(/GUTOUR/)
    await expect(page.getByRole("heading", { level: 1 })).toHaveText("Viagens premium de moto pela Europa")

    // Regressão: o header chegou a ter ~150px por causa do logo com margens transparentes.
    const header = await page.locator("header").boundingBox()
    expect(header?.height).toBeLessThanOrEqual(72)

    const section = page.locator("#trips")
    for (const trip of trips) {
      await expect(section.getByRole("heading", { name: trip.title })).toBeVisible()
    }
  })

  test("o botão 'Ver viagens' leva até a seção de viagens", async ({ page }) => {
    await page.goto("/")
    await page.getByRole("link", { name: "Ver viagens" }).click()

    await expect(page).toHaveURL(/#trips$/)
    await expect(page.locator("#trips")).toBeInViewport()
  })

  test("os links de contato apontam para o WhatsApp", async ({ page }) => {
    await page.goto("/")

    await expect(page.getByRole("link", { name: "Abrir conversa no WhatsApp" })).toHaveAttribute(
      "href",
      /^https:\/\/wa\.me\//,
    )
    await expect(page.locator("#contact").getByRole("link", { name: /WhatsApp/ })).toHaveAttribute(
      "href",
      /^https:\/\/wa\.me\//,
    )
  })

  test("não tem rolagem horizontal", async ({ page }) => {
    await page.goto("/")
    const overflows = await page.evaluate(() => document.documentElement.scrollWidth > window.innerWidth)
    expect(overflows).toBe(false)
  })
})

test.describe("Páginas de viagem", () => {
  for (const trip of publishedTrips) {
    test(`${trip.title}: abre a partir do card e mostra roteiro e investimento`, async ({ page }) => {
      await page.goto("/")
      await page.locator("#trips").getByRole("link", { name: new RegExp(trip.title) }).click()

      await expect(page).toHaveURL(getTripHref(trip)!)
      await expect(page.getByRole("heading", { level: 1 })).toHaveText(trip.details!.headline ?? trip.title)
      await expect(page.locator("#roteiro li")).toHaveCount(trip.details!.itinerary.length)
      await expect(page.locator("#investimento")).toContainText(trip.details!.pricing.total)
    })
  }

  test("o atalho 'Ver Roteiro' rola até o roteiro sem esconder o título atrás do header", async ({ page }) => {
    await page.goto(getTripHref(publishedTrips[0])!)
    await page.getByRole("link", { name: "Ver Roteiro" }).click()

    const roteiro = page.locator("#roteiro")
    await expect(roteiro).toBeInViewport()
    await expect(roteiro.getByRole("heading", { name: "Roteiro dia a dia" })).toBeInViewport()
  })

  test("'Voltar para Viagens' retorna para a home", async ({ page }) => {
    await page.goto(getTripHref(publishedTrips[0])!)
    await page.getByRole("link", { name: "← Voltar para Viagens" }).click()

    await expect(page).toHaveURL(/\/#trips$/)
    await expect(page.locator("#trips")).toBeInViewport()
  })
})

test.describe("SEO e erros", () => {
  test("slug inexistente retorna 404", async ({ page }) => {
    const response = await page.goto("/viagens/nao-existe")

    expect(response?.status()).toBe(404)
    await expect(page.getByRole("heading", { name: "Página não encontrada" })).toBeVisible()
    await page.getByRole("link", { name: "Voltar para o início" }).click()
    await expect(page).toHaveURL("/")
  })

  test("sitemap.xml lista a home e todas as viagens publicadas", async ({ request }) => {
    const response = await request.get("/sitemap.xml")
    expect(response.ok()).toBe(true)

    const xml = await response.text()
    for (const trip of publishedTrips) {
      expect(xml).toContain(getTripHref(trip))
    }
  })

  test("robots.txt libera indexação e aponta para o sitemap", async ({ request }) => {
    const body = await (await request.get("/robots.txt")).text()
    expect(body).toContain("Allow: /")
    expect(body).toContain("/sitemap.xml")
  })
})
