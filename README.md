# NovaChat - Playwright QA Automation

End-to-end and API test automation framework for the **NovaChat** real-time chat application, built using **Playwright, JavaScript, and Node.js**.

The framework follows the **Page Object Model (POM)** and uses reusable Playwright fixtures, authenticated browser sessions, API validation, network request inspection, and automated test reporting.

---

## 🚀 Project Overview

NovaChat is a real-time chat application where users can:

- Sign up and log in
- Search for other users
- Open conversations
- Send messages
- Retrieve chat messages
- Maintain authenticated sessions

This repository contains automated tests designed to validate the application's critical user flows and backend behavior.

---

## 🛠️ Tech Stack

| Technology | Purpose |
|---|---|
| JavaScript | Test development |
| Playwright | UI & API automation |
| Node.js | Runtime environment |
| Playwright Test | Test runner |
| REST API | Backend/API validation |
| Page Object Model | Test maintainability |
| dotenv | Environment configuration |
| Git & GitHub | Version control |

---

## 📁 Project Structure

```text
NovaChat-Playwright-Automation/
│
├── API/
│   └── API helper classes
│
├── data/
│   └── Test data
│
├── pages/
│   ├── LoginPage.js
│   ├── SignupPage.js
│   ├── SideDrawer.js
│   └── ChatPage.js
│
├── tests/
│   ├── auth.setup.js
│   ├── authenticated.spec.js
│   ├── login.spec.js
│   ├── signup.spec.js
│   ├── chat.spec.js
│   ├── message-api.spec.js
│   └── user-search.spec.js
│
├── playwright.config.js
├── package.json
├── package-lock.json
├── .gitignore
└── README.md
