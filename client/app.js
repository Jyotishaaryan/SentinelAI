const sampleInput =
  "I want to learn DSA but I procrastinate, do not know where to start, and waste time on social media.";

const inputEl = document.getElementById("userInput");
const analyzeBtn = document.getElementById("analyzeBtn");
const fillSampleBtn = document.getElementById("fillSampleBtn");
const resultPanel = document.getElementById("resultPanel");
const statusText = document.getElementById("statusText");
const goalText = document.getElementById("goalText");
const primaryActionText = document.getElementById("primaryActionText");
const keywordsText = document.getElementById("keywordsText");
const analysisCards = document.getElementById("analysisCards");

function setStatus(text, isError = false) {
  statusText.textContent = text;
  statusText.style.color = isError ? "#af2e2e" : "";
}

function createAnalysisCard(item) {
  const article = document.createElement("article");
  article.className = "analysis-item";

  const title = document.createElement("h4");
  title.textContent = item.problem;

  const cause = document.createElement("p");
  cause.textContent = `Root Cause: ${item.cause}`;

  const stepsLabel = document.createElement("p");
  stepsLabel.textContent = "Actionable Steps:";

  const list = document.createElement("ul");
  for (const step of item.steps) {
    const li = document.createElement("li");
    li.textContent = step;
    list.appendChild(li);
  }

  article.appendChild(title);
  article.appendChild(cause);
  article.appendChild(stepsLabel);
  article.appendChild(list);
  return article;
}

function renderResult(result) {
  goalText.textContent = result.goal;
  primaryActionText.textContent = result.summary.primaryAction;
  keywordsText.textContent = result.preprocessing.keywords.slice(0, 12).join(", ");

  analysisCards.innerHTML = "";
  for (const item of result.analysis) {
    analysisCards.appendChild(createAnalysisCard(item));
  }

  resultPanel.classList.remove("hidden");
}

async function analyzeInput() {
  const text = inputEl.value.trim();
  if (!text) {
    setStatus("Please enter your challenge before analyzing.", true);
    return;
  }

  analyzeBtn.disabled = true;
  setStatus("Analyzing your input...");

  try {
    const response = await fetch("/api/analyze", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ text })
    });

    const payload = await response.json();

    if (!response.ok) {
      throw new Error(payload.error || "Unknown API error");
    }

    renderResult(payload);
    setStatus("Analysis complete.");
  } catch (error) {
    setStatus(`Error: ${error.message}`, true);
  } finally {
    analyzeBtn.disabled = false;
  }
}

analyzeBtn.addEventListener("click", analyzeInput);

fillSampleBtn.addEventListener("click", () => {
  inputEl.value = sampleInput;
  inputEl.focus();
  setStatus("Sample input loaded.");
});
