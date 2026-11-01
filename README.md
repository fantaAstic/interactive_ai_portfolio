
# Fanta Kebe | Interactive Portfolio

**An AI-powered personal portfolio that combines traditional navigation with a conversational interface for exploring my work.**

🌐 **[View Live Portfolio](https://fanta-kebe-portfolio.netlify.app/)**

## Overview

I'm Fanta, a Computer Science graduate from the University of Warwick, currently pursuing an MSc in Applied Computational Science and Engineering at Imperial College London.

My background spans software engineering, machine learning, cybersecurity and computational science.

I built this portfolio to go beyond the traditional format of static pages and project listings. Instead, I wanted to create an interactive experience that allows visitors to explore my background in whichever way works best for them: **browsing through a structured interface or asking questions directly.**

The result is a dashboard-inspired portfolio integrated with a context-aware AI assistant powered by Google Gemini.

## Features

### Interactive Dashboard

A clean, card-based interface organised into four main sections:

- **About** — Background, education and interests.
- **Projects** — Technical projects, implementation details and outcomes.
- **Experience** — Professional experience and engineering contributions.
- **Skills** — Technologies, frameworks and areas of expertise.

### AI Portfolio Assistant

An integrated conversational assistant powered by **Google Gemini**, allowing visitors to ask natural-language questions about my experience.

Example questions:

- What experience does Fanta have in machine learning?
- Which programming languages and frameworks has she used?
- Tell me about the Module Insight project.
- What experience is most relevant to a software engineering role?
- What has she worked on involving climate technology?

The assistant is designed to answer using information from the portfolio rather than performing general web searches.

### Context-Aware Interactions

The portfolio integrates traditional navigation with conversational exploration.

- **Suggested questions** help visitors discover relevant information.
- **Contextual prompts** allow visitors to ask questions about specific sections.
- **Card interactions** provide shortcuts between exploring content and asking the assistant.
- **Responsive layout** adapts the experience across desktop and mobile devices.

## Architecture

A key architectural decision was to maintain a **single source of truth** for portfolio information.

Both the website and the AI assistant are designed to consume the same structured portfolio data, rather than maintaining separate content sources.

```text
                  Portfolio Data
                         |
              +----------+----------+
              |                     |
              v                     v
         Portfolio UI         AI Assistant
              |                     |
              v                     v
        Browse Content       Context Retrieval
                                    |
                                    v
                              Google Gemini
                                    |
                                    v
                             Grounded Response
```

### AI Assistant Workflow

The conversational assistant follows a retrieval-based approach:

1. A visitor submits a natural-language question.
2. Relevant information is identified from the portfolio dataset.
3. The retrieved information is provided as context to Google Gemini.
4. Gemini generates a response grounded in that context.
5. The answer is displayed within the portfolio interface.

The assistant is instructed to avoid unsupported claims and acknowledge when information is unavailable.

This approach aims to reduce hallucinations while keeping the assistant focused on its intended purpose.

## Technical Highlights

### Single Source of Truth

Portfolio content is maintained separately from the interface and reused across the website and AI assistant.

This reduces duplication, simplifies updates and helps keep information consistent.

### Grounded AI Integration

Rather than creating a general-purpose chatbot, I designed the assistant around a specific knowledge domain: my professional and technical background.

Google Gemini handles natural-language response generation, while portfolio-specific context provides the information used to formulate answers.

### Contextual User Experience

The AI assistant complements traditional navigation rather than replacing it.

Visitors can explore projects directly or ask follow-up questions to understand specific technologies, responsibilities and engineering decisions.

### Lightweight Architecture

Given the relatively small portfolio knowledge base, the architecture prioritises straightforward context retrieval over introducing unnecessary infrastructure.

This keeps the system maintainable while allowing room for future improvements.

## Featured Work

The portfolio brings together projects and experience across several technical areas:

- **Module Insight** — An NLP-powered platform for analysing student feedback and generating personalised university module recommendations.
- **Project Ndiyan** — Climate-tech engineering involving IoT infrastructure, environmental monitoring and flood-risk systems.
- **JPMorganChase** — Machine learning engineering, security monitoring and Python-based security automation.

## Future Improvements

- Expand project case studies with architecture diagrams and implementation details.
- Introduce source references linking AI responses to portfolio sections.
- Improve retrieval accuracy and evaluate response grounding.
- Continue refining accessibility, performance and mobile interactions.

## Live Website

**[fanta-kebe-portfolio.netlify.app](https://fanta-kebe-portfolio.netlify.app/)**

## Author

**Fanta Kebe**

Computer Science, University of Warwick  
MSc Applied Computational Science and Engineering, Imperial College London

Software Engineering | Machine Learning | Computational Science
