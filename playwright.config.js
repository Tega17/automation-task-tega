const { defineConfig } = require('@playwright/test');

module.exports = defineConfig({
  use: {
    headless: false, // Runs tests in headed mode (browser is visible)
  },
  projects: [
    {
      name: 'chromium',
      use: {
        channel: 'chrome', // Use full Chrome browser (less likely to be blocked)
      },
    },
  ],
  
  reporter: [['html', { open: 'never' }]]


});