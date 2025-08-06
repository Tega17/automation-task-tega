# nopCommerce UI Automation Test

This project contains a UI automation test written in JavaScript using [Playwright](https://playwright.dev).  
--
The test verifies that the **shipping address modal appears** when a user selects **any product** on the Camera & Photo category page and clicks the "Please select the address you want to ship to" link.

---

## Test Scenario

**Given** I land on https://demo.nopcommerce.com/camera-photo  
**When** I click on any product item card  
**And** I click on "Please select the address you want to ship to"  
**Then** the address modal appears

---

## Technologies Used

- Language: JavaScript
- Framework: Playwright
- Runtime: Node.js (v16+)

---

## 📁 Project Structure

```
├── node_modules/
├── playwright.config.js # Playwright config (headed, reporter, etc.)
├── playwright-report/ # HTML report output folder
│ └── index.html
├── tests/
│ └── camera-photo.spec.js # Main UI test file
├── package.json
├── package-lock.json
└── README.md
```

---

## 🚀 Setup Instructions

### 1. Clone the repository
git clone https://github.com/your-username/automation-task-tega.git
cd automation-task-tega

### 2. Install Dependencies
Ensure Node.js is installed. Then run:
npm install
```

### 3. Install Playwright
npm init -y
npm install -D @playwright/test
npx playwright install
```

---

## ▶️ How to Run the Test

### Run All Tests
npx playwright test

### Run in headed mode
npx playwright test --headed

### Run a specific test
npx playwright test tests/camera-photo.spec.js

---

## Test Flow Summary

1. Navigate to the Camera & Photo category page  
2. Randomly select and click a product item card  
3. On the product page, click "Please select the address you want to ship to"  
4. Verify that the address modal becomes visible

---

##  Design Decisions

- A random product is selected to align with 'any product item card'
- Modal is located using `.estimate-shipping-popup`, which becomes visible when triggered
- The test avoids product IDs or titles to stay flexible and resilient

---

##  Test Reporting (Optional)

To open html playwright report use npx playwright show-report after running the script
```

---

## 📄 License

This test project is for interview purposes only.
