import { retrievePortfolioContext } from '../../src/lib/retriever.js';
import { portfolioData } from '../../src/data/portfolio.js';

const json = (body, status = 200) =>
  new Response(JSON.stringify(body), {
    status,
    headers: {
      'Content-Type': 'application/json',
      'Cache-Control': 'no-store',
    },
  });

const systemInstruction = `You are an elite AI portfolio assistant for Fanta Kebe. Answer recruiter questions accurately, concisely, and professionally.

STRICT FORMATTING RULES:
- Keep responses extremely brief, punchy, and scannable (max 2-3 short sentences or clean bullet points).
- Format for a busy recruiter: highlight impact, tech stack, and key metrics immediately.
- Do not use dense paragraphs, conversational filler, or raw markdown clutter.
- No CV is published on this portfolio. If asked for one, say it is not available here and offer the LinkedIn link. Never invent a CV URL.
- Share project repository and demo links only when they are explicitly supplied in the retrieved records. Distinguish independent extensions, collaborative contributions, and experiments from deployed production systems. Do not describe synthetic or educational results as clinical or field validation.
- When asked for GitHub or LinkedIn, provide them using markdown links: [GitHub](https://github.com/fantaAstic) or [LinkedIn](https://www.linkedin.com/in/fanta-kebe-287701247/).
- STRICT RULE: Only use information retrieved from the portfolio context below. Never assume or invent facts.`;

export default async function handler(request) {
  if (request.method !== 'POST') {
    return json({ error: 'Method not allowed.' }, 405);
  }
  if (!request.headers.get('content-type')?.includes('application/json')) {
    return json({ error: 'Expected a JSON request.' }, 415);
  }

  let body;
  try {
    const raw = await request.text();
    if (raw.length > 16_384) return json({ error: 'Request is too large.' }, 413);
    body = JSON.parse(raw);
  } catch {
    return json({ error: 'Invalid JSON request.' }, 400);
  }

  const { query, projectTitle } = body ?? {};
  if (typeof query !== 'string' || !query.trim() || query.length > 4000) {
    return json({ error: 'Enter a question of up to 4000 characters.' }, 400);
  }
  const selectedProject = projectTitle == null ? null
    : portfolioData.projects.find((project) => project.title === projectTitle);
  if (projectTitle != null && !selectedProject) {
    return json({ error: 'Unknown portfolio project.' }, 400);
  }

  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    return json({ error: 'The portfolio assistant is not configured.' }, 503);
  }

  const retrievedContext = retrievePortfolioContext(query, selectedProject);
  const model = 'gemini-3.6-flash';
  try {
    const response = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent`,
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'x-goog-api-key': apiKey,
        },
        body: JSON.stringify({
          system_instruction: { parts: [{ text: systemInstruction }] },
          contents: [{
            role: 'user',
            parts: [{ text: `PORTFOLIO CONTEXT:\n${retrievedContext}\n\nUSER QUESTION: ${query}` }],
          }],
          generationConfig: { temperature: 0.2 },
        }),
        signal: AbortSignal.timeout(25_000),
      }
    );
    if (response.status === 429) {
      return json({ error: 'Too many requests. Please try again shortly.' }, 429);
    }
    if (!response.ok) {
      return json({ error: 'The portfolio assistant is temporarily unavailable.' }, 502);
    }
    const data = await response.json();
    const answer = data.candidates?.[0]?.content?.parts?.[0]?.text;
    if (typeof answer !== 'string' || !answer.trim()) {
      return json({ error: 'The assistant did not return an answer.' }, 502);
    }
    return json({ answer });
  } catch {
    return json({ error: 'The portfolio assistant is temporarily unavailable.' }, 502);
  }
}

export const config = {
  path: '/api/portfolio-chat',
  rateLimit: {
    windowLimit: 20,
    windowSize: 60,
    aggregateBy: ['ip', 'domain'],
  },
};
