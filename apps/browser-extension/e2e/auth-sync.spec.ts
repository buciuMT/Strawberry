import { test, expect } from "./fixtures";

test("Extensia preia automat starea de logare din Web App", async ({
  context,
  extensionId,
}) => {
  const popupPage = await context.newPage();
  await popupPage.goto(`chrome-extension://${extensionId}/popup.html`);

  await expect(popupPage.getByText(/save/i)).toBeVisible({ timeout: 5000 });
  await expect(popupPage.getByRole("button", { name: /log in/i })).not.toBeVisible();
});
