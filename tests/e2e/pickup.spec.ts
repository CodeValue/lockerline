import { expect, test } from "@playwright/test";

test("a recipient sees where the parcel is and when to collect it", async ({ page }) => {
  await page.goto("/p/demo-waiting");
  await expect(page.getByRole("heading", { name: "Hi Noa" })).toBeVisible();
  await expect(page.getByText("TLV1-S1")).toBeVisible();
  await expect(page.getByText("Ready for you.")).toBeVisible();
});
