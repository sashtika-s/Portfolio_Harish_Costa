/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Github, 
  Mail, 
  ExternalLink, 
  Code2, 
  Terminal, 
  Cpu, 
  Layout, 
  ArrowRight,
  ChevronRight,
  MapPin,
  Clock,
  FileText,
  Monitor,
  Zap
} from 'lucide-react';

// --- Types ---

interface Project {
  id: string;
  title: string;
  description: string;
  tags: string[];
  category: 'Web' | 'Automation' | 'Systems';
  date: string;
}

// --- Data ---

const PROJECTS: Project[] = [
  {
    id: 'inventory-system',
    title: 'Local Retail Inventory Engine',
    description: 'Transitioned a traditional grocery store from manual ledgers to a digital-first inventory tracking system. Built with a focus on low-friction data entry and real-time stock alerts.',
    tags: ['Python', 'SQLite', 'Custom UI'],
    category: 'Systems',
    date: '2024'
  },
  {
    id: 'homestay-booking',
    title: 'Coastal Homestay Portal',
    description: 'A bespoke booking and management interface for a Mangalore-based homestay. Focused on clean typography and high-performance image delivery to showcase the property.',
    tags: ['Web Dev', 'UI Design', 'Performance'],
    category: 'Web',
    date: '2023'
  },
  {
    id: 'file-organizer',
    title: 'Automated File Architect',
    description: 'A personal automation script that classifies and organizes system files based on deep metadata analysis. Reduces manual sorting time by 90%.',
    tags: ['Python', 'OS Automation', 'CLI'],
    category: 'Automation',
    date: '2024'
  },
  {
    id: 'freelance-ui',
    title: 'UI Refinement & Backend Patching',
    description: 'A collection of successful interventions for various web platforms, fixing critical UI bugs and optimizing backend query performance for small-scale startups.',
    tags: ['React', 'Node.js', 'Debugging'],
    category: 'Web',
    date: '2023-2025'
  }
];

const SKILLS = [
  { name: 'Python', level: 85, icon: <Terminal size={14} /> },
  { name: 'Web Development', level: 80, icon: <Layout size={14} /> },
  { name: 'UI/UX Fixes', level: 90, icon: <Monitor size={14} /> },
  { name: 'Version Control', level: 75, icon: <Github size={14} /> },
  { name: 'Graphic Design', level: 60, icon: <Zap size={14} /> },
];

// --- Components ---

const SectionHeader = ({ title, subtitle }: { title: string; subtitle: string }) => (
  <div className="mb-12">
    <div className="mono-label mb-2">{subtitle}</div>
    <h2 className="text-4xl md:text-5xl font-serif italic">{title}</h2>
  </div>
);

const Nav = () => (
  <nav className="fixed top-0 left-0 w-full z-50 px-6 py-8 flex justify-between items-center pointer-events-none">
    <div className="mono-label pointer-events-auto">HC / 2026</div>
    <div className="flex gap-8 pointer-events-auto">
      <a href="#about" className="mono-label hover:text-white transition-colors">About</a>
      <a href="#work" className="mono-label hover:text-white transition-colors">Work</a>
      <a href="#contact" className="mono-label hover:text-white transition-colors">Contact</a>
    </div>
  </nav>
);

const ProjectCard = ({ project }: { project: Project }) => {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <motion.div 
      className="group relative border-b border-border py-12 cursor-pointer overflow-hidden"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
    >
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 relative z-10">
        <div className="flex-1">
          <div className="flex items-center gap-4 mb-2">
            <span className="mono-label text-accent">{project.category}</span>
            <span className="mono-label">{project.date}</span>
          </div>
          <h3 className="text-3xl md:text-4xl font-serif group-hover:italic transition-all duration-300">
            {project.title}
          </h3>
        </div>
        
        <div className="md:w-1/3">
          <p className="text-muted text-sm leading-relaxed mb-4">
            {project.description}
          </p>
          <div className="flex flex-wrap gap-2">
            {project.tags.map(tag => (
              <span key={tag} className="text-[10px] font-mono border border-border px-2 py-0.5 rounded-full">
                {tag}
              </span>
            ))}
          </div>
        </div>

        <div className="hidden md:block">
          <motion.div
            animate={{ x: isHovered ? 10 : 0, opacity: isHovered ? 1 : 0.3 }}
          >
            <ArrowRight size={32} strokeWidth={1} />
          </motion.div>
        </div>
      </div>

      {/* Hover Background Effect */}
      <motion.div 
        className="absolute inset-0 bg-white/[0.02] -z-0"
        initial={{ scaleY: 0 }}
        animate={{ scaleY: isHovered ? 1 : 0 }}
        transition={{ duration: 0.3, ease: "circOut" }}
        style={{ originY: 1 }}
      />
    </motion.div>
  );
};

export default function App() {
  const [time, setTime] = useState(new Date().toLocaleTimeString());

  useEffect(() => {
    const timer = setInterval(() => {
      setTime(new Date().toLocaleTimeString());
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="min-h-screen selection:bg-accent selection:text-white">
      <Nav />
      
      {/* Background Grid */}
      <div className="fixed inset-0 data-grid opacity-20 pointer-events-none" />

      <main className="relative z-10">
        
        {/* Hero Section */}
        <section className="min-h-screen flex flex-col justify-center px-6 md:px-24 pt-20">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <div className="flex items-center gap-3 mb-6">
              <div className="w-2 h-2 rounded-full bg-accent animate-pulse" />
              <span className="mono-label">Available for Independent Projects</span>
            </div>
            
            <h1 className="text-7xl md:text-[12vw] leading-[0.9] font-serif mb-8 tracking-tighter">
              Harish <br />
              <span className="italic ml-[0.5em]">Costa</span>
            </h1>

            <div className="flex flex-col md:flex-row md:items-end justify-between gap-12">
              <div className="max-w-md">
                <p className="text-xl text-muted leading-relaxed font-light">
                  A developer from Mangalore specializing in practical software solutions, 
                  system automation, and refined digital interfaces.
                </p>
              </div>

              <div className="flex flex-col items-start md:items-end gap-4">
                <div className="flex items-center gap-2 text-muted">
                  <MapPin size={14} />
                  <span className="mono-label">Mangalore, KA</span>
                </div>
                <div className="flex items-center gap-2 text-muted">
                  <Clock size={14} />
                  <span className="mono-label">{time}</span>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div 
            className="mt-24"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1, duration: 1 }}
          >
            <div className="mono-label mb-4">Scroll to explore</div>
            <div className="w-px h-24 bg-gradient-to-b from-border to-transparent" />
          </motion.div>
        </section>

        {/* About Section */}
        <section id="about" className="py-32 px-6 md:px-24 border-t border-border bg-bg">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-24">
            <div>
              <SectionHeader title="The Practical Approach" subtitle="01 / Philosophy" />
              <div className="space-y-6 text-lg text-muted font-light leading-relaxed">
                <p>
                  I grew up in a household where stability was the priority, but I found my rhythm in experimentation. 
                  What started as fixing my own broken PC evolved into a deep-seated curiosity for how systems work—and how to make them work better.
                </p>
                <p>
                  My experience isn't found in corporate internships, but in the real-world problems of my community. 
                  From automating inventory for local stores to refining the digital presence of family businesses, 
                  I treat every "fragmented" task as a critical engineering challenge.
                </p>
                <p>
                  I am most productive in the quiet stretches of the night, where focus is absolute and the only thing that matters is the logic on the screen.
                </p>
              </div>
            </div>

            <div className="glass p-8 md:p-12 rounded-2xl flex flex-col justify-between">
              <div>
                <div className="mono-label mb-8">Technical Stack</div>
                <div className="space-y-8">
                  {SKILLS.map((skill, index) => (
                    <div key={skill.name}>
                      <div className="flex justify-between items-center mb-2">
                        <div className="flex items-center gap-2">
                          {skill.icon}
                          <span className="text-sm font-mono">{skill.name}</span>
                        </div>
                        <span className="mono-label">{skill.level}%</span>
                      </div>
                      <div className="h-px w-full bg-border relative">
                        <motion.div 
                          className="absolute top-0 left-0 h-px bg-accent"
                          initial={{ width: 0 }}
                          whileInView={{ width: `${skill.level}%` }}
                          viewport={{ once: true }}
                          transition={{ duration: 1.5, delay: index * 0.1 }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-12 pt-12 border-t border-border/50">
                <div className="flex items-center gap-4">
                  <div className="p-3 rounded-full bg-white/5">
                    <Github size={20} />
                  </div>
                  <div>
                    <div className="text-sm font-medium">Independent Contributor</div>
                    <div className="text-xs text-muted">Active on GitHub & Freelance Networks</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Work Section */}
        <section id="work" className="py-32 px-6 md:px-24 border-t border-border">
          <SectionHeader title="Selected Interventions" subtitle="02 / Projects" />
          
          <div className="mt-12">
            {PROJECTS.map((project) => (
              <div key={project.id}>
                <ProjectCard project={project} />
              </div>
            ))}
          </div>
        </section>

        {/* Contact Section */}
        <section id="contact" className="py-32 px-6 md:px-24 border-t border-border bg-bg relative overflow-hidden">
          <div className="absolute top-0 right-0 w-96 h-96 bg-accent/5 blur-[120px] rounded-full -translate-y-1/2 translate-x-1/2" />
          
          <div className="max-w-4xl">
            <SectionHeader title="Let's build something functional." subtitle="03 / Contact" />
            
            <div className="flex flex-col md:flex-row gap-12 items-start md:items-center mt-12">
              <a 
                href="mailto:harish.costa@example.com" 
                className="group flex items-center gap-6 text-3xl md:text-5xl font-serif hover:italic transition-all"
              >
                <span>harish.costa@email.com</span>
                <motion.div
                  whileHover={{ x: 10 }}
                  className="p-4 rounded-full border border-border group-hover:bg-white group-hover:text-bg transition-colors"
                >
                  <ArrowRight size={32} strokeWidth={1} />
                </motion.div>
              </a>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mt-24 pt-12 border-t border-border">
              <div>
                <div className="mono-label mb-2">Social</div>
                <a href="#" className="text-sm text-muted hover:text-white block">GitHub</a>
                <a href="#" className="text-sm text-muted hover:text-white block">LinkedIn</a>
              </div>
              <div>
                <div className="mono-label mb-2">Location</div>
                <div className="text-sm text-muted">Mangalore, India</div>
              </div>
              <div>
                <div className="mono-label mb-2">Status</div>
                <div className="text-sm text-muted">Open to work</div>
              </div>
              <div>
                <div className="mono-label mb-2">Timezone</div>
                <div className="text-sm text-muted">IST (UTC+5:30)</div>
              </div>
            </div>
          </div>
        </section>

        {/* Footer */}
        <footer className="py-12 px-6 md:px-24 border-t border-border flex justify-between items-center">
          <div className="mono-label">© 2026 Harish Costa</div>
          <div className="flex gap-6">
            <Github size={18} className="text-muted hover:text-white cursor-pointer" />
            <Mail size={18} className="text-muted hover:text-white cursor-pointer" />
          </div>
        </footer>
      </main>
    </div>
  );
}
