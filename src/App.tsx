import { useState } from 'react';
import './assets/styles/tailwind.css';
import Header from './components/Header';
import ProfileSection from './components/ProfileSection';
import AboutSection from './components/AboutSection';
import SkillsSection from './components/SkillsSection';
import ProjectsSection from './components/ProjectsSection';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';
import ScrollToTopButton from './components/ScrollToTopButton';
import { useScrollToTop } from './hooks/useScrollToTop';
import { useMobileMenu } from './hooks/useMobileMenu';
import { Github, Linkedin, Twitter, Mail } from 'lucide-react';

interface Skill {
  id: string;
  name: string;
  imageUrl: string;
  proficiency: 'Expert' | 'Proficient' | 'Familiar';
  description: string;
  category: string;
}

interface Project {
  id: string;
  title: string;
  description: string;
  thumbnailUrl: string;
  techStack: string[];
  liveUrl: string;
  githubUrl: string;
  screenshots: string[];
}

interface SocialLink {
  id: string;
  platform: string;
  url: string;
  icon: string;
}

interface Profile {
  name: string;
  title: string;
  subtitle: string;
  tagline: string;
  bio: string;
  photoUrl: string;
  resumeUrl: string;
  email: string;
  location: string;
}

const initialProfile: Profile = {
  name: 'Sudesh Beloshe',
  title: 'MERN Full Stack Developer Expert',
  subtitle: 'Proficient in Python FastAPI & Modern Backend Technologies',
  tagline: 'Building scalable web applications with modern technologies and clean code',
  bio: 'Passionate full-stack developer with expertise in the MERN stack (MongoDB, Express.js, React, Node.js). Proficient in Python FastAPI and other modern backend technologies. I specialize in building scalable, performant web applications with clean architecture and exceptional user experiences.',
  photoUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop',
  resumeUrl: '',
  email: 'sudeshbeloshe@gmail.com',
  location: 'India',
};

const initialSkills: Skill[] = [
  {
    id: '1',
    name: 'MongoDB',
    imageUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mongodb/mongodb-original.svg',
    proficiency: 'Expert',
    description: 'NoSQL database expert with complex aggregations',
    category: 'MERN',
  },
  {
    id: '2',
    name: 'Express.js',
    imageUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/express/express-original.svg',
    proficiency: 'Expert',
    description: 'RESTful API development and middleware',
    category: 'MERN',
  },
  {
    id: '3',
    name: 'React.js',
    imageUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg',
    proficiency: 'Expert',
    description: 'Modern React with hooks and state management',
    category: 'MERN',
  },
  {
    id: '4',
    name: 'Node.js',
    imageUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg',
    proficiency: 'Expert',
    description: 'Backend development and server-side logic',
    category: 'MERN',
  },
  {
    id: '5',
    name: 'JavaScript',
    imageUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg',
    proficiency: 'Expert',
    description: 'ES6+ features and async programming',
    category: 'Frontend',
  },
  {
    id: '6',
    name: 'TypeScript',
    imageUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/typescript/typescript-original.svg',
    proficiency: 'Expert',
    description: 'Type-safe development and better DX',
    category: 'Frontend',
  },
  {
    id: '7',
    name: 'Tailwind CSS',
    imageUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/tailwindcss/tailwindcss-plain.svg',
    proficiency: 'Expert',
    description: 'Utility-first CSS framework',
    category: 'Frontend',
  },
  {
    id: '8',
    name: 'Python',
    imageUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg',
    proficiency: 'Proficient',
    description: 'Backend development with FastAPI',
    category: 'Backend',
  },
  {
    id: '9',
    name: 'FastAPI',
    imageUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/fastapi/fastapi-original.svg',
    proficiency: 'Proficient',
    description: 'High-performance Python web framework',
    category: 'Backend',
  },
  {
    id: '10',
    name: 'Git',
    imageUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original.svg',
    proficiency: 'Expert',
    description: 'Version control and collaboration',
    category: 'Tools',
  },
  {
    id: '11',
    name: 'Docker',
    imageUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/docker/docker-original.svg',
    proficiency: 'Proficient',
    description: 'Containerization and deployment',
    category: 'Tools',
  },
  {
    id: '12',
    name: 'PostgreSQL',
    imageUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/postgresql/postgresql-original.svg',
    proficiency: 'Proficient',
    description: 'Relational database management',
    category: 'Backend',
  },
];

const initialSocialLinks: SocialLink[] = [
  { id: '1', platform: 'GitHub', url: 'https://github.com/sudeshbeloshe', icon: 'Github' },
  { id: '2', platform: 'LinkedIn', url: 'https://linkedin.com/in/sudeshbeloshe', icon: 'Linkedin' },
  { id: '3', platform: 'Twitter', url: 'https://twitter.com/sudeshbeloshe', icon: 'Twitter' },
  { id: '4', platform: 'Email', url: 'mailto:sudesh.beloshe@example.com', icon: 'Mail' },
];

function App() {
  const [editMode] = useState(false);
  const [profile, setProfile] = useState<Profile>(initialProfile);
  const [skills, setSkills] = useState<Skill[]>(initialSkills);
  const [projects, setProjects] = useState<Project[]>([]);
  const [socialLinks] = useState<SocialLink[]>(initialSocialLinks);
  const [contactForm, setContactForm] = useState({ name: '', email: '', message: '' });
  const [formStatus, setFormStatus] = useState<'idle' | 'success' | 'error'>('idle');
  const [showScrollTop, scrollToTop] = useScrollToTop();
  const [mobileMenuOpen, setMobileMenuOpen] = useMobileMenu();

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    element?.scrollIntoView({ behavior: 'smooth' });
    setMobileMenuOpen(false);
  };

  const addSkill = () => {
    const newSkill: Skill = {
      id: Date.now().toString(),
      name: 'New Skill',
      imageUrl: '',
      proficiency: 'Proficient',
      description: 'Add description',
      category: 'Other',
    };
    setSkills([...skills, newSkill]);
  };

  const updateSkill = (id: string, updates: Partial<Skill>) => {
    setSkills(skills.map((skill) => (skill.id === id ? { ...skill, ...updates } : skill)));
  };

  const deleteSkill = (id: string) => {
    setSkills(skills.filter((skill) => skill.id !== id));
  };

  const addProject = () => {
    const newProject: Project = {
      id: Date.now().toString(),
      title: 'New Project',
      description: 'Project description',
      thumbnailUrl: '',
      techStack: [],
      liveUrl: '',
      githubUrl: '',
      screenshots: [],
    };
    setProjects([...projects, newProject]);
  };

  const updateProject = (id: string, updates: Partial<Project>) => {
    setProjects(projects.map((project) => (project.id === id ? { ...project, ...updates } : project)));
  };

  const deleteProject = (id: string) => {
    setProjects(projects.filter((project) => project.id !== id));
  };

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormStatus('success');
    setTimeout(() => {
      setContactForm({ name: '', email: '', message: '' });
      setFormStatus('idle');
    }, 3000);
  };

  const getSocialIcon = (iconName: string) => {
    const icons: { [key: string]: any } = {
      Github,
      Linkedin,
      Twitter,
      Mail,
    };
    return icons[iconName] || Mail;
  };

  const getProficiencyColor = (proficiency: string) => {
    switch (proficiency) {
      case 'Expert':
        return 'text-emerald-400 bg-emerald-400/10 border-emerald-400/20';
      case 'Proficient':
        return 'text-blue-400 bg-blue-400/10 border-blue-400/20';
      default:
        return 'text-amber-400 bg-amber-400/10 border-amber-400/20';
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 text-white relative">
      <Header
        profileName={profile.name.split(' ')[0]}
        mobileMenuOpen={mobileMenuOpen}
        setMobileMenuOpen={setMobileMenuOpen}
        scrollToSection={scrollToSection}
      />
      <ProfileSection
        profile={profile}
        editMode={editMode}
        setProfile={setProfile}
        socialLinks={socialLinks}
        getSocialIcon={getSocialIcon}
        scrollToSection={scrollToSection}
      />
      <AboutSection
        profile={profile}
        editMode={editMode}
        setProfile={setProfile}
      />
      <SkillsSection
        skills={skills}
        editMode={editMode}
        addSkill={addSkill}
        updateSkill={updateSkill}
        deleteSkill={deleteSkill}
        getProficiencyColor={getProficiencyColor}
      />
      <ProjectsSection
        projects={projects}
        editMode={editMode}
        addProject={addProject}
        updateProject={updateProject}
        deleteProject={deleteProject}
      />
      <ContactSection
        profile={profile}
        contactForm={contactForm}
        setContactForm={setContactForm}
        formStatus={formStatus}
        setFormStatus={(status: 'idle' | 'success' | 'error') => setFormStatus(status)}
        handleContactSubmit={handleContactSubmit}
        socialLinks={socialLinks}
        getSocialIcon={getSocialIcon}
      />
      <Footer profileName={profile.name} />
      <ScrollToTopButton show={showScrollTop} onClick={scrollToTop} />
    </div>
  );
}

export default App;
