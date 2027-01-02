// Shared portfolio knowledge base for the dashboard and server-side assistant.
export const portfolioData = {
  "profile": {
    "name": "Fanta Kebe",
    "title": "Computer Scientist · MSc Applied Computational Science & Engineering",
    "summary": "Computer Science graduate and MSc student at Imperial College London with experience across machine learning, software engineering, cybersecurity and scientific computing. Interested in developing intelligent, reliable computational solutions to real-world problems.",
    "links": {
      "github": "https://github.com/fantaAstic",
      "linkedin": "https://www.linkedin.com/in/fanta-kebe-287701247/"
    }
  },
  "aboutContent": {
    "bio": "Computer Science graduate and MSc student at Imperial College London with experience across machine learning, software engineering, cybersecurity and scientific computing. Interested in developing intelligent, reliable computational solutions to real-world problems.",
    "backgroundDetails": [
      "Strong mathematical background alongside computer science, with A-levels in Mathematics, Chemistry and Economics.",
      "Experience working in both machine learning and cybersecurity/security engineering environments.",
      "Awarded the Ada Lovelace Scholarship for Women for MSc study at Imperial College London."
    ],
    "themes": [
      "Artificial Intelligence",
      "Machine Learning",
      "Software Engineering",
      "Data & NLP",
      "Cybersecurity",
      "Computational Science",
      "Automation",
      "Scientific Computing",
      "Numerical Modelling",
      "Deep Learning"
    ]
  },
  "categories": [
    {
      "id": "about",
      "title": "About",
      "description": "Background, education, and technical interests.",
      "askPrompt": "Tell me about Fanta and her technical interests."
    },
    {
      "id": "projects",
      "title": "Projects",
      "description": "Computational modelling, machine learning, research experiments and full-stack applications.",
      "askPrompt": "What are Fanta's most technically challenging projects?"
    },
    {
      "id": "experience",
      "title": "Experience",
      "description": "Professional engineering roles and internships.",
      "askPrompt": "Summarise Fanta's professional engineering experience."
    },
    {
      "id": "skills",
      "title": "Skills",
      "description": "Languages, frameworks, ML, and engineering tools.",
      "askPrompt": "What are Fanta's strongest technical skills and where has she applied them?"
    },
    {
      "id": "activities",
      "title": "Awards & Activities",
      "description": "Scholarships, hackathons, and mentoring programs.",
      "askPrompt": "Tell me about Fanta's awards and extracurricular activities."
    }
  ],
  "education": [
    {
      "university": "Imperial College London",
      "degree": "MSc Applied Computational Science & Engineering",
      "years": "2026–Present",
      "details": "Ada Lovelace Scholarship for Women"
    },
    {
      "university": "University of Warwick",
      "degree": "BSc (Hons) Computer Science",
      "years": "2022–2025"
    }
  ],
  "experience": [
    {
      "company": "Project Ndiyan",
      "role": "Lead Engineer - Software & Data Architecture",
      "years": "Aug 2026 – Oct 2026",
      "description": "Led the design of software and data architecture for an IoT-based flood monitoring and alerting system for a climate-tech startup.",
      "highlights": [
        "Designed the proposed sensor-data and flood-alerting architecture.",
        "After my role, independently developed an offline-capable prototype combining simulated sensor streams, threshold-based detection and physics-based forecasting.",
        "Verified the numerical solver against an analytical solution (maximum error 3.23 mm in the benchmark; observed convergence order 1.013). The prototype is an independent extension, not a production deployment for Ndiyan."
      ]
    },
    {
      "company": "JPMorgan Chase",
      "role": "Cybersecurity / Security Engineering",
      "years": "Sep 2025 – Jun 2026",
      "description": "Worked across security monitoring, detection engineering and automation, with a focus on improving the efficiency and reliability of security operations.",
      "highlights": [
        "Analysed security logs and alerts across AWS and GCP environments.",
        "Worked with Splunk and SIEM detection logic, suggesting improvements to rules.",
        "Reduced alert triage time by 50%+ using Python automations and SOAR workflows.",
        "Built and worked with SOAR workflows.",
        "Investigated the feasibility of machine learning-based alert grouping."
      ]
    },
    {
      "company": "JPMorgan Chase",
      "role": "Machine Learning Engineer Intern",
      "years": "Jun 2024 – Aug 2024",
      "description": "Applied machine learning and natural language processing to improve the classification of software engineering data.",
      "highlights": [
        "Developed a BERT-based model to route application bug tickets to the appropriate internal teams.",
        "Retrieved data via an internal API and prepared it for training, handling class imbalance across 35 teams.",
        "Achieved ≥75% accuracy, precision, recall and F1-score."
      ]
    },
    {
      "company": "SEO London",
      "role": "Full Stack Software Engineer",
      "years": "Jun 2023 – Sep 2023",
      "description": "Addressed the risk of phishing and malicious links by developing a full-stack web application that lets users verify URL safety in real time using Google's Safe Browsing API.",
      "highlights": [
        "Built the backend using Python, Flask, and SQLAlchemy, with a responsive frontend.",
        "Deployed the app live implementing unit tests and automating them via GitHub Actions CI.",
        "Achieved active usage by peers at SEO London."
      ]
    },
    {
      "company": "Jane Street",
      "role": "First-Year Trading and Technology Program, Developer",
      "years": "Mar 2023",
      "description": "Participated in an intensive trading and technology program, designing and optimising a Python trading bot using algorithmic strategies for financial instruments.",
      "highlights": [
        "Placed 1st in an Estimathon (mathematical puzzle-solving).",
        "Placed 2nd in an Electronic Trading Competition."
      ]
    }
  ],
  "projects": [
    {
      "title": "Deep Learning for Medical Image Reconstruction",
      "subtitle": "Chest X-ray reconstruction · MSc deep learning project · 2026",
      "description": "A controlled image reconstruction experiment using a compact feedforward neural network to recover missing pixel intensities from ChestMNIST images with approximately 40% of pixels randomly masked. The standalone notebook includes reproducible masking, checkpoint selection and evaluation against simple imputation baselines.",
      "technologies": [
        "Python",
        "PyTorch",
        "CUDA",
        "NumPy",
        "Matplotlib",
        "Deep Learning"
      ],
      "features": [
        "Trained a four-hidden-layer network on 78,468 images using GPU-accelerated PyTorch.",
        "Compared zero-fill and observed-mean imputation against raw network predictions and observed-pixel-preserving reconstructions.",
        "Selected the best checkpoint using validation loss and evaluated on 22,433 separate held-out images."
      ],
      "results": [
        "89.75% reduction in missing-pixel MSE relative to mean-fill imputation (0.048720 to 0.004992).",
        "Raw network SSIM: 0.861; observed-pixel-preserving SSIM: 0.930. Copying observed pixels back improves whole-image similarity without changing predictions at missing locations.",
        "30-epoch run: training MSE fell from 0.013140 to 0.004541; best validation loss 0.004787 at epoch 23."
      ],
      "limitations": [
        "28 × 28 resolution and synthetic random masks limit real-world applicability; reconstructed structures can be smoothed or distorted.",
        "Image similarity metrics are not clinical accuracy. This is an educational research experiment, not a diagnostic system; no clinical or external validation was performed."
      ],
      "links": [
        {
          "label": "GitHub repository",
          "url": "https://github.com/fantaAstic/medical-image-reconstruction"
        },
        {
          "label": "Dataset source",
          "url": "https://medmnist.com/"
        },
        {
          "label": "Image licence",
          "url": "https://creativecommons.org/licenses/by/4.0/"
        }
      ],
      "figures": [
        {
          "src": "/projects/medical-reconstructions.png",
          "alt": "Held-out chest X-ray examples showing originals, masked inputs and reconstruction methods",
          "caption": "Four fixed held-out examples. Images derived from ChestMNIST (MedMNIST v2; Yang et al., Scientific Data, 2023), CC BY 4.0; includes modified/masked and reconstructed variants."
        },
        {
          "src": "/projects/medical-training-curves.png",
          "alt": "Training and validation mean squared error over 30 epochs",
          "caption": "Recorded training and validation losses, with the best validation checkpoint at epoch 23."
        }
      ],
      "topics": [
        "machine learning",
        "deep learning",
        "computer vision",
        "research",
        "scientific computing"
      ],
      "aliases": [
        "medical imaging",
        "medical image",
        "chest x-ray",
        "chestmnist",
        "image reconstruction",
        "pytorch",
        "deep learning"
      ]
    },
    {
      "title": "Urban Flood Monitoring & Forecasting",
      "subtitle": "Independent extension inspired by Project Ndiyan · 2026",
      "description": "An offline-capable physics-based monitoring prototype, independently developed after my role at Project Ndiyan. It combines water-level threshold detection with an ODE-based forecast and estimated threshold-crossing time. The dashboard uses synthetic sensor readings, not real IoT hardware or field measurements.",
      "technologies": [
        "Python",
        "Streamlit",
        "NumPy",
        "Matplotlib",
        "ODEs",
        "Forward Euler"
      ],
      "features": [
        "Built manual simulation and a continuously paced synthetic sensor replay to demonstrate changing alerts over time.",
        "Extended and verified a numerical basin solver for water-level forecasts and first threshold-crossing estimates.",
        "Deployed an interactive Streamlit demo, with a local offline mode available after dependency installation."
      ],
      "results": [
        "Maximum Euler error 0.003226 m (3.23 mm) and RMSE 0.002625 m versus an analytical solution for a 24-hour benchmark with a 0.1-hour step.",
        "Observed convergence order 1.013, consistent with first-order Forward Euler convergence."
      ],
      "limitations": [
        "Single-basin model with simplified linear drainage and constant parameters over each forecast horizon. No field calibration, uncertainty estimates or external validation.",
        "The live tab is a synthetic replay; the prototype is not a production warning system and does not send external emergency alerts. Numerical verification does not establish real-world forecast accuracy."
      ],
      "links": [
        {
          "label": "GitHub repository",
          "url": "https://github.com/fantaAstic/urban-flood-monitoring"
        },
        {
          "label": "Launch live demo",
          "url": "https://urban-flood-monitoring-simulation.streamlit.app/"
        }
      ],
      "figures": [
        {
          "src": "/projects/flood-dashboard.png",
          "alt": "Flood dashboard forecast display with observed level and threshold",
          "caption": "Illustration of the prototype forecast and threshold display using simulated inputs."
        },
        {
          "src": "/projects/flood-convergence.png",
          "alt": "Numerical convergence study for the Forward Euler solver",
          "caption": "Verification experiment comparing numerical error with step size."
        }
      ],
      "topics": [
        "scientific computing",
        "numerical modelling",
        "software engineering",
        "research"
      ],
      "aliases": [
        "urban flood",
        "flood monitoring",
        "flood forecasting",
        "ndiyan",
        "drainage",
        "forward euler",
        "threshold alert",
        "ode solver"
      ]
    },
    {
      "title": "Asteroid Atmospheric Entry & Impact Simulator",
      "subtitle": "Collaborative MSc scientific computing project · 2026",
      "description": "A team-developed atmospheric entry simulator modelling the dynamics of an asteroid travelling through the atmosphere. My contributions focused on the physical model, analytical verification, tabular atmospheric extension and interactive notebook demonstration.",
      "technologies": [
        "Python",
        "NumPy",
        "Pandas",
        "Matplotlib",
        "Pytest",
        "RK4",
        "ODEs"
      ],
      "features": [
        "Implemented the seven coupled ODEs governing aerodynamic drag, ablation, gravity, lift, planetary curvature and fragmentation within the team’s RK4 integration framework.",
        "Developed log-linear atmospheric density interpolation for tabulated atmospheric data and analytical solutions for verification.",
        "Contributed physics-based tests and an interactive Jupyter notebook interface for configuring and visualising simulations."
      ],
      "limitations": [
        "Collaborative assessed project; the repository is not publicly shared, and contribution statements refer to my individual work rather than ownership of the entire simulator.",
        "The model uses idealised physical assumptions; numerical and analytical checks are not validation of real impact predictions."
      ],
      "topics": [
        "scientific computing",
        "numerical modelling",
        "research"
      ],
      "aliases": [
        "asteroid",
        "atmospheric entry",
        "impact simulator",
        "rk4",
        "fragmentation",
        "ablation"
      ]
    },
    {
      "title": "Stormwater Forecasting & Predictive Maintenance",
      "subtitle": "Exploratory supervised ML pipelines · MSc project · 2026",
      "description": "An end-to-end exploratory notebook comparing regression models for peak water levels and classification models for equipment faults. This is separate from the physics-based flood monitoring prototype.",
      "technologies": [
        "Python",
        "Scikit-learn",
        "Pandas",
        "NumPy",
        "Matplotlib",
        "Machine Learning"
      ],
      "features": [
        "Implemented data cleaning, numerical and categorical preprocessing, feature engineering and reusable estimator pipelines.",
        "Compared mean baseline, Elastic Net, decision trees and random forests for regression, with cross-validation and hyperparameter search.",
        "Compared classification baselines, KNN and random forest using precision, recall, F1 and ROC-AUC; investigated permutation feature importance and class imbalance."
      ],
      "limitations": [
        "The assessment dataset and results are not shared. The notebook can be inspected but cannot run end-to-end without authorised compatible data; no benchmark results are claimed.",
        "The corrected regression search has not been rerun. Group-aware or chronological validation and leakage checks would be required for stronger generalisation claims."
      ],
      "links": [
        {
          "label": "GitHub repository",
          "url": "https://github.com/fantaAstic/stormwater-machine-learning"
        }
      ],
      "topics": [
        "machine learning",
        "data science",
        "research"
      ],
      "aliases": [
        "stormwater",
        "predictive maintenance",
        "equipment faults",
        "elastic net",
        "random forest",
        "regression",
        "classification"
      ]
    },
    {
      "title": "Stochastic Weather Generation",
      "subtitle": "Higher-order Markov-chain simulation package · Oct 2026",
      "description": "A Python package for simulating daily wet and dry rainfall occurrence using higher-order Markov chains. It estimates transition probabilities from historical observations and evaluates whether synthetic weather sequences reproduce observed patterns.",
      "technologies": [
        "Python",
        "NumPy",
        "Pandas",
        "Matplotlib",
        "Markov Chains",
        "Pytest"
      ],
      "features": [
        "Implemented transition counting, additive smoothing and reproducible vectorised sampling across independent realisations.",
        "Evaluated model selection on historical Oxford rainfall using validation perplexity and a held-out period.",
        "Compared first- and fifth-order models over approximately 1,000-year simulations using long dry-spell statistics."
      ],
      "results": [
        "11–15× recorded speedup from vectorised sampling compared with loop-based sampling across 1,000 realisations.",
        "Fifth-order model reproduced 20.6 long dry spells per 100 years versus historical 23.12; first-order model reproduced 3.6 in the recorded simulations."
      ],
      "limitations": [
        "Models daily wet/dry occurrence, not rainfall intensity; higher-order context sparsity can reduce generalisation.",
        "Results depend on the historical record, fitted parameters, random draws and runtime environment."
      ],
      "links": [
        {
          "label": "GitHub repository",
          "url": "https://github.com/fantaAstic/weather-gen-package"
        }
      ],
      "figures": [
        {
          "src": "/projects/weather-runtime.png",
          "alt": "Runtime comparison of loop-based and vectorised sampling",
          "caption": "Recorded simulation runtimes for 1,000 independent realisations."
        },
        {
          "src": "/projects/weather-perplexity.png",
          "alt": "Validation perplexity across candidate Markov orders",
          "caption": "Model selection based on validation perplexity across orders."
        }
      ],
      "topics": [
        "scientific computing",
        "stochastic modelling",
        "research",
        "data science"
      ],
      "aliases": [
        "weather generation",
        "weathergen",
        "weather gen",
        "rainfall",
        "markov chain",
        "perplexity",
        "dry spell",
        "vectorised sampling"
      ]
    },
    {
      "title": "Interactive AI Portfolio",
      "subtitle": "Personal portfolio with a RAG assistant (Sep 2026 - Present)",
      "description": "A modern, card-based portfolio platform featuring a custom retrieval-augmented generation (RAG) assistant that answers recruiter questions using structured JSON data to help ground responses.",
      "technologies": [
        "React",
        "Tailwind CSS",
        "Vite",
        "Gemini API",
        "Retrieval-Augmented Generation"
      ],
      "features": [
        "Architected a single-source-of-truth JSON model powering both the static UI and the AI assistant.",
        "Engineered a lightweight rule-based retrieval function that maps user query intents to relevant JSON snippets.",
        "Implemented strict system instruction constraints with the Gemini API to anchor responses exclusively to retrieved data and reduce unsupported claims.",
        "Designed a responsive 70/30 split-pane interface with context-aware prompt chips that adapt based on the user's navigation state."
      ],
      "technicalAreas": {
        "Frontend Engineering": [
          "React",
          "Tailwind CSS",
          "Vite",
          "State Management"
        ],
        "Architecture & AI": [
          "Retrieval-Augmented Generation",
          "Data Modeling",
          "Gemini API Integration",
          "Prompt Engineering"
        ]
      },
      "topics": [
        "software engineering",
        "retrieval",
        "ai"
      ],
      "aliases": [
        "portfolio website",
        "rag assistant",
        "interactive ai portfolio"
      ],
      "links": [
        {
          "label": "Live portfolio",
          "url": "https://fanta-kebe-portfolio.netlify.app/"
        }
      ]
    },
    {
      "title": "Full-stack Rewards Application",
      "subtitle": "Card transaction rewards platform (Sep 2025 - Oct 2025)",
      "description": "Contributed across the stack on a collaborative project, designing database schemas, implementing business logic, and managing data persistence alongside frontend development.",
      "technologies": [
        "React",
        "Java Spring Boot",
        "MyBatis",
        "Jenkins"
      ],
      "features": [
        "Implemented business logic in Java Spring Boot.",
        "Managed data persistence with MyBatis.",
        "Built responsive frontend features in React."
      ],
      "topics": [
        "software engineering"
      ],
      "aliases": [
        "rewards application",
        "rewards platform",
        "card transaction"
      ]
    },
    {
      "title": "Module Insight",
      "subtitle": "AI-powered university feedback analysis and recommendations (Oct 2024 – Apr 2025)",
      "description": "My individual final-year project, a full-stack platform using NLP and machine learning to analyse university course feedback, help students make module choices and provide educators with actionable improvement suggestions.",
      "technologies": [
        "Python",
        "Flask",
        "React Native",
        "Expo",
        "SQLite",
        "SQLAlchemy",
        "BERT",
        "BART",
        "LDA",
        "Gemini"
      ],
      "features": [
        "Processed 58,729 reviews after initial filtering, applying sentiment and emotion classification, BART zero-shot topic classification and LDA topic modelling.",
        "Implemented rule-based personalised recommendations for students and opinion-mining-based recommendations for educators.",
        "Integrated Gemini to generate structured educator guidance and exposed precomputed insights through a Flask API and React Native/Expo interface.",
        "Achieved first-class recognition and a nomination for the European Conference on Technology Enhanced Learning 2025; this was a nomination, not a publication."
      ],
      "technicalAreas": {
        "Machine Learning": [
          "NLP",
          "Sentiment analysis",
          "BART",
          "LDA / topic modelling"
        ],
        "Engineering": [
          "Flask backend",
          "REST APIs",
          "React Native / Expo frontend",
          "Data processing"
        ]
      },
      "results": [
        "91% BART zero-shot topic classification accuracy on a manually assessed sample of 100 reviews.",
        "All 6 student testers valued navigation and selection insights in the 2025 prototype."
      ],
      "limitations": [
        "Public Coursera reviews were used as a proxy for university module feedback, not actual Warwick evaluations. Evaluation samples were small. Historical trend visualisations were withheld pending revalidation."
      ],
      "links": [
        {
          "label": "GitHub repository",
          "url": "https://github.com/fantaAstic/module-insight"
        }
      ],
      "figures": [
        {
          "src": "/projects/module-insight-poster.png",
          "alt": "Module Insight academic poster summarising methodology, architecture and evaluation",
          "caption": "Academic poster: research objectives, model selection, evaluation and software architecture."
        }
      ],
      "topics": [
        "machine learning",
        "nlp",
        "software engineering",
        "research"
      ],
      "aliases": [
        "module insight",
        "course recommendation",
        "student feedback",
        "educator guidance",
        "final year project",
        "bart",
        "lda"
      ]
    }
  ],
  "skills": {
    "Programming": [
      "Python",
      "Java",
      "JavaScript"
    ],
    "Machine Learning & AI": [
      "Natural Language Processing",
      "Machine Learning",
      "BERT / Transformers",
      "Sentiment Analysis",
      "Topic Modelling",
      "LDA",
      "BART",
      "Anomaly Detection",
      "PyTorch",
      "Scikit-learn",
      "Deep Learning",
      "Computer Vision",
      "Model Evaluation"
    ],
    "Software Engineering": [
      "REST APIs",
      "Flask",
      "Spring Boot",
      "React",
      "React Native",
      "Expo",
      "Backend Development",
      "Full-Stack Development",
      "Streamlit",
      "Git",
      "GitHub Actions",
      "Jenkins",
      "Pytest",
      "MyBatis",
      "SQLAlchemy"
    ],
    "Cybersecurity": [
      "Splunk",
      "SIEM",
      "SOAR",
      "Detection Engineering",
      "Security Automation",
      "Cloud Security",
      "AWS",
      "GCP"
    ],
    "Data & Computational": [
      "Data Processing",
      "Statistical Analysis",
      "Linear Algebra",
      "Calculus",
      "Algorithms & Data Structures",
      "Computational Science",
      "NumPy",
      "Pandas",
      "SciPy",
      "Matplotlib",
      "ODEs",
      "Numerical Verification",
      "Stochastic Modelling",
      "Markov Chains"
    ]
  },
  "activities": [
    {
      "title": "Ada Lovelace Scholarship for Women",
      "role": "Scholar",
      "date": "Awarded 2026",
      "description": "Awarded full scholarship for MSc study at Imperial College London due to exceptional academic merit."
    },
    {
      "title": "JPMorganChase Code for Good Hackathon",
      "role": "React & Firebase Developer",
      "date": "Nov 2024",
      "description": "Built a tool to help the Make-A-Wish Foundation match wish providers to individuals and locations. Led UI design and implementation in React.js and integration with backend services via Google Firebase."
    },
    {
      "title": "Google BGN Hackathon",
      "role": "Full-Stack Developer",
      "date": "Oct 2023",
      "description": "Built a web app (SQLAlchemy database, Bootstrap/HTML/JS frontend) to help first-year students discover events and reduce loneliness, ranking among the top 5 most popular applications at the hackathon."
    },
    {
      "title": "Generating Genius D&I Mentoring Platform",
      "role": "UI Developer & Presenter",
      "date": "Aug 2023 – Sep 2023",
      "description": "Nominated to develop and present a Diversity & Inclusion mentoring platform to corporate stakeholders at HSBC and National Grid. Designed the platform's frontend UI in React."
    },
    {
      "title": "Generating Genius Top 100 Future STEM Leader",
      "role": "Selected Leader",
      "date": "Feb 2021 – Aug 2022",
      "description": "Selected as one of the Top 100 Year 12s in the UK (unranked) as having exceptional academic and career potential in STEM."
    },
    {
      "title": "Kent Maps Online Project",
      "role": "Volunteer",
      "date": "Jan 2021 – Jul 2021",
      "description": "Improved user engagement on the website by developing interactive features (dynamic maps, moving images) and authoring/proofreading published articles."
    }
  ]
};
