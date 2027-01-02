import { portfolioData } from '../data/portfolio.js';

// Normalise punctuation, hyphens and case without fuzzy substring matches
// (for example, "ml" must not match an unrelated word).
const normalise = text => String(text).toLowerCase()
  .replace(/[^a-z0-9]+/g, ' ')
  .trim();
const contains = (q, term) => {
  const needle = normalise(term);
  return Boolean(needle) && (' ' + q + ' ').includes(' ' + needle + ' ');
};
const matchesAny = (q, terms) => terms.some(term => contains(q, term));

export function retrievePortfolioContext(query, selectedProject) {
  const q = normalise(query);

  // There is no publicly hosted CV. Answer with an available contact channel.
  if (matchesAny(q, ['cv', 'resume', 'curriculum vitae'])) {
    return JSON.stringify({
      category: 'CV availability',
      data: { message: 'A downloadable CV is not published on this portfolio.', linkedin: portfolioData.profile.links.linkedin }
    }, null, 2);
  }

  if (selectedProject) {
    return JSON.stringify(selectedProject, null, 2);
  }

  const contextSnippets = [];
  const add = (category, data) => contextSnippets.push({ category, data });
  const projects = portfolioData.projects;
  const projectMatches = projects.filter(project =>
    matchesAny(q, [project.title, ...(project.aliases || [])])
  );

  if (projectMatches.length) add('Matching project case studies', projectMatches);

  const mlQuery = matchesAny(q, [
    'ml', 'ai', 'machine learning', 'deep learning', 'computer vision', 'nlp',
    'bert', 'transformer', 'transformers', 'pytorch', 'scikit learn', 'model training', 'model evaluation'
  ]);
  if (mlQuery) {
    const mlProjects = projects.filter(p => p.topics?.some(topic =>
      ['machine learning', 'deep learning', 'nlp', 'computer vision', 'ai'].includes(topic)
    ));
    const mlExp = portfolioData.experience.filter(e => e.role.toLowerCase().includes('machine learning'));
    add('Machine Learning Projects & Experience', { mlProjects, mlExp });
  }

  if (matchesAny(q, [
    'research', 'scientific computing', 'computational science', 'numerical modelling',
    'numerical methods', 'simulation', 'simulations', 'ode', 'odes', 'stochastic', 'markov',
    'probabilistic modelling', 'physics', 'convergence', 'solver', 'experiments'
  ])) {
    add('Research & Scientific Computing', projects.filter(p => p.topics?.some(topic =>
      ['research', 'scientific computing', 'numerical modelling', 'stochastic modelling'].includes(topic)
    )));
  }

  if (matchesAny(q, ['swe', 'software', 'full stack', 'code', 'build', 'react', 'backend', 'frontend'])) {
    add('Software Engineering & Projects', {
      projects: projects.filter(p => p.topics?.includes('software engineering')),
      experience: portfolioData.experience
    });
  }

  if (matchesAny(q, ['project', 'projects', 'portfolio', 'case study', 'case studies', 'strongest projects'])) {
    // Named case studies have already been retrieved in full.
    if (!projectMatches.length) add('Project case studies', projects);
  }
  if (matchesAny(q, ['experience', 'employment', 'roles', 'internship', 'internships', 'career', 'work history'])) {
    add('Professional Experience', portfolioData.experience);
  }
  if (matchesAny(q, ['security', 'cyber', 'cybersecurity', 'splunk', 'jpmorgan', 'soar'])) {
    add('Cybersecurity & Experience', portfolioData.experience.filter(e => e.company.toLowerCase().includes('jpmorgan')));
  }
  if (matchesAny(q, ['skill', 'skills', 'languages', 'technologies', 'tech stack'])) {
    add('Technical Skills', portfolioData.skills);
  }
  if (matchesAny(q, ['education', 'degree', 'imperial', 'warwick', 'scholarship', 'graduation', 'msc'])) {
    add('Education & Background', portfolioData.education);
  }
  if (matchesAny(q, ['award', 'awards', 'hackathon', 'hackathons', 'extracurricular', 'activities', 'leadership', 'scholarship'])) {
    add('Awards & Activities', portfolioData.activities);
  }
  if (matchesAny(q, ['link', 'links', 'profile', 'github', 'linkedin', 'repository', 'repo', 'contact'])) {
    add('Profile Links', portfolioData.profile.links);
    if (!projectMatches.length && matchesAny(q, ['github', 'repository', 'repo', 'links'])) {
      add('Published project links', projects.filter(p => p.links?.length).map(p => ({ title: p.title, links: p.links })));
    }
  }
  if (matchesAny(q, ['about', 'background', 'interests', 'motivation'])) {
    add('Profile & Background', { profile: portfolioData.profile, about: portfolioData.aboutContent, education: portfolioData.education });
  }

  if (contextSnippets.length === 0) {
    // Full records, not only titles: an unfamiliar question can still be grounded.
    add('General Portfolio Overview', {
      profile: portfolioData.profile,
      about: portfolioData.aboutContent,
      education: portfolioData.education,
      experience: portfolioData.experience,
      projects,
      skills: portfolioData.skills,
      activities: portfolioData.activities
    });
  }

  return JSON.stringify(contextSnippets, null, 2);
}
