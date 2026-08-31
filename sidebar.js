// ⚠️  SECURITY: Replace the placeholder below with your own Groq API key.
//     Get a free key at https://console.groq.com
//     NEVER commit a real key to version control — keep it local only.
const GROQ_API_KEY = "PASTE_YOUR_GROQ_KEY_HERE";
const MODEL = "openai/gpt-oss-120b";

async function getPageContent() {
  const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
  const results = await chrome.scripting.executeScript({
    target: { tabId: tab.id },
    func: () => document.body.innerText.slice(0, 3000)
  });
  return results[0].result;
}

async function callGroq(prompt) {
  const res = await fetch("https://api.groq.com/openai/v1/chat/completions", {
    method: "POST",
    headers: {
      "Authorization": `Bearer ${GROQ_API_KEY}`,
      "Content-Type": "application/json"
    },
    body: JSON.stringify({
      model: MODEL,
      messages: [{ role: "user", content: prompt }],
      max_tokens: 500
    })
  });
  const data = await res.json();
  if (!res.ok || !data.choices) {
    const msg = data?.error?.message || `HTTP ${res.status}`;
    throw new Error(`Groq API error: ${msg}`);
  }
  return data.choices[0].message.content;
}

async function summarize() {
  document.getElementById("status").textContent = "⏳ Summarizing...";
  document.getElementById("output").textContent = "";
  try {
    const content = await getPageContent();
    const result = await callGroq(`Summarize this webpage in 5 bullet points:\n\n${content}`);
    document.getElementById("output").textContent = result;
    document.getElementById("status").textContent = "✅ Done";
  } catch (err) {
    document.getElementById("output").textContent = err.message;
    document.getElementById("status").textContent = "❌ Error";
  }
}

async function explain() {
  document.getElementById("status").textContent = "⏳ Explaining...";
  document.getElementById("output").textContent = "";
  try {
    const content = await getPageContent();
    const result = await callGroq(`Explain what this webpage is about in simple terms:\n\n${content}`);
    document.getElementById("output").textContent = result;
    document.getElementById("status").textContent = "✅ Done";
  } catch (err) {
    document.getElementById("output").textContent = err.message;
    document.getElementById("status").textContent = "❌ Error";
  }
}

document.getElementById("summarizeBtn").addEventListener("click", summarize);
document.getElementById("explainBtn").addEventListener("click", explain);
