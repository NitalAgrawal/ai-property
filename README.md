# 360 Ghar — AI Property Search

India's AI & VR-Powered Real Estate Platform — Smart property 
search prototype built for the 360 Ghar internship assignment.

---

## Live Demo
ai-property-adx0k30et-nitalagrawals-projects.vercel.app

---

## Setup Instructions

1. Clone the repo
   git clone [your-repo-url]
   cd 360ghar-search

2. Install dependencies
   npm install

3. Add your API key
   cp .env.example .env
   Open .env and replace your_key_here with your 
   free OpenRouter API key from openrouter.ai
   (no credit card required)

4. Start the dev server
   npm run dev

---

## Tech Stack
- React + Vite + JavaScript
- TailwindCSS v3
- OpenRouter API (free tier)
- No backend — all LLM calls from the browser

---

## Features Built
1. Natural Language Search
   User types a plain English query. The app sends it to 
   an LLM via OpenRouter which parses it into structured 
   filters (BHK, price, sector, amenities, preferences).
   Results update instantly.

2. Property Cards
   10 realistic Gurgaon properties rendered in a responsive 
   grid. Each card shows BHK, area, location, price, 
   360° thumbnail and match reason tags.

3. AI Property Summary
   Clicking any card opens a modal with a live LLM-generated 
   2-3 line summary explaining why that specific property 
   matches the user's original search query.

4. Voice Input (Bonus Feature)
   Mic button in the search bar uses the browser's 
   SpeechRecognition API with en-IN locale so users can 
   search hands-free. Turns red and pulses while listening.
   Hidden automatically if browser doesn't support it.

---

## Model Used
Primary: google/gemma-3-27b-it:free

Alternatives available on OpenRouter free tier:
- mistralai/mistral-7b-instruct:free
- meta-llama/llama-3-8b-instruct:free

---

## Prompt Design Notes

1. Query parsing prompt:
   Instructs the model to return ONLY a raw JSON object 
   with no markdown, no explanation, no extra text.
   This was the most important decision — early versions 
   asked for explanation alongside JSON which caused 
   JSON.parse() to fail every time.
   Added a stripping step to remove any backticks the 
   model sneaks in despite instructions.

2. What did not work:
   Asking the model to "explain your reasoning then return 
   JSON" — caused consistent parse failures.
   Using a vague prompt without specifying exact key names 
   — returned inconsistent key formats like "max_price" 
   vs "maxPrice".

3. Property summary prompt:
   Explicitly passes the user's original query string into 
   the prompt so the model is forced to reference it 
   directly. Without this, summaries were generic and 
   felt copy-pasted rather than personalised.

4. Why gemma-3-27b-it:free:
   Better instruction-following on structured JSON output 
   compared to smaller free models. More consistent at 
   returning clean JSON without wrapping it in markdown.

5. Voice search locale:
   Used en-IN instead of en-US so the SpeechRecognition 
   API handles Indian English accents and pronunciations 
   more accurately (e.g. "Sector" pronounced the Indian way).

---

## Architecture Overview
Single page React app with no backend. The browser makes 
direct API calls to OpenRouter. Mock JSON data simulates 
a property database with 10 realistic Gurgaon listings. 
State is managed with useState in App.jsx and passed down 
as props. Each hook has a single responsibility — 
callLLM handles the API, parseQuery handles prompting, 
filterProperties handles matching.
