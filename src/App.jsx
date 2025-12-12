import React, { useState, useEffect } from 'react';
import { Github, Linkedin, Mail, ExternalLink, Code, Database, Wrench, Menu, X, Send, ChevronDown } from 'lucide-react';

export default function Portfolio() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
    const handleScroll = () => {
      const sections = ['home', 'about', 'skills', 'projects', 'contact'];
      const current = sections.find(section => {
        const element = document.getElementById(section);
        if (element) {
          const rect = element.getBoundingClientRect();
          return rect.top <= 100 && rect.bottom >= 100;
        }
        return false;
      });
      if (current) setActiveSection(current);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    alert('Thank you for your message! I will get back to you soon.');
    setFormData({ name: '', email: '', message: '' });
  };

  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    element?.scrollIntoView({ behavior: 'smooth' });
    setIsMenuOpen(false);
  };

  const skills = {
    frontend: [
      { name: 'HTML5', icon: '🌐' },
      { name: 'CSS3', icon: '🎨' },
      { name: 'JavaScript', icon: '⚡' },
      { name: 'TypeScript', icon: '📘' },
      { name: 'React.js', icon: '⚛️' },
      { name: 'Next.js', icon: '▲' },
      { name: 'Tailwind CSS', icon: '💨' }
    ],
    backend: [
      { name: 'Node.js', icon: '🟢' },
      { name: 'Express.js', icon: '🚂' },
      { name: 'SQL', icon: '🗄️' },
      { name: 'MongoDB', icon: '🍃' }
    ],
    tools: [
      { name: 'Git', icon: '📦' },
      { name: 'GitHub', icon: '🐙' },
      { name: 'Figma', icon: '🎯' },
      { name: 'REST APIs', icon: '🔌' }
    ]
  };

  const projects = [
    {
      title: 'Creed Homewares',
      status: 'Live',
      description: 'A fully deployed e-commerce web application featuring responsive UI, intuitive product browsing, dynamic cart system, and admin panel. Built with modern web technologies for optimal performance and smooth user interactions.',
      tech: ['React', 'Node.js', 'MongoDB', 'Tailwind CSS'],
      features: ['Responsive Design', 'Cart System', 'Admin Panel', 'Smooth UI'],
      liveUrl: 'https://creedhomewares.in',
      githubUrl: '#',
      isLive: true
    },
    {
      title: 'Notes App',
      status: 'In Progress',
      description: 'A comprehensive note-taking application with rich text editing, category organization, and cloud sync. Currently under active development with focus on performance optimization and collaborative features.',
      tech: ['Next.js', 'Node.js', 'MongoDB', 'TypeScript'],
      features: ['Rich Text Editor', 'Cloud Sync', 'Categories', 'Dark Mode'],
      liveUrl: '#',
      githubUrl: '#',
      isLive: false
    }
  ];

  return (
    <div className="bg-slate-50 text-slate-900">
      {/* Navigation */}
      <nav className="fixed w-full bg-white/80 backdrop-blur-lg z-50 shadow-sm">
        <div className="max-w-6xl mx-auto px-6 py-4">
          <div className="flex justify-between items-center">
            <button onClick={() => scrollToSection('home')} className="text-2xl font-bold text-slate-900 hover:text-blue-600 transition-colors">
              SR
            </button>
            
            <div className="hidden md:flex space-x-1">
              {['home', 'about', 'skills', 'projects', 'contact'].map((section) => (
                <button
                  key={section}
                  onClick={() => scrollToSection(section)}
                  className={`px-4 py-2 rounded-lg capitalize transition-all ${
                    activeSection === section
                      ? 'bg-blue-600 text-white'
                      : 'text-slate-600 hover:text-blue-600 hover:bg-slate-100'
                  }`}
                >
                  {section}
                </button>
              ))}
            </div>

            <button 
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="md:hidden text-slate-900 hover:text-blue-600 transition-colors"
            >
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>

          {isMenuOpen && (
            <div className="md:hidden mt-4 pb-4 space-y-2">
              {['home', 'about', 'skills', 'projects', 'contact'].map((section) => (
                <button
                  key={section}
                  onClick={() => scrollToSection(section)}
                  className="block w-full text-left px-4 py-3 rounded-lg capitalize text-slate-600 hover:bg-slate-100 hover:text-blue-600 transition-all"
                >
                  {section}
                </button>
              ))}
            </div>
          )}
        </div>
      </nav>

      {/* Hero Section */}
      <section id="home" className="min-h-screen flex items-center justify-center px-6 pt-20 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-50 via-white to-indigo-50 opacity-60"></div>
        
        <div className={`max-w-4xl mx-auto text-center relative z-10 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <div className="inline-block mb-4 px-4 py-2 bg-blue-100 text-blue-700 rounded-full text-sm font-semibold">
            Available for freelance work
          </div>
          
          <h1 className="text-5xl md:text-7xl font-bold text-slate-900 mb-4 leading-tight">
            Sparsh Rajput
          </h1>
          
          <h2 className="text-2xl md:text-3xl text-slate-600 font-light mb-6">
            Full Stack Web Developer & UI/UX Enthusiast
          </h2>
          
          <p className="text-lg md:text-xl text-slate-500 mb-10 max-w-2xl mx-auto">
            Building functional, modern, and smooth digital experiences.
          </p>
          
          <div className="flex flex-col sm:flex-row justify-center gap-4 mb-12">
            <button 
              onClick={() => scrollToSection('projects')}
              className="px-8 py-4 bg-blue-600 text-white rounded-lg font-semibold hover:bg-blue-700 transform hover:scale-105 transition-all shadow-lg hover:shadow-xl"
            >
              View Projects
            </button>
            <button 
              onClick={() => scrollToSection('contact')}
              className="px-8 py-4 border-2 border-slate-900 text-slate-900 rounded-lg font-semibold hover:bg-slate-900 hover:text-white transform hover:scale-105 transition-all"
            >
              Contact Me
            </button>
          </div>

          <button 
            onClick={() => scrollToSection('about')}
            className="text-slate-400 hover:text-blue-600 transition-colors"
          >
            <ChevronDown size={32} className="animate-bounce" />
          </button>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-24 px-6 bg-white">
        <div className="max-w-4xl mx-auto">
          <h3 className="text-4xl md:text-5xl font-bold text-slate-900 mb-12 text-center">About Me</h3>
          
          <div className="bg-gradient-to-br from-slate-50 to-blue-50 rounded-2xl p-8 md:p-12 shadow-lg">
            <p className="text-lg md:text-xl text-slate-700 leading-relaxed">
              I'm a passionate full-stack developer with a keen eye for clean UI and smooth UX. My expertise spans modern JavaScript frameworks including <span className="font-semibold text-blue-600">React, Next.js, and TypeScript</span>, combined with robust backend skills in <span className="font-semibold text-blue-600">Node.js, Express.js, SQL, and MongoDB</span>. I have a strong understanding of DOM manipulation, RESTful APIs, and modern web architecture patterns. What sets me apart is my ability to both design and develop complete products from concept to deployment. Currently, I'm exploring advanced frontend performance optimization techniques and creating delightful micro-interactions that elevate user experiences. I believe great software is where elegant code meets intuitive design.
            </p>
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="py-24 px-6 bg-slate-50">
        <div className="max-w-6xl mx-auto">
          <h3 className="text-4xl md:text-5xl font-bold text-slate-900 mb-16 text-center">Skills & Technologies</h3>
          
          <div className="grid md:grid-cols-3 gap-8">
            {/* Frontend */}
            <div className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all transform hover:-translate-y-2">
              <div className="flex items-center gap-3 mb-6">
                <div className="p-3 bg-blue-100 rounded-lg">
                  <Code className="text-blue-600" size={24} />
                </div>
                <h4 className="text-2xl font-bold text-slate-900">Frontend</h4>
              </div>
              <div className="space-y-3">
                {skills.frontend.map((skill, idx) => (
                  <div key={idx} className="flex items-center gap-3 p-3 rounded-lg hover:bg-slate-50 transition-colors group">
                    <span className="text-2xl group-hover:scale-125 transition-transform">{skill.icon}</span>
                    <span className="text-slate-700 font-medium">{skill.name}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Backend */}
            <div className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all transform hover:-translate-y-2">
              <div className="flex items-center gap-3 mb-6">
                <div className="p-3 bg-green-100 rounded-lg">
                  <Database className="text-green-600" size={24} />
                </div>
                <h4 className="text-2xl font-bold text-slate-900">Backend</h4>
              </div>
              <div className="space-y-3">
                {skills.backend.map((skill, idx) => (
                  <div key={idx} className="flex items-center gap-3 p-3 rounded-lg hover:bg-slate-50 transition-colors group">
                    <span className="text-2xl group-hover:scale-125 transition-transform">{skill.icon}</span>
                    <span className="text-slate-700 font-medium">{skill.name}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Tools */}
            <div className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all transform hover:-translate-y-2">
              <div className="flex items-center gap-3 mb-6">
                <div className="p-3 bg-purple-100 rounded-lg">
                  <Wrench className="text-purple-600" size={24} />
                </div>
                <h4 className="text-2xl font-bold text-slate-900">Tools & Others</h4>
              </div>
              <div className="space-y-3">
                {skills.tools.map((skill, idx) => (
                  <div key={idx} className="flex items-center gap-3 p-3 rounded-lg hover:bg-slate-50 transition-colors group">
                    <span className="text-2xl group-hover:scale-125 transition-transform">{skill.icon}</span>
                    <span className="text-slate-700 font-medium">{skill.name}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="py-24 px-6 bg-white">
        <div className="max-w-6xl mx-auto">
          <h3 className="text-4xl md:text-5xl font-bold text-slate-900 mb-16 text-center">Featured Projects</h3>
          
          <div className="grid md:grid-cols-2 gap-8">
            {projects.map((project, idx) => (
              <div key={idx} className="bg-gradient-to-br from-slate-50 to-blue-50 rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all transform hover:-translate-y-2 border border-slate-200">
                <div className="flex items-center justify-between mb-4">
                  <h4 className="text-2xl font-bold text-slate-900">{project.title}</h4>
                  <span className={`px-3 py-1 rounded-full text-sm font-semibold ${
                    project.isLive 
                      ? 'bg-green-100 text-green-700' 
                      : 'bg-amber-100 text-amber-700'
                  }`}>
                    {project.status}
                  </span>
                </div>
                
                <p className="text-slate-600 mb-6 leading-relaxed">{project.description}</p>
                
                <div className="mb-6">
                  <h5 className="text-sm font-semibold text-slate-700 mb-3">Tech Stack</h5>
                  <div className="flex flex-wrap gap-2">
                    {project.tech.map((tech, i) => (
                      <span key={i} className="px-3 py-1 bg-white text-slate-700 rounded-lg text-sm font-medium shadow-sm">
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mb-6">
                  <h5 className="text-sm font-semibold text-slate-700 mb-3">Key Features</h5>
                  <div className="grid grid-cols-2 gap-2">
                    {project.features.map((feature, i) => (
                      <div key={i} className="flex items-center gap-2 text-sm text-slate-600">
                        <div className="w-1.5 h-1.5 bg-blue-600 rounded-full"></div>
                        {feature}
                      </div>
                    ))}
                  </div>
                </div>

                <div className="flex gap-3">
                  <a 
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`flex-1 px-4 py-3 rounded-lg font-semibold text-center transition-all ${
                      project.isLive
                        ? 'bg-blue-600 text-white hover:bg-blue-700 transform hover:scale-105'
                        : 'bg-slate-300 text-slate-500 cursor-not-allowed'
                    }`}
                  >
                    {project.isLive ? (
                      <span className="flex items-center justify-center gap-2">
                        Live Demo <ExternalLink size={16} />
                      </span>
                    ) : (
                      'Coming Soon'
                    )}
                  </a>
                  <a 
                    href={project.githubUrl}
                    className="px-4 py-3 border-2 border-slate-900 text-slate-900 rounded-lg font-semibold hover:bg-slate-900 hover:text-white transition-all flex items-center justify-center gap-2"
                  >
                    <Github size={20} />
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-24 px-6 bg-slate-50">
        <div className="max-w-4xl mx-auto">
          <h3 className="text-4xl md:text-5xl font-bold text-slate-900 mb-6 text-center">Let's Work Together</h3>
          <p className="text-xl text-slate-600 text-center mb-12">
            Have a project in mind? I'd love to hear about it.
          </p>
          
          <div className="bg-white rounded-2xl p-8 md:p-12 shadow-lg">
            <div className="space-y-6">
              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-2">Name</label>
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) => setFormData({...formData, name: e.target.value})}
                  className="w-full px-4 py-3 border-2 border-slate-200 rounded-lg focus:border-blue-600 focus:outline-none transition-colors"
                  placeholder="Your name"
                />
              </div>
              
              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-2">Email</label>
                <input
                  type="email"
                  value={formData.email}
                  onChange={(e) => setFormData({...formData, email: e.target.value})}
                  className="w-full px-4 py-3 border-2 border-slate-200 rounded-lg focus:border-blue-600 focus:outline-none transition-colors"
                  placeholder="your.email@example.com"
                />
              </div>
              
              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-2">Message</label>
                <textarea
                  value={formData.message}
                  onChange={(e) => setFormData({...formData, message: e.target.value})}
                  rows={6}
                  className="w-full px-4 py-3 border-2 border-slate-200 rounded-lg focus:border-blue-600 focus:outline-none transition-colors resize-none"
                  placeholder="Tell me about your project..."
                />
              </div>
              
              <button
                onClick={handleSubmit}
                className="w-full px-8 py-4 bg-blue-600 text-white rounded-lg font-semibold hover:bg-blue-700 transform hover:scale-105 transition-all shadow-lg hover:shadow-xl flex items-center justify-center gap-2"
              >
                Send Message <Send size={18} />
              </button>
            </div>

            <div className="mt-12 pt-8 border-t border-slate-200">
              <p className="text-center text-slate-600 mb-6">Or connect with me on</p>
              <div className="flex justify-center gap-4">
                <a 
                  href="https://github.com/sparshrajputtt"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-4 bg-slate-100 hover:bg-slate-900 text-slate-900 hover:text-white rounded-lg transition-all transform hover:scale-110"
                >
                  <Github size={24} />
                </a>
                <a 
                  href="https://linkedin.com/in/sparshrajput"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-4 bg-slate-100 hover:bg-blue-600 text-slate-900 hover:text-white rounded-lg transition-all transform hover:scale-110"
                >
                  <Linkedin size={24} />
                </a>
                <a 
                  href="mailto:sparshrajputatwork@gmail.com"
                  className="p-4 bg-slate-100 hover:bg-red-500 text-slate-900 hover:text-white rounded-lg transition-all transform hover:scale-110"
                >
                  <Mail size={24} />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 px-6 bg-white border-t border-slate-200">
        <div className="max-w-6xl mx-auto text-center">
          <p className="text-slate-600">
            © 2024 Sparsh Rajput. Crafted with care and attention to detail.
          </p>
        </div>
      </footer>
    </div>
  );
}