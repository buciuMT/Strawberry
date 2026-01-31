import test from "@playwright/test";

const authFile = "e2e/.auth/user.json";

test("authentication setup", async ({ page }) => {
  await page.goto("localhost:5173");

  // 🔥 FIX: Așteptăm ca pagina să fie complet "stabilă" (JS încărcat)
  // Asta previne click-ul prematur care face submit nativ
  await page.waitForLoadState("networkidle");

  await page.getByLabel(/email/i).fill("test@strawberry.dev");
  await page.getByLabel(/password/i).fill("parolaSecura123@");

  await page.getByTestId("sign-in-submit").click();

  // // 3. Așteaptă să fii logat (verifică URL sau un element de dashboard)
  // TODO: După ce avem dashboard, schimbă asta să verifice un element specific
  await page.waitForTimeout(2000); // Așteaptă 2 secunde pentru redirecționare

  // 4. Salvează cookie-urile și local storage pe disk
  await page.context().storageState({ path: authFile });
});
