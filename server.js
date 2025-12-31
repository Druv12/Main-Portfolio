const express = require('express');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

// Set EJS as templating engine
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

// Serve static files
app.use(express.static(path.join(__dirname, 'public')));

// Portfolio data
const portfolioData = {
  personal: {
    name: 'Druv Mishra',
    title: 'Data Analyst | Cloud Enthusiast | Developer',
    location: 'Andaman & Nicobar Islands',
    email: 'druvmishra2018@gmail.com',
    phone: '+91 8900923301',
    linkedin: 'https://linkedin.com/in/druv-mishra',
    github: 'https://github.com/Druv12'
  },

  summary: 'Motivated MCA (Data Science) graduate with hands-on experience in Power BI, Python, SQL, Java, Web Development, and Cloud Computing. Skilled in building dashboards, analytical solutions, and responsive web applications. Completed multiple virtual and live internships in Cloud Computing, Power BI Analytics, and Business Problem-Solving, strengthening real-world technical skills.',

  skills: [
    {
      category: 'Programming Languages',
      icon: '💻',
      items: ['Python', 'Java', 'SQL', 'JavaScript', 'HTML', 'CSS']
    },
    {
      category: 'Data Analytics & BI',
      icon: '📊',
      items: ['Power BI', 'Excel (Advanced)', 'DAX', 'Data Visualization', 'Pivot Tables', 'Data Cleaning']
    },
    {
      category: 'Database Management',
      icon: '🗄️',
      items: ['MySQL', 'Firebase', 'Database Design', 'Query Optimization']
    },
    {
      category: 'Cloud & DevOps',
      icon: '☁️',
      items: ['AWS Fundamentals', 'Cloud Architecture', 'Container Basics', 'IaaS Concepts']
    },
    {
      category: 'Development Tools',
      icon: '🛠️',
      items: ['Git & GitHub', 'VS Code', 'Jupyter Notebook', 'Bootstrap', 'Android Studio']
    },
    {
      category: 'Professional Skills',
      icon: '🎯',
      items: ['Problem Solving', 'Communication', 'Teamwork', 'Time Management', 'Adaptability']
    }
  ],

  experiences: [
    {
      title: 'Cloud Computing Intern',
      company: 'NS Technologies / Intern Stump',
      partnership: 'AICTE Collaboration',
      period: 'May 2025 – July 2025',
      location: 'Virtual',
      achievements: [
        'Completed a 2-month cloud computing internship focused on cloud fundamentals, virtualization, compute, storage, networking, and deployment models',
        'Worked on hands-on tasks involving IaaS concepts, server provisioning, container basics, load balancing, and cloud security fundamentals',
        'Built and deployed small cloud-based applications, gaining practical understanding of scalable architectures and cloud workflow management',
        'Strengthened understanding of AWS-aligned cloud concepts, monitoring tools, and real-world cloud use cases'
      ]
    },
    {
      title: 'Power BI Analyst',
      company: 'PwC Switzerland',
      partnership: 'Forage Virtual Experience Program',
      period: 'August 2024',
      location: 'Virtual',
      achievements: [
        'Performed a client-focused Power BI simulation replicating PwC\'s analytics workflow',
        'Cleaned, transformed, and modeled datasets to generate interactive dashboards and business insights',
        'Delivered analysis on KPIs, customer segmentation, and performance trends following PwC\'s consulting standards',
        'Improved skills in DAX, visualization design, insights writing, and stakeholder-ready reporting'
      ]
    }
  ],

  projects: [
    {
      title: 'Sales Data Visualization Dashboard',
      category: 'Business Intelligence',
      tech: ['Power BI', 'DAX', 'Power Query', 'Excel'],
      description: 'Built an interactive dashboard analyzing sales trends, revenue distribution, and top-performing categories using Power Query + DAX.',
      highlights: ['Interactive Visualizations', 'KPI Tracking', 'Business Insights']
    },
    {
      title: 'Lucky Travels Website',
      category: 'Web Development',
      tech: ['HTML5', 'CSS3', 'JavaScript', 'Bootstrap'],
      description: 'Developed a responsive static website with image sliders, form interactions, and mobile-friendly layouts.',
      highlights: ['Responsive Design', 'User Experience', 'Cross-platform']
    },
    {
      title: 'E-Commerce Sales Analysis',
      category: 'Data Science',
      tech: ['Python', 'Pandas', 'NumPy', 'Matplotlib', 'Seaborn'],
      description: 'Performed EDA to visualize customer and sales patterns using Python data analysis libraries.',
      highlights: ['Data Mining', 'Pattern Recognition', 'Visualization']
    },
    {
      title: 'GST Calculator',
      category: 'Application Development',
      tech: ['Java', 'Python', 'OOP'],
      description: 'Created a console-based application to compute GST for multiple categories with reusable functions and input validation.',
      highlights: ['Automation', 'Validation', 'Scalability']
    },
    {
      title: 'Stress Control App',
      category: 'Health Tech',
      tech: ['Java', 'Console Interface'],
      description: 'Designed a simple console-based mental wellness tool with guided exercises.',
      highlights: ['User-Centric', 'Health Focus', 'Interactive']
    },
    {
      title: 'Portfolio Website',
      category: 'Web Development',
      tech: ['Node.js', 'EJS', 'CSS3'],
      description: 'Developed a professional portfolio showcasing skills, projects, and contact information.',
      highlights: ['Professional Design', 'Responsive', 'Modern']
    }
  ],

  education: [
    {
      degree: 'Master of Computer Applications',
      specialization: 'Data Science',
      institution: 'KL University',
      grade: '8.0 CGPA',
      period: '2023 - 2025',
      status: 'In Progress'
    },
    {
      degree: 'Bachelor of Commerce',
      specialization: 'Marketing',
      institution: 'Krupanadhi Degree College',
      grade: '8.0 CGPA',
      period: '2020 - 2023',
      status: 'Completed'
    }
  ],

  certifications: [
    { name: 'Java Programming + DSA', provider: 'Apna College', category: 'Programming' },
    { name: 'Full Stack Web Development', provider: 'Apna College', category: 'Development' },
    { name: 'Intermediate Machine Learning', provider: 'Simplilearn', category: 'Data Science' },
    { name: 'Python for Beginners', provider: 'Coursera', category: 'Programming' },
    { name: 'Power BI Fundamentals', provider: 'Skill Course', category: 'Analytics' },
    { name: 'Excel for Data Science', provider: 'Skill Course', category: 'Analytics' },
    { name: 'Android App Development (Kotlin)', provider: 'Udemy', category: 'Development' },
    { name: 'Introduction to Prompt Engineering', provider: 'Skill Course', category: 'AI/ML' }
  ]
};

// Routes
app.get('/', (req, res) => {
  res.render('index', { data: portfolioData });
});

// Start server
app.listen(PORT, () => {
  console.log(`✅ Portfolio server running on http://localhost:${PORT}`);
});