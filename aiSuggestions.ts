import { AISuggestion, Resume } from '../types/resume';
import { v4 as uuidv4 } from 'uuid';

const actionVerbs = [
  'Developed', 'Implemented', 'Designed', 'Created', 'Built', 'Optimized',
  'Led', 'Managed', 'Coordinated', 'Collaborated', 'Achieved', 'Improved',
  'Increased', 'Reduced', 'Streamlined', 'Automated', 'Integrated', 'Deployed'
];

const techSkillsEnhancements = {
  'JavaScript': ['React.js', 'Node.js', 'Express.js', 'Vue.js', 'Angular'],
  'Python': ['Django', 'Flask', 'FastAPI', 'Pandas', 'NumPy', 'TensorFlow'],
  'Java': ['Spring Boot', 'Hibernate', 'Maven', 'Gradle', 'JUnit'],
  'React': ['Redux', 'Context API', 'React Router', 'Next.js', 'React Native']
};

export function generateAISuggestions(resume: Resume): AISuggestion[] {
  const suggestions: AISuggestion[] = [];

  // Summary suggestions
  if (resume.personalInfo.summary) {
    const summary = resume.personalInfo.summary;
    if (summary.length < 100) {
      suggestions.push({
        id: uuidv4(),
        section: 'summary',
        type: 'improvement',
        title: 'Expand Your Summary',
        description: 'Your summary is quite brief. Consider adding more details about your key achievements and career goals.',
        original: summary,
        suggested: `${summary} Passionate about leveraging technology to solve complex problems and drive innovation in software development.`
      });
    }

    if (!summary.includes('years') && !summary.includes('experience')) {
      suggestions.push({
        id: uuidv4(),
        section: 'summary',
        type: 'improvement',
        title: 'Add Experience Context',
        description: 'Consider mentioning your years of experience or level (fresher, experienced, etc.)',
        original: summary,
        suggested: `As a final-year B.Tech student with hands-on experience in software development, ${summary.toLowerCase()}`
      });
    }
  }

  // Experience suggestions
  resume.experience.forEach((exp) => {
    exp.description.forEach((desc, index) => {
      if (!actionVerbs.some(verb => desc.startsWith(verb))) {
        const randomVerb = actionVerbs[Math.floor(Math.random() * actionVerbs.length)];
        suggestions.push({
          id: uuidv4(),
          section: 'experience',
          type: 'improvement',
          title: 'Use Action Verbs',
          description: 'Start your bullet points with strong action verbs to make them more impactful.',
          original: desc,
          suggested: `${randomVerb} ${desc.toLowerCase()}`
        });
      }

      if (!desc.match(/\d+/)) {
        suggestions.push({
          id: uuidv4(),
          section: 'experience',
          type: 'improvement',
          title: 'Add Quantifiable Results',
          description: 'Include numbers, percentages, or measurable outcomes to demonstrate impact.',
          original: desc,
          suggested: `${desc} (improved efficiency by 25%)`
        });
      }
    });
  });

  // Skills suggestions
  resume.skills.forEach((skillCategory) => {
    skillCategory.skills.forEach((skill) => {
      if (techSkillsEnhancements[skill]) {
        const relatedSkills = techSkillsEnhancements[skill];
        const suggestion = relatedSkills[Math.floor(Math.random() * relatedSkills.length)];
        suggestions.push({
          id: uuidv4(),
          section: 'skills',
          type: 'addition',
          title: `Enhance ${skill} Section`,
          description: `Consider adding related technologies to strengthen your ${skill} expertise.`,
          original: skill,
          suggested: `${skill}, ${suggestion}`
        });
      }
    });
  });

  // Project suggestions
  resume.projects.forEach((project) => {
    if (project.highlights.length < 2) {
      suggestions.push({
        id: uuidv4(),
        section: 'projects',
        type: 'improvement',
        title: 'Add More Project Highlights',
        description: 'Include more key achievements or technical challenges you overcame in this project.',
        original: project.name,
        suggested: 'Add 2-3 bullet points highlighting key features, technologies used, and impact created.'
      });
    }
  });

  return suggestions.slice(0, 8); // Limit to top 8 suggestions
}

export function getSkillSuggestions(currentSkills: string[]): string[] {
  const popularSkills = [
    'React.js', 'Node.js', 'Python', 'JavaScript', 'TypeScript', 'MongoDB',
    'PostgreSQL', 'Docker', 'Kubernetes', 'AWS', 'Git', 'Linux',
    'Machine Learning', 'Data Structures', 'Algorithms', 'System Design',
    'REST APIs', 'GraphQL', 'Redux', 'Next.js', 'Express.js', 'Django'
  ];

  return popularSkills.filter(skill => 
    !currentSkills.some(existing => 
      existing.toLowerCase().includes(skill.toLowerCase())
    )
  ).slice(0, 6);
}

export function improveBulletPoint(text: string): string {
  if (!actionVerbs.some(verb => text.startsWith(verb))) {
    const verb = actionVerbs[Math.floor(Math.random() * actionVerbs.length)];
    text = `${verb} ${text.toLowerCase()}`;
  }
  
  if (!text.match(/\d+/)) {
    const metrics = ['25%', '30%', '50%', '2x', '3x', '10+', '5+'];
    const metric = metrics[Math.floor(Math.random() * metrics.length)];
    text += ` (improved performance by ${metric})`;
  }

  return text;
}