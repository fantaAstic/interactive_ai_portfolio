# Interactive AI Portfolio

A React-based personal portfolio that combines structured navigation with an LLM-powered conversational interface. Visitors can browse my technical projects and professional experience or ask natural-language questions about my work.

**[View the portfolio](https://fanta-kebe-portfolio.netlify.app/)**

## Overview

I built this project to explore how a language model can complement a traditional portfolio interface using a small, domain-specific knowledge base. A shared data source provides content for both the dashboard and the conversational assistant, avoiding the need to maintain two separate representations of my experience.

## Features

- **Interactive dashboard:** browse education, projects, experience, technical skills, awards and activities.
- **Project case studies:** explore individual projects, technologies, contributions, available results, limitations, repository links and live demos.
- **Context-aware assistant:** ask questions about portfolio content using Google Gemini.
- **Contextual prompts:** navigate from dashboard cards to pre-filled questions and ask about a selected project.
- **Responsive interface:** desktop chat panel, mobile chat overlay and a persistent light/dark theme.
- **Professional resources:** access my GitHub and LinkedIn.

## Technical architecture

```mermaid
flowchart TD
    D["Structured portfolio data"] --> UI["React dashboard"]
    D --> R["Server-side rule-based context retrieval"]
    Q["Visitor question"] --> R
    UI --> S["Selected project (optional)"]
    S --> R
    R --> P["Retrieved context + question"]
    P --> G["Google Gemini REST API"]
    G --> C["Chat interface"]
```

### Context retrieval and response generation

The assistant uses a lightweight retrieval-augmented generation (RAG) approach implemented in JavaScript. The browser submits questions to a same-origin serverless endpoint; retrieval and model requests run on the server, so the Gemini credential is not included in frontend assets:

1. The retrieval function normalises the visitor's query and matches keywords against categories such as machine learning, software engineering, cybersecurity and education.
2. Matching categories supply relevant portfolio records. If a project is selected, its data takes precedence; named-project queries retrieve full project records. Unmatched queries receive a general overview that includes project details.
3. Retrieved data is serialised as JSON and included alongside the question in a request to the Gemini API.
4. A system instruction encourages concise, portfolio-grounded answers and discourages unsupported claims.
5. The generated response is displayed in the chat interface.

For a small, structured dataset, keyword-based retrieval avoids introducing a separate embedding pipeline, vector database or retrieval server. The trade-off is sensitivity to vocabulary and limited support for ambiguous queries. The model is prompted at inference time; it is not fine-tuned on portfolio data.

## Technology stack

| Area | Technology |
| --- | --- |
| Frontend | React, JavaScript |
| Styling | Tailwind CSS |
| Build tooling | Vite |
| Retrieval | Server-side rule-based filtering of structured JavaScript data |
| Language model | Google Gemini (REST API via a Netlify Function) |
| Linting | ESLint |
| Deployment configuration | Netlify-compatible SPA redirect |

## Project structure

```text
.
├── public/
│   ├── _redirects          # SPA hosting configuration
│   └── projects/           # Project figures and poster
├── netlify/functions/
│   └── portfolio-chat.mjs  # Server-side retrieval and Gemini requests
├── src/
│   ├── components/
│   │   ├── Chatbot.jsx      # Chat interface and safe message rendering
│   │   └── Dashboard.jsx    # Portfolio navigation cards
│   ├── data/
│   │   └── portfolio.js     # Shared portfolio knowledge base
│   ├── lib/
│   │   └── retriever.js     # Keyword-based context retrieval
│   ├── App.jsx              # Application layout and navigation state
│   ├── index.css            # Global styles
│   └── main.jsx             # React entry point
├── package.json
├── package-lock.json
├── netlify.toml
└── vite.config.js
```

## Local development

### Prerequisites

- Node.js 22.13+ (22.x) or 24+
- npm
- A Gemini API key for the conversational assistant

Install the dependencies from the repository root:

```bash
npm ci
npm run dev
```

Open the local URL shown by Vite. The portfolio can be browsed without an API key.

To run the portfolio with the assistant locally, stop Vite and copy `.env.example` to `.env`:

```dotenv
GEMINI_API_KEY=your_development_key
```

Start Netlify's local development server (which also runs the Vite frontend):

```bash
npx netlify-cli dev
```

Open the URL printed by Netlify Dev. Restart it when changing environment variables. The model identifier is configured in `netlify/functions/portfolio-chat.mjs` and must be available to the API account.

### Deployment on Netlify

- Set `GEMINI_API_KEY` in the Netlify project's environment variables, available to Functions at runtime.
- Remove the former `VITE_GEMINI_API_KEY` variable and rotate any key previously included in a public browser build.
- Deploy from the Git repository so Netlify builds both the frontend and the function. The build command and publish directory are provided in `netlify.toml`.

The function validates inputs, reconstructs context from the portfolio data rather than trusting client-supplied context, returns generic upstream errors, and configures a per-IP request limit. Configure Gemini quotas and monitor usage; per-IP limiting is not an absolute spending cap.

### Other commands

```bash
npm run lint      # Run ESLint
npm run build     # Generate a production build in dist/
npm run preview   # Preview the production build locally
```

## Limitations and future improvements

- Evaluate retrieval coverage and response grounding against a representative set of portfolio questions.
- Improve retrieval for synonyms and out-of-context questions; add source references to generated responses.
- Include previous conversational turns in the model context where appropriate. The current assistant retrieves context for each submitted question independently.
- Monitor API usage and review request limits as traffic grows.
- Add automated tests covering retrieval behaviour, error handling and key interactions.

## Author

**Fanta Kebe**

MSc Applied Computational Science and Engineering, Imperial College London  
BSc (Hons) Computer Science, University of Warwick

[GitHub](https://github.com/fantaAstic) · [LinkedIn](https://www.linkedin.com/in/fanta-kebe-287701247/) · [Portfolio](https://fanta-kebe-portfolio.netlify.app/)
