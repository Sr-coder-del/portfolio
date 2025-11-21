import React from 'react';
import { AppBar, Toolbar, Typography, Button, Container, Grid, Box, Card, CardContent, Chip, Avatar, IconButton } from '@mui/material';
import { Mail, Phone, LocationOn, Code, School, Work, Insights, Web, Storage, Star } from '@mui/icons-material';

// --- Data extracted from the updated resume ---
const profileData = {
  name: "SRUSHTI DS",
  title: "Full Stack Developer & Data Analyst",
  objective: "Enthusiastic and motivated Full Stack Developer. Proficient in both front-end and back-end development and database management. Eager to enhance my skills and contribute to dynamic development teams by solving real-world challenges with scalable solutions.",
  location: "Mysore",
  email: "ssrushti539@gmail.com",
  mobile: "(+91) 7795511059",
  linkedin: "https://www.linkedin.com/in/srushti-d-s-a23298236/",
};

const skills = {
  programming: ['Java', 'PHP', 'JavaScript', 'HTML', 'CSS'],
  frameworks: ['ReactJS', 'Spring Boot', 'Laravel'],
  database: ['SQL'],
  dataAnalysis: ['PowerBI', 'Excel', 'Data Analytics'],
  other: ['Generative AI Concepts'],
};

const projects = [
  {
    title: "School Management System",
    description: "Implemented using React and Laravel, implementing CRUD operations and RESTful APIs for efficient student, teacher, and class management.",
    tags: ["ReactJS", "Laravel", "CRUD", "RESTful APIs", "Full Stack"],
    icon: Web,
  },
  {
    title: "Karnataka State Education System Analysis using PowerBI",
    description: "Focused on analysing the education system of Karnataka using real-time datasets. Collected and visualized data related to school enrollment, literacy rates and infrastructure facilities across different districts.",
    tags: ["PowerBI", "Data Analysis", "Visualization"],
    icon: Insights,
  },
  {
    title: "Book Shop Inventory Management System",
    description: "Developed a web based inventory system.",
    tags: ["Web Development", "Inventory Management"],
    icon: Storage,
  },
  {
    title: "Coffee Shop Sales Using Excel",
    description: "Analysing Coffee shop sales data using Excel identifying trends peak sales period, and customer preferences.",
    tags: ["Excel", "Data Analysis", "Reporting"],
    icon: Star,
  },
];

const experience = [
  {
    role: "Full Stack Developer",
    company: "JayBlues Technologies, Mysore (On-site)",
    duration: "Oct 2025 - Present",
    details: [
      "Developing responsive web applications using React.js on the frontend and Laravel on the backend.",
      "Creating and maintaining backend modules in Laravel including authentication, CRUD operations, and API routes.",
      "Collaborating with designers and backend teams to deliver smooth and scalable full stack features.",
    ],
  },
  {
    role: "Java Full Stack Development Intern",
    company: "Jay Blues Technology, Mysore",
    duration: "During Internship Period",
    details: [
      "Worked on both Frontend and Backend development.",
    ],
  },
  {
    role: "Data Analytics Intern",
    company: "Honeywell ICT Academy",
    duration: "During Internship Period",
    details: [
      "Learned data processing, visualization, statistical analysis and using tools like PowerBI and Excel.",
    ],
  },
];

const education = {
  degree: "Bachelor of Engineering (CSE)",
  college: "Government Engineering College, Hassan",
  cgpa: "8.39",
  year: "2021-2025",
};
// --- End of Data ---

const Section = ({ id, icon: Icon, title, children }) => (
  <Box id={id} sx={{ py: 6 }}>
    <Typography variant="h4" component="h2" gutterBottom sx={{ color: 'primary.main', fontWeight: 'bold', mb: 4, display: 'flex', alignItems: 'center', borderBottom: '2px solid #e0e0e0', pb: 1 }}>
      <Icon sx={{ mr: 1, color: 'secondary.main' }} />
      {title}
    </Typography>
    {children}
  </Box>
);

const ProjectCard = ({ project }) => (
  <Card variant="outlined" sx={{ height: '100%', display: 'flex', flexDirection: 'column', transition: '0.3s', '&:hover': { boxShadow: 6, transform: 'scale(1.02)' } }}>
    <CardContent sx={{ flexGrow: 1 }}>
      <Box sx={{ display: 'flex', alignItems: 'center', mb: 1 }}>
        <project.icon sx={{ color: 'primary.main', mr: 1 }} />
        <Typography variant="h6" component="h3" sx={{ fontWeight: 'medium' }}>
          {project.title}
        </Typography>
      </Box>
      <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
        {project.description}
      </Typography>
      <Box sx={{ mt: 1, display: 'flex', flexWrap: 'wrap', gap: 1 }}>
        {project.tags.map((tag, index) => (
          <Chip key={index} label={tag} size="small" color="primary" variant="outlined" />
        ))}
      </Box>
    </CardContent>
  </Card>
);

const SkillChip = ({ skill }) => (
  <Chip label={skill} color="secondary" size="medium" sx={{ m: 0.5, fontWeight: 'bold' }} />
);

const ExperienceItem = ({ item }) => (
  <Box sx={{ mb: 4, borderLeft: '3px solid #673ab7', pl: 2, position: 'relative' }}>
    <Typography variant="h6" sx={{ fontWeight: 'bold', color: 'text.primary' }}>{item.role}</Typography>
    <Typography variant="subtitle1" color="primary.dark">{item.company}</Typography>
    <Typography variant="caption" color="text.secondary">{item.duration}</Typography>
    <ul style={{ paddingLeft: '20px', marginTop: '8px' }}>
      {item.details.map((detail, index) => (
        <li key={index}>
          <Typography variant="body2" color="text.secondary">{detail}</Typography>
        </li>
      ))}
    </ul>
  </Box>
);


const App = () => {
  return (
    <Box sx={{ backgroundColor: '#f5f5f5', minHeight: '100vh' }}>
      {/* Navbar */}
      <AppBar position="sticky" color="primary" elevation={1}>
        <Toolbar>
          <Typography variant="h6" component="div" sx={{ flexGrow: 1, fontWeight: 'bold' }}>
            {profileData.name}'s Portfolio
          </Typography>
          <Button color="inherit" href="#projects">Projects</Button>
          <Button color="inherit" href="#skills">Skills</Button>
          <Button color="inherit" href="#experience">Experience</Button>
          <Button color="secondary" variant="contained" href={`mailto:${profileData.email}`} sx={{ ml: 2, color: 'white', fontWeight: 'bold' }}>Contact</Button>
        </Toolbar>
      </AppBar>

      <Container maxWidth="lg" sx={{ pt: 4, pb: 8 }}>

        {/* Hero Section */}
        <Box sx={{ textAlign: 'center', py: 6, backgroundColor: 'white', borderRadius: 2, boxShadow: 3, mb: 4 }}>
          <Avatar 
            alt={profileData.name} 
            src="https://placehold.co/120x120/424242/ffffff?text=DS" 
            sx={{ width: 120, height: 120, mx: 'auto', mb: 2, border: '4px solid #673ab7' }}
          />
          <Typography variant="h3" component="h1" gutterBottom sx={{ fontWeight: 'extrabold', color: '#333' }}>
            {profileData.name}
          </Typography>
          <Typography variant="h5" color="primary.main" gutterBottom sx={{ mb: 2 }}>
            {profileData.title}
          </Typography>
          <Typography variant="body1" color="text.secondary" sx={{ maxWidth: 700, mx: 'auto', mb: 4 }}>
            {profileData.objective}
          </Typography>
          <Box sx={{ display: 'flex', justifyContent: 'center', gap: 2 }}>
            <Button variant="contained" color="primary" startIcon={<Code />} href="#projects">
              View Projects
            </Button>
            <Button variant="outlined" color="primary" startIcon={<Mail />} href={`mailto:${profileData.email}`}>
              Email Me
            </Button>
          </Box>
        </Box>

        {/* Contact Info (Box) */}
        <Box sx={{ backgroundColor: '#fff', p: 3, borderRadius: 2, boxShadow: 1, mb: 4 }}>
            <Grid container spacing={2} justifyContent="center">
                <Grid item xs={12} sm={4} sx={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <Mail color="action" sx={{ mr: 1 }} />
                    <Typography variant="body2">{profileData.email}</Typography>
                </Grid>
                <Grid item xs={12} sm={4} sx={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <Phone color="action" sx={{ mr: 1 }} />
                    <Typography variant="body2">{profileData.mobile}</Typography>
                </Grid>
                <Grid item xs={12} sm={4} sx={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <LocationOn color="action" sx={{ mr: 1 }} />
                    <Typography variant="body2">{profileData.location}</Typography>
                </Grid>
            </Grid>
        </Box>


        {/* Skills Section */}
        <Section id="skills" icon={Code} title="Technical Skills">
          <Grid container spacing={3}>
            {/* Programming & Frameworks */}
            <Grid item xs={12} md={6}>
              <Card variant="outlined" sx={{ p: 2, height: '100%' }}>
                <Typography variant="h6" color="secondary" gutterBottom>Programming & Frameworks</Typography>
                <Box sx={{ display: 'flex', flexWrap: 'wrap' }}>
                  {[...skills.programming, ...skills.frameworks].map(skill => <SkillChip key={skill} skill={skill} />)}
                </Box>
              </Card>
            </Grid>
            {/* Database & Data Analysis */}
            <Grid item xs={12} md={6}>
              <Card variant="outlined" sx={{ p: 2, height: '100%' }}>
                <Typography variant="h6" color="secondary" gutterBottom>Database & Data Analysis</Typography>
                <Box sx={{ display: 'flex', flexWrap: 'wrap' }}>
                  {[...skills.database, ...skills.dataAnalysis, ...skills.other].map(skill => <SkillChip key={skill} skill={skill} />)}
                </Box>
              </Card>
            </Grid>
          </Grid>
        </Section>

        {/* Projects Section */}
        <Section id="projects" icon={Web} title="Featured Projects">
          <Grid container spacing={4}>
            {projects.map((project, index) => (
              <Grid item xs={12} md={6} key={index}>
                <ProjectCard project={project} />
              </Grid>
            ))}
          </Grid>
        </Section>

        {/* Experience Section */}
        <Section id="experience" icon={Work} title="Experience & Internships">
          <Grid container spacing={4}>
            <Grid item xs={12} md={8}>
              {experience.map((item, index) => (
                <ExperienceItem key={index} item={item} />
              ))}
            </Grid>
          </Grid>
        </Section>

        {/* Education Section */}
        <Section id="education" icon={School} title="Education">
          <Card sx={{ p: 3, maxWidth: 600 }}>
            <Typography variant="h5" color="primary.dark" sx={{ fontWeight: 'bold' }}>{education.degree}</Typography>
            <Typography variant="subtitle1" color="text.primary">{education.college}</Typography>
            <Typography variant="body2" color="text.secondary">CGPA: {education.cgpa} ({education.year})</Typography>
          </Card>
        </Section>

      </Container>

      {/* Footer */}
      <Box component="footer" sx={{ bgcolor: 'primary.dark', color: 'white', p: 3, textAlign: 'center' }}>
        <Typography variant="body2">
          &copy; {new Date().getFullYear()} {profileData.name}. Built with React and Material UI.
        </Typography>
        <Typography variant="body2" sx={{ mt: 1 }}>
          <a href={profileData.linkedin} target="_blank" rel="noopener noreferrer" style={{ color: 'white', textDecoration: 'underline' }}>LinkedIn Profile</a>
        </Typography>
      </Box>
    </Box>
  );
};

export default App;