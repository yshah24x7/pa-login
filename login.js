import { chromium } from 'playwright';

(async () => {
  const browser = await chromium.launch({ headless: false });

  console.log("Browser launched successfully.");

  console.log("Login credentials: ", process.env.PA_USERNAME, process.env.PA_PASSWORD);

  try {
    const page = await browser.newPage();

    await page.goto('https://www.pythonanywhere.com/login/');

    // PythonAnywhere's login form uses no <label> elements — target by ID instead
    await page.fill('#id_auth-username', process.env.PA_USERNAME);
    await page.fill('#id_auth-password', process.env.PA_PASSWORD);

    await Promise.all([
      page.waitForNavigation({ waitUntil: 'networkidle' }),
      page.click('#id_next'),
    ]);

    console.log('✅ Login successful — PythonAnywhere account kept alive.');
  } finally {
    await browser.close();
  }
})();
