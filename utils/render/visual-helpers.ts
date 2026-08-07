//LazyLoad
import { Page } from "@playwright/test";

async function emulateLazyLoadScroll(page: Page): Promise<void> {
  const scrollDistance: number = 90;
  const scrollInterval: number = 200;
  interface ScrollOptions {
    scrollDistance: number;
    scrollInterval: number;
  }

  await page.evaluate(
    async ({ scrollDistance, scrollInterval }: ScrollOptions) => {
      await new Promise<boolean>((resolve) => {
        let totalHeight = 0;
        const timer = setInterval(() => {
          const scrollHeight = document.body.scrollHeight;
          window.scrollBy(0, scrollDistance);
          totalHeight += scrollDistance;

          if (totalHeight >= scrollHeight - window.innerHeight) {
            clearInterval(timer);
            resolve(true);
          }
        }, scrollInterval);
      });
    },
    { scrollDistance, scrollInterval },
  );
  await page.waitForTimeout(3000);
  await page.evaluate(() => window.scrollTo(0, 0));
  await page.waitForTimeout(3000);
}

export { emulateLazyLoadScroll };

export async function forceFonts(page: Page) {
  await page.evaluate(() => {
    // Force complete rendering
    window.scrollTo(0, document.body.scrollHeight);
    window.scrollTo(0, 0);
  });
}


