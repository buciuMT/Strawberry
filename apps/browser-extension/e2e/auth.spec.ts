import { test, expect } from "./fixtures"; // Importăm fixture-ul nostru, nu cel default!

test("Popup-ul ar trebui să ceară autentificare la prima deschidere", async ({
  page,
  extensionId,
}) => {
  // 1. Navigăm direct la pagina HTML a popup-ului
  // URL-ul este standard: chrome-extension://<ID>/popup.html
  await page.goto(`chrome-extension://${extensionId}/popup.html`);

  // 2. Verificăm elementele vizuale
  // Mesajul de bun venit
  await expect(page.getByText(/save to strawberry/i)).toBeVisible();

  // Butonul de Login (presupunând că userul nu e logat by default)
  const loginBtn = page.getByRole("button", { name: /log in/i });
  await expect(loginBtn).toBeVisible();

  // 3. Facem o poză pentru dovadă (opțional)
  // await page.screenshot({ path: 'e2e-results/initial-state.png' });
});
