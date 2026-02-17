export interface Question {
  id: number;
  question: string;
  options: {
    text: string;
    scores: { [key: string]: number };
  }[];
}

export const questions: Question[] = [
  {
    id: 1,
    question: "What type of work excites you the most?",
    options: [
      { text: "Creating visual designs and user experiences", scores: { "UI/UX Designer": 3, "Frontend Developer": 2 } },
      { text: "Building server logic and databases", scores: { "Backend Developer": 3, "Full Stack Developer": 2 } },
      { text: "Analyzing data and finding patterns", scores: { "Data Analyst": 3, "Business Intelligence Analyst": 2 } },
      { text: "Protecting systems from threats", scores: { "Security Engineer": 3, "Cybersecurity (Defensive)": 2 } }
    ]
  },
  {
    id: 2,
    question: "How do you prefer to solve problems?",
    options: [
      { text: "Through creative and visual solutions", scores: { "UI/UX Designer": 3, "Frontend Developer": 1 } },
      { text: "Through logical code and algorithms", scores: { "Backend Developer": 2, "Full Stack Developer": 2, "Machine Learning Engineer": 2 } },
      { text: "Through data analysis and insights", scores: { "Data Analyst": 3, "Business Intelligence Analyst": 2 } },
      { text: "Through strategic planning and coordination", scores: { "Project Manager": 3, "IT Consultant": 2 } }
    ]
  },
  {
    id: 3,
    question: "Which skill do you want to develop most?",
    options: [
      { text: "Design tools (Figma, Adobe XD)", scores: { "UI/UX Designer": 3 } },
      { text: "Programming languages (Python, Java, JavaScript)", scores: { "Backend Developer": 2, "Full Stack Developer": 2, "Frontend Developer": 2 } },
      { text: "Data tools (SQL, Excel, Tableau)", scores: { "Data Analyst": 3, "Business Intelligence Analyst": 2 } },
      { text: "Security tools and ethical hacking", scores: { "Security Engineer": 2, "Offensive (Ethical Hacking / Pen Testing)": 3 } }
    ]
  },
  {
    id: 4,
    question: "What's your ideal work environment?",
    options: [
      { text: "Collaborative team creating user-facing products", scores: { "Frontend Developer": 2, "UI/UX Designer": 2, "Full Stack Developer": 1 } },
      { text: "Independent work on complex systems", scores: { "Backend Developer": 3, "DevOps Engineer": 2 } },
      { text: "Fast-paced with lots of variety", scores: { "IT Consultant": 3, "Project Manager": 2 } },
      { text: "Focused on security and risk management", scores: { "Security Engineer": 3, "Defensive (Security Operations / Monitoring)": 2 } }
    ]
  },
  {
    id: 5,
    question: "Which technology area interests you most?",
    options: [
      { text: "Web and mobile interfaces", scores: { "Frontend Developer": 3, "UI/UX Designer": 2 } },
      { text: "Cloud platforms (AWS, Azure, GCP)", scores: { "Cloud & IT Infrastructure Specialist": 3, "DevOps Engineer": 2 } },
      { text: "Artificial Intelligence and Machine Learning", scores: { "Machine Learning Engineer": 3, "Prompt Engineer": 2 } },
      { text: "Network infrastructure and connectivity", scores: { "Network Administration": 3 } }
    ]
  },
  {
    id: 6,
    question: "How do you like to learn new things?",
    options: [
      { text: "Visual tutorials and design inspiration", scores: { "UI/UX Designer": 2, "Frontend Developer": 1 } },
      { text: "Reading documentation and experimenting with code", scores: { "Backend Developer": 2, "Full Stack Developer": 2, "DevOps Engineer": 1 } },
      { text: "Analyzing case studies and data", scores: { "Data Analyst": 2, "Business Intelligence Analyst": 2, "IT Consultant": 1 } },
      { text: "Hands-on labs and security challenges", scores: { "Offensive (Ethical Hacking / Pen Testing)": 3, "Security Engineer": 2 } }
    ]
  },
  {
    id: 7,
    question: "What motivates you in your career?",
    options: [
      { text: "Creating beautiful, intuitive experiences", scores: { "UI/UX Designer": 3, "Frontend Developer": 2 } },
      { text: "Building scalable, efficient systems", scores: { "Backend Developer": 3, "DevOps Engineer": 2, "Cloud & IT Infrastructure Specialist": 1 } },
      { text: "Discovering insights from data", scores: { "Data Analyst": 3, "Business Intelligence Analyst": 2, "Machine Learning Engineer": 1 } },
      { text: "Protecting organizations from cyber threats", scores: { "Security Engineer": 3, "Defensive (Security Operations / Monitoring)": 2, "Offensive (Ethical Hacking / Pen Testing)": 2 } }
    ]
  },
  {
    id: 8,
    question: "Which project sounds most appealing?",
    options: [
      { text: "Redesigning a mobile app interface", scores: { "UI/UX Designer": 3, "Frontend Developer": 2 } },
      { text: "Building an API for a web service", scores: { "Backend Developer": 3, "Full Stack Developer": 2 } },
      { text: "Creating a dashboard to visualize sales data", scores: { "Business Intelligence Analyst": 3, "Data Analyst": 2 } },
      { text: "Setting up automated deployment pipelines", scores: { "DevOps Engineer": 3, "Cloud & IT Infrastructure Specialist": 2 } }
    ]
  },
  {
    id: 9,
    question: "How comfortable are you with mathematics and statistics?",
    options: [
      { text: "Not my strength, prefer creative work", scores: { "UI/UX Designer": 2, "Frontend Developer": 1 } },
      { text: "Comfortable with logic and algorithms", scores: { "Backend Developer": 2, "Full Stack Developer": 1, "DevOps Engineer": 1 } },
      { text: "Very comfortable, I enjoy working with numbers", scores: { "Data Analyst": 3, "Machine Learning Engineer": 3, "Business Intelligence Analyst": 2 } },
      { text: "Moderate, I can learn what I need", scores: { "Project Manager": 1, "IT Consultant": 1, "Network Administration": 1 } }
    ]
  },
  {
    id: 10,
    question: "What's your approach to teamwork?",
    options: [
      { text: "I love collaborating and leading discussions", scores: { "Project Manager": 3, "IT Consultant": 2, "UI/UX Designer": 1 } },
      { text: "I prefer working independently with occasional check-ins", scores: { "Backend Developer": 2, "Data Analyst": 2, "DevOps Engineer": 1 } },
      { text: "I enjoy pair programming and code reviews", scores: { "Full Stack Developer": 2, "Frontend Developer": 2, "Backend Developer": 1 } },
      { text: "I like teaching and mentoring others", scores: { "IT Consultant": 2, "Project Manager": 2 } }
    ]
  },
  {
    id: 11,
    question: "Which challenge excites you most?",
    options: [
      { text: "Making complex systems easy to use", scores: { "UI/UX Designer": 3, "Frontend Developer": 2 } },
      { text: "Optimizing performance and scalability", scores: { "Backend Developer": 3, "DevOps Engineer": 2, "Cloud & IT Infrastructure Specialist": 2 } },
      { text: "Finding vulnerabilities before hackers do", scores: { "Offensive (Ethical Hacking / Pen Testing)": 3, "Security Engineer": 2 } },
      { text: "Training AI models to solve real problems", scores: { "Machine Learning Engineer": 3, "Prompt Engineer": 2 } }
    ]
  },
  {
    id: 12,
    question: "What type of tools do you enjoy using?",
    options: [
      { text: "Design and prototyping tools", scores: { "UI/UX Designer": 3 } },
      { text: "Code editors and version control", scores: { "Backend Developer": 2, "Frontend Developer": 2, "Full Stack Developer": 2 } },
      { text: "Data visualization and BI platforms", scores: { "Business Intelligence Analyst": 3, "Data Analyst": 2 } },
      { text: "Security scanners and penetration testing tools", scores: { "Offensive (Ethical Hacking / Pen Testing)": 3, "Security Engineer": 2 } }
    ]
  },
  {
    id: 13,
    question: "How do you handle repetitive tasks?",
    options: [
      { text: "I find ways to make them more creative", scores: { "UI/UX Designer": 2, "Frontend Developer": 1 } },
      { text: "I automate them with scripts", scores: { "DevOps Engineer": 3, "Backend Developer": 2, "Cloud & IT Infrastructure Specialist": 2 } },
      { text: "I create processes and documentation", scores: { "Project Manager": 2, "IT Consultant": 2 } },
      { text: "I analyze patterns to improve efficiency", scores: { "Data Analyst": 2, "Business Intelligence Analyst": 2 } }
    ]
  },
  {
    id: 14,
    question: "What's your preferred programming focus?",
    options: [
      { text: "Frontend (HTML, CSS, JavaScript, React)", scores: { "Frontend Developer": 3, "Full Stack Developer": 2 } },
      { text: "Backend (Python, Java, Node.js, databases)", scores: { "Backend Developer": 3, "Full Stack Developer": 2 } },
      { text: "Both frontend and backend equally", scores: { "Full Stack Developer": 3 } },
      { text: "Infrastructure as code and automation", scores: { "DevOps Engineer": 3, "Cloud & IT Infrastructure Specialist": 2 } }
    ]
  },
  {
    id: 15,
    question: "Which certification interests you most?",
    options: [
      { text: "AWS/Azure/GCP Cloud certifications", scores: { "Cloud & IT Infrastructure Specialist": 3, "DevOps Engineer": 2 } },
      { text: "Security certifications (CEH, CISSP, Security+)", scores: { "Security Engineer": 3, "Offensive (Ethical Hacking / Pen Testing)": 2, "Defensive (Security Operations / Monitoring)": 2 } },
      { text: "Network certifications (CCNA, Network+)", scores: { "Network Administration": 3 } },
      { text: "Project management (PMP, Agile, Scrum)", scores: { "Project Manager": 3, "IT Consultant": 1 } }
    ]
  },
  {
    id: 16,
    question: "What's your ideal project outcome?",
    options: [
      { text: "A beautiful, user-friendly interface", scores: { "UI/UX Designer": 3, "Frontend Developer": 2 } },
      { text: "A robust, scalable backend system", scores: { "Backend Developer": 3, "Cloud & IT Infrastructure Specialist": 2 } },
      { text: "Actionable insights from data analysis", scores: { "Data Analyst": 3, "Business Intelligence Analyst": 2 } },
      { text: "A secure, protected system", scores: { "Security Engineer": 3, "Defensive (Security Operations / Monitoring)": 2 } }
    ]
  },
  {
    id: 17,
    question: "How do you stay updated with technology?",
    options: [
      { text: "Design blogs and UI/UX communities", scores: { "UI/UX Designer": 2 } },
      { text: "Tech blogs, GitHub, and coding communities", scores: { "Backend Developer": 2, "Frontend Developer": 2, "Full Stack Developer": 2 } },
      { text: "Security news and vulnerability databases", scores: { "Security Engineer": 2, "Offensive (Ethical Hacking / Pen Testing)": 2, "Defensive (Security Operations / Monitoring)": 2 } },
      { text: "AI research papers and ML communities", scores: { "Machine Learning Engineer": 3, "Prompt Engineer": 2 } }
    ]
  },
  {
    id: 18,
    question: "What's your approach to problem-solving under pressure?",
    options: [
      { text: "I stay calm and coordinate with the team", scores: { "Project Manager": 3, "IT Consultant": 2 } },
      { text: "I dive into logs and debug systematically", scores: { "Backend Developer": 2, "DevOps Engineer": 2, "Full Stack Developer": 1 } },
      { text: "I analyze the situation and respond to threats", scores: { "Defensive (Security Operations / Monitoring)": 3, "Security Engineer": 2 } },
      { text: "I check network connectivity and infrastructure", scores: { "Network Administration": 3, "Cloud & IT Infrastructure Specialist": 2 } }
    ]
  },
  {
    id: 19,
    question: "Which work style suits you best?",
    options: [
      { text: "Creative and iterative design process", scores: { "UI/UX Designer": 3, "Frontend Developer": 1 } },
      { text: "Structured development with clear requirements", scores: { "Backend Developer": 2, "Full Stack Developer": 2 } },
      { text: "Exploratory analysis and experimentation", scores: { "Data Analyst": 2, "Machine Learning Engineer": 2, "Business Intelligence Analyst": 1 } },
      { text: "Proactive monitoring and incident response", scores: { "Defensive (Security Operations / Monitoring)": 3, "DevOps Engineer": 2, "Network Administration": 2 } }
    ]
  },
  {
    id: 20,
    question: "What's your long-term career vision?",
    options: [
      { text: "Leading design teams and shaping product vision", scores: { "UI/UX Designer": 2, "Project Manager": 2 } },
      { text: "Becoming a technical architect or CTO", scores: { "Full Stack Developer": 2, "Backend Developer": 2, "Cloud & IT Infrastructure Specialist": 2 } },
      { text: "Specializing in AI/ML and cutting-edge tech", scores: { "Machine Learning Engineer": 3, "Prompt Engineer": 2 } },
      { text: "Consulting and advising organizations", scores: { "IT Consultant": 3, "Project Manager": 2, "Security Engineer": 1 } }
    ]
  }
];

export const careerPaths = [
  "Project Manager",
  "IT Consultant",
  "UI/UX Designer",
  "Frontend Developer",
  "Backend Developer",
  "Full Stack Developer",
  "Security Engineer",
  "Data Analyst",
  "Business Intelligence Analyst",
  "Machine Learning Engineer",
  "Prompt Engineer",
  "Network Administration",
  "Offensive (Ethical Hacking / Pen Testing)",
  "Defensive (Security Operations / Monitoring)",
  "Cloud & IT Infrastructure Specialist",
  "DevOps Engineer"
];
