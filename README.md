# 👁️ PageLens AI

A Chrome extension that adds an AI-powered new tab page and side panel, letting you summarize or explain any webpage in one click using Groq's GPT-OSS 120B model.

## Features
- **Summarize Page** — condenses the active tab's content into 5 key bullet points
- **Explain Page** — breaks down what a page is about in plain language
- **AI side panel** — accessible from any tab via Chrome's native side panel
- **Custom new tab page** — clock, quick links, and a built-in search bar

## Tech Stack
- Chrome Extension (Manifest V3)
- Chrome APIs: `scripting`, `sidePanel`, `activeTab`
- Groq API (GPT-OSS 120B) for inference
- HTML, CSS, JavaScript

## How It Works
1. The side panel reads the visible text of the active tab via `chrome.scripting.executeScript`.
2. That content is sent to Groq's chat completions API with a summarize/explain prompt.
3. The AI's response is rendered directly in the side panel.

## Installation
1. Clone or download this repository.
2. Add your own Groq API key in `sidebar.js` (get one free at [console.groq.com](https://console.groq.com)).
3. Go to `chrome://extensions`, enable **Developer mode**, and click **Load unpacked**.
4. Select the project folder.
5. Open any webpage and click the extension's side panel icon to try it out.

## Screenshot
![AI Sidebar summarizing Wikipedia](screenshot.png)

## Author
Rajaganapathy M — PG AI Student
