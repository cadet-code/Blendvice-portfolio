import React, { useState, useEffect } from 'react';
import { ArrowRight, Sparkles, Zap, Target, TrendingUp, CheckCircle, Menu, X, ChevronDown } from 'lucide-react';

export default function BlendVicePortfolio() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setIsMenuOpen(false);
      setActiveSection(id);
    }
  };

  const projects = [
    {
      title: "Real Estate AI Assistant",
      description: "Comprehensive automation solution managing leads, engaging clients, and closing deals efficiently with AI-powered multi-channel communication.",
      tech: ["n8n", "AI Integration", "Multi-Channel"],
      gradient: "from-purple-500 to-pink-500"
    },
    {
      title: "Outbound AI Voice Agent",
      description: "Automated calling system for order confirmations using AI-powered voice technology with natural, human-like conversations.",
      tech: ["n8n", "Voice AI", "Automation"],
      gradient: "from-blue-500 to-cyan-500"
    },
    {
      title: "AI-Powered CRM System",
      description: "Modern CRM with advanced AI/ML capabilities, featuring property management, lead scoring, price predictions, and market insights.",
      tech: ["React", "Node.js", "ML"],
      gradient: "from-orange-500 to-red-500"
    }
  ];

  const services = [
    {
      title: "AI Agent Design & Development",
      price: "$300",
      description: "Custom AI agents that automate workflows, handle multi-channel communication, and act as smart digital teammates.",
      icon: <Sparkles className="w-8 h-8" />
    },
    {
      title: "AI Workflow Strategy",
      price: "$400",
      description: "Strategic AI workflows tailored to your industry with seamless CRM, API, and business process integration.",
      icon: <Target className="w-8 h-8" />
    },
    {
      title: "AI Engagement & Marketing Agents",
      price: "$250",
      description: "Agents that qualify leads, personalize interactions, and automate follow-ups for measurable conversions.",
      icon: <Zap className="w-8 h-8" />
    },
    {
      title: "AI Branding & Growth Solutions",
      price: "$350",
      description: "End-to-end AI-powered solutions combining automation, client interaction, and growth analytics.",
      icon: <TrendingUp className="w-8 h-8" />
    }
  ];

  const process = [
    { title: "Discovery", desc: "Understanding your business needs and identifying AI impact opportunities" },
    { title: "Design", desc: "Crafting tailored AI workflows aligned with your goals" },
    { title: "Development", desc: "Building intelligent agents with cutting-edge AI and automation" },
    { title: "Deployment", desc: "Seamless integration with ongoing support and enhancements" }
  ];

  return (
    <div className="bg-black text-white min-h-screen overflow-x-hidden">
      {/* Animated Background */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute w-96 h-96 bg-purple-500/10 rounded-full blur-3xl -top-48 -left-48 animate-pulse"></div>
        <div className="absolute w-96 h-96 bg-blue-500/10 rounded-full blur-3xl top-1/2 -right-48 animate-pulse delay-1000"></div>
        <div className="absolute w-96 h-96 bg-pink-500/10 rounded-full blur-3xl -bottom-48 left-1/2 animate-pulse delay-2000"></div>
      </div>

      {/* Navigation */}
      <nav className={`fixed w-full z-50 transition-all duration-300 ${scrolled ? 'bg-black/80 backdrop-blur-lg py-4' : 'bg-transparent py-6'}`}>
        <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
          <div className="text-2xl font-bold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
            BLENDVICE
          </div>
          
          <div className="hidden md:flex gap-8">
            {['home', 'about', 'services', 'projects', 'contact'].map((item) => (
              <button
                key={item}
                onClick={() => scrollToSection(item)}
                className={`capitalize hover:text-purple-400 transition-colors ${activeSection === item ? 'text-purple-400' : ''}`}
              >
                {item}
              </button>
            ))}
          </div>

          <button
            className="md:hidden"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X /> : <Menu />}
          </button>
        </div>

        {isMenuOpen && (
          <div className="md:hidden bg-black/95 backdrop-blur-lg py-4 px-6">
            {['home', 'about', 'services', 'projects', 'contact'].map((item) => (
              <button
                key={item}
                onClick={() => scrollToSection(item)}
                className="block w-full text-left py-2 capitalize hover:text-purple-400 transition-colors"
              >
                {item}
              </button>
            ))}
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section id="home" className="relative min-h-screen flex items-center justify-center px-6 pt-20">
        <div className="max-w-5xl mx-auto text-center relative z-10">
          <div className="inline-block mb-6 px-4 py-2 bg-purple-500/20 rounded-full border border-purple-500/30 backdrop-blur-sm animate-pulse">
            <span className="text-purple-300 text-sm">AI Agent Studio</span>
          </div>
          
          <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight">
            WE ARE PASSIONATE
            <span className="block bg-gradient-to-r from-purple-400 via-pink-400 to-blue-400 bg-clip-text text-transparent animate-gradient">
              AI AGENT STUDIO
            </span>
          </h1>
          
          <p className="text-xl md:text-2xl text-gray-400 mb-12 max-w-3xl mx-auto">
            We design AI Agents that work as digital teammates—qualifying leads, enhancing customer experiences, and driving measurable business growth.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button 
              onClick={() => scrollToSection('services')}
              className="group px-8 py-4 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full font-semibold flex items-center justify-center gap-2 hover:scale-105 transition-transform"
            >
              Explore Services
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </button>
            <button 
              onClick={() => scrollToSection('projects')}
              className="px-8 py-4 border border-purple-500/50 rounded-full font-semibold hover:bg-purple-500/10 transition-colors"
            >
              View Projects
            </button>
          </div>

          <div className="mt-16 animate-bounce">
            <ChevronDown className="w-8 h-8 mx-auto text-purple-400" />
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="relative py-24 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              <span className="bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
                About Us
              </span>
            </h2>
            <p className="text-xl text-gray-400 max-w-3xl mx-auto">
              At BlendVice, we design AI agents that function as intelligent partners in business, not just automated tools.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="group p-8 bg-gradient-to-br from-purple-500/10 to-transparent border border-purple-500/20 rounded-2xl hover:border-purple-500/50 transition-all hover:scale-105">
              <div className="w-16 h-16 bg-gradient-to-br from-purple-500 to-pink-500 rounded-xl flex items-center justify-center mb-6 group-hover:rotate-12 transition-transform">
                <Zap className="w-8 h-8" />
              </div>
              <h3 className="text-2xl font-bold mb-4">Process Automation</h3>
              <p className="text-gray-400">
                Streamline repetitive tasks, optimize workflows, and reduce operational costs allowing teams to focus on what truly matters.
              </p>
            </div>

            <div className="group p-8 bg-gradient-to-br from-blue-500/10 to-transparent border border-blue-500/20 rounded-2xl hover:border-blue-500/50 transition-all hover:scale-105">
              <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-xl flex items-center justify-center mb-6 group-hover:rotate-12 transition-transform">
                <Sparkles className="w-8 h-8" />
              </div>
              <h3 className="text-2xl font-bold mb-4">Client Engagement</h3>
              <p className="text-gray-400">
                Smart digital teammates interacting with customers, qualifying leads, and delivering personalized experiences that drive stronger relationships.
              </p>
            </div>

            <div className="group p-8 bg-gradient-to-br from-pink-500/10 to-transparent border border-pink-500/20 rounded-2xl hover:border-pink-500/50 transition-all hover:scale-105">
              <div className="w-16 h-16 bg-gradient-to-br from-pink-500 to-orange-500 rounded-xl flex items-center justify-center mb-6 group-hover:rotate-12 transition-transform">
                <Target className="w-8 h-8" />
              </div>
              <h3 className="text-2xl font-bold mb-4">Decision Intelligence</h3>
              <p className="text-gray-400">
                Data-driven insights and adaptive learning supporting smarter decision-making, helping businesses grow faster and stay ahead.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="relative py-24 px-6 bg-gradient-to-b from-transparent via-purple-500/5 to-transparent">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              <span className="bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
                Our Services
              </span>
            </h2>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {services.map((service, idx) => (
              <div
                key={idx}
                className="group relative p-8 bg-gradient-to-br from-purple-500/5 to-transparent border border-purple-500/20 rounded-2xl hover:border-purple-500/50 transition-all hover:scale-105 overflow-hidden"
              >
                <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-purple-500/20 to-transparent rounded-bl-full opacity-0 group-hover:opacity-100 transition-opacity"></div>
                
                <div className="relative z-10">
                  <div className="flex items-start justify-between mb-6">
                    <div className="w-16 h-16 bg-gradient-to-br from-purple-500 to-pink-500 rounded-xl flex items-center justify-center group-hover:rotate-12 transition-transform">
                      {service.icon}
                    </div>
                    <div className="text-3xl font-bold text-purple-400">{service.price}</div>
                  </div>
                  
                  <h3 className="text-2xl font-bold mb-4">{service.title}</h3>
                  <p className="text-gray-400">{service.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="relative py-24 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              <span className="bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
                Our Process
              </span>
            </h2>
          </div>

          <div className="grid md:grid-cols-4 gap-6">
            {process.map((step, idx) => (
              <div key={idx} className="relative">
                <div className="text-center">
                  <div className="w-16 h-16 bg-gradient-to-br from-purple-500 to-pink-500 rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-4 hover:scale-110 transition-transform">
                    {idx + 1}
                  </div>
                  <h3 className="text-xl font-bold mb-2">{step.title}</h3>
                  <p className="text-gray-400 text-sm">{step.desc}</p>
                </div>
                {idx < process.length - 1 && (
                  <div className="hidden md:block absolute top-8 left-1/2 w-full h-0.5 bg-gradient-to-r from-purple-500 to-pink-500 opacity-30"></div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="relative py-24 px-6 bg-gradient-to-b from-transparent via-blue-500/5 to-transparent">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              <span className="bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
                Project Portfolio
              </span>
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {projects.map((project, idx) => (
              <div
                key={idx}
                className="group relative bg-gradient-to-br from-gray-900 to-black border border-gray-800 rounded-2xl overflow-hidden hover:border-purple-500/50 transition-all hover:scale-105"
              >
                <div className={`absolute inset-0 bg-gradient-to-br ${project.gradient} opacity-0 group-hover:opacity-10 transition-opacity`}></div>
                
                <div className="relative z-10 p-8">
                  <div className="text-5xl font-bold text-gray-800 mb-4">0{idx + 1}</div>
                  <h3 className="text-2xl font-bold mb-4">{project.title}</h3>
                  <p className="text-gray-400 mb-6">{project.description}</p>
                  
                  <div className="flex flex-wrap gap-2">
                    {project.tech.map((tech, i) => (
                      <span key={i} className="px-3 py-1 bg-purple-500/20 border border-purple-500/30 rounded-full text-sm text-purple-300">
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="relative py-24 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            <span className="bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
              Let's Build Something Amazing
            </span>
          </h2>
          <p className="text-xl text-gray-400 mb-12">
            Ready to transform your business with AI agents? Get in touch with us today.
          </p>

          <div className="grid md:grid-cols-3 gap-6 mb-12">
            <div className="p-6 bg-gradient-to-br from-purple-500/10 to-transparent border border-purple-500/20 rounded-xl">
              <div className="text-lg font-semibold mb-2">Email</div>
              <a href="mailto:theblendvice@gmail.com" className="text-purple-400 hover:text-purple-300 transition-colors">
                theblendvice@gmail.com
              </a>
            </div>
            <div className="p-6 bg-gradient-to-br from-purple-500/10 to-transparent border border-purple-500/20 rounded-xl">
              <div className="text-lg font-semibold mb-2">Phone</div>
              <a href="tel:+923249204103" className="text-purple-400 hover:text-purple-300 transition-colors">
                +92-324-9204103
              </a>
            </div>
            <div className="p-6 bg-gradient-to-br from-purple-500/10 to-transparent border border-purple-500/20 rounded-xl">
              <div className="text-lg font-semibold mb-2">Website</div>
              <a href="https://www.blendvice.com" target="_blank" rel="noopener noreferrer" className="text-purple-400 hover:text-purple-300 transition-colors">
                www.blendvice.com
              </a>
            </div>
          </div>

          <button className="group px-8 py-4 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full font-semibold flex items-center justify-center gap-2 hover:scale-105 transition-transform mx-auto">
            Start Your Project
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </button>
        </div>
      </section>

      {/* Footer */}
      <footer className="relative py-8 px-6 border-t border-gray-800">
        <div className="max-w-6xl mx-auto text-center text-gray-400">
          <p>&copy; 2025 BlendVice. All rights reserved.</p>
        </div>
      </footer>

      <style jsx>{`
        @keyframes gradient {
          0%, 100% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
        }
        .animate-gradient {
          background-size: 200% 200%;
          animation: gradient 3s ease infinite;
        }
      `}</style>
    </div>
  );
}