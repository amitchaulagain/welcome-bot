const express = require("express");
const { chromium } = require("playwright");
const path = require("path");

const app = express();
let botActive = false; // Initial state

app.use(express.json());

app.post("/start", (req, res) => {
  botActive = true;
  res.json({ message: "Bot activated." });
});

app.post("/stop", (req, res) => {
  botActive = false;
  res.json({ message: "Bot deactivated." });
});

app.post("/run", async (req, res) => {
  if (!botActive) {
    return res.status(400).json({ message: "Bot is not active. Please start it first." });
  }

  const { keywords, location } = req.body;

  const authPath = path.join(__dirname, "auth.json");
  let browser;
  try {
    browser = await chromium.launch({ headless: false });
    const context = await browser.newContext({ storageState: authPath });
    const page = await context.newPage();

    await page.goto("https://www.seek.com.au/");

    await page.getByPlaceholder("Enter keywords").fill(keywords);
    await page.getByPlaceholder("Enter keywords").press("Enter");

    await page.getByPlaceholder("Enter suburb, city, or region").fill(location);
    await page.getByLabel("Submit search").click();

    res.json({ message: "Bot ran! Check the browser." });
  } catch (error) {
    console.error("Error during bot run:", error);
    res.status(500).json({ message: "Error running bot.", error: error.message });
  } finally {
    if (browser) {
      await browser.close(); // Ensure browser is closed even if an error occurs
    }
  }
});

app.listen(3000, () => console.log("Server running on http://localhost:3000"));
