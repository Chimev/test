import React, { useState, useEffect } from 'react';
import { Code, Zap, TrendingUp, Palette, Shield, Eye, Users, Clock, CheckCircle, ChevronLeft, ChevronRight, Star } from 'lucide-react';

export default function FreelancerAgency() {
  const [scrolled, setScrolled] = useState(false);
  const [currentTestimonial, setCurrentTestimonial] = useState(0);
  const [counters, setCounters] = useState({ projects: 0, freelancers: 0, satisfaction: 0 });

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('animate-in');
        }
      });
    }, { threshold: 0.1 });

    document.querySelectorAll('.fade-up, .fade-in').forEach(el => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const statsObserver = new IntersectionObserver((entries) => {
      if (entries[0].isIntersecting) {
        animateCounters();
      }
    }, { threshold: 0.5 });

    const statsSection = document.getElementById('stats');
    if (statsSection) statsObserver.observe(statsSection);

    return () => statsObserver.disconnect();
  }, []);

  const animateCounters = () => {
    const duration = 2000;
    const steps = 60;
    const increment = duration / steps;

    let step = 0;
    const interval = setInterval(() => {
      step++;
      const progress = step / steps;
      setCounters({
        projects: Math.floor(200 * progress),
        freelancers: Math.floor(50 * progress),
        satisfaction: Math.floor(98 * progress)
      });

      if (step >= steps) clearInterval(interval);
    }, increment);
  };

  const services = [
    { icon: Code, title: 'Web Development', desc: 'Full-stack solutions from concept to deployment' },
    { icon: Zap, title: 'Content Automation', desc: 'Streamline your content workflows with AI' },
    { icon: TrendingUp, title: 'SEO & Marketing', desc: 'Data-driven strategies that deliver results' },
    { icon: Palette, title: 'Design & Branding', desc: 'Memorable brands that stand out' }
  ];

  const testimonials = [
    { type: 'Client', name: 'Sarah Chen', role: 'CEO, TechStart', text: 'The escrow system gave us complete peace of mind. Outstanding quality and professionalism.' },
    { type: 'Freelancer', name: 'Marcus Rodriguez', role: 'Senior Developer', text: 'Finally, a platform that protects freelancers. Payment security and great clients!' },
    { type: 'Client', name: 'James Wilson', role: 'Founder, GrowthLab', text: 'Fast turnaround, transparent process, and exceptional results. Highly recommended!' }
  ];

  const nextTestimonial = () => {
    setCurrentTestimonial((prev) => (prev + 1) % testimonials.length);
  };

  const prevTestimonial = () => {
    setCurrentTestimonial((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  return (
    <div className="bg-[#0A0A0A] text-white">
      {/* Navigation */}
      <nav className={`fixed top-0 w-full z-50 transition-all duration-300 ${scrolled ? 'bg-[#0A0A0A]/95 backdrop-blur-lg border-b border-white/10' : 'bg-transparent'}`}>
        <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
          <div className="text-2xl font-bold bg-gradient-to-r from-[#0066FF] to-[#00FF88] bg-clip-text text-transparent">
            FreelanceHub
          </div>
          <ul className="hidden md:flex gap-8">
            {['Home', 'About', 'Services', 'Portfolio', 'Contact'].map(item => (
              <li key={item}>
                <a href={`#${item.toLowerCase()}`} className="relative group text-sm font-medium">
                  {item}
                  <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-[#00FF88] transition-all group-hover:w-full"></span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="min-h-screen flex items-center justify-center relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-radial from-[#0066FF]/15 via-transparent to-transparent animate-pulse-slow"></div>
        <div className="absolute top-20 right-20 w-96 h-96 bg-[#00FF88]/10 rounded-full blur-3xl animate-float"></div>
        <div className="absolute bottom-20 left-20 w-96 h-96 bg-[#0066FF]/10 rounded-full blur-3xl animate-float-delayed"></div>
        
        <div className="relative z-10 text-center px-6 max-w-5xl">
          <h1 className="text-5xl md:text-7xl font-extrabold mb-6 animate-fade-up">
            Your On-Demand <br />Freelancer Agency
          </h1>
          <p className="text-xl md:text-2xl text-white/80 mb-10 animate-fade-up-delayed">
            We unite top freelancers under one roof — flexible, fast, escrow-protected.
          </p>
          <div className="flex gap-4 justify-center flex-wrap animate-fade-up-delayed-2">
            <button className="px-8 py-4 bg-gradient-to-r from-[#0066FF] to-[#0066FF]/80 rounded-full font-semibold hover:scale-105 transition-transform shadow-lg shadow-[#0066FF]/50">
              Start Your Project
            </button>
            <button className="px-8 py-4 border-2 border-white/30 rounded-full font-semibold hover:border-[#00FF88] hover:text-[#00FF88] transition-all">
              Apply as Freelancer
            </button>
          </div>

          {/* Floating Icons */}
          <div className="absolute top-40 left-10 animate-float">
            <Code className="w-12 h-12 text-[#0066FF]/40" />
          </div>
          <div className="absolute top-60 right-32 animate-float-delayed">
            <Palette className="w-12 h-12 text-[#00FF88]/40" />
          </div>
          <div className="absolute bottom-40 right-20 animate-float">
            <TrendingUp className="w-12 h-12 text-[#0066FF]/40" />
          </div>
          <div className="absolute bottom-60 left-32 animate-float-delayed">
            <Zap className="w-12 h-12 text-[#00FF88]/40" />
          </div>
        </div>
      </section>

      {/* Value Proposition Strip */}
      <section className="py-16 bg-[#0A0A0A] border-y border-white/10">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {[
              { icon: Shield, text: 'Escrow Secured' },
              { icon: Eye, text: 'Transparent Workflows' },
              { icon: Users, text: 'Top Freelancers, Verified' },
              { icon: Clock, text: 'Fast Turnaround' }
            ].map((item, i) => (
              <div key={i} className="fade-up" style={{ animationDelay: `${i * 0.1}s` }}>
                <item.icon className="w-12 h-12 mx-auto mb-4 text-[#0066FF]" />
                <p className="font-semibold">{item.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services Overview */}
      <section className="py-24 bg-[#F9F9F9]">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-16 text-[#0A0A0A]">
            Our Services
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {services.map((service, i) => (
              <div
                key={i}
                className="fade-up bg-white p-8 rounded-2xl border-2 border-transparent hover:border-[#0066FF] hover:shadow-xl hover:shadow-[#0066FF]/20 hover:scale-105 transition-all duration-300 group"
                style={{ animationDelay: `${i * 0.15}s` }}
              >
                <service.icon className="w-12 h-12 mb-4 text-[#0066FF] group-hover:text-[#00FF88] transition-colors" />
                <h3 className="text-xl font-bold mb-3 text-[#0A0A0A]">{service.title}</h3>
                <p className="text-[#2A2A2A]">{service.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Escrow Workflow */}
      <section className="py-24 bg-[#0A0A0A]">
        <div className="max-w-6xl mx-auto px-6">
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-6">
            Escrow-Protected Workflow
          </h2>
          <p className="text-center text-white/70 mb-16 text-lg">
            Bring your freelancer or client — we secure the transaction
          </p>
          
          <div className="relative">
            <div className="flex flex-col md:flex-row justify-between items-center gap-8">
              {['Client Posts Project', 'Funds Held in Escrow', 'Freelancer Delivers', 'Payment Released'].map((step, i) => (
                <div key={i} className="fade-up flex-1 text-center" style={{ animationDelay: `${i * 0.2}s` }}>
                  <div className="w-16 h-16 mx-auto mb-4 bg-gradient-to-br from-[#0066FF] to-[#00FF88] rounded-full flex items-center justify-center text-2xl font-bold">
                    {i + 1}
                  </div>
                  <p className="font-semibold">{step}</p>
                </div>
              ))}
            </div>
            <div className="hidden md:block absolute top-8 left-0 right-0 h-0.5 bg-gradient-to-r from-[#0066FF] to-[#00FF88] -z-10"></div>
          </div>

          <div className="mt-16 grid md:grid-cols-2 gap-8">
            <div className="fade-up bg-[#2A2A2A]/50 p-8 rounded-2xl border border-white/10">
              <h3 className="text-2xl font-bold mb-4 text-[#00FF88]">For Clients</h3>
              <p className="text-white/80">Bring your freelancer, we escrow for you. Pay only when satisfied.</p>
            </div>
            <div className="fade-up bg-[#2A2A2A]/50 p-8 rounded-2xl border border-white/10">
              <h3 className="text-2xl font-bold mb-4 text-[#0066FF]">For Freelancers</h3>
              <p className="text-white/80">Bring your client, we escrow for you. Get paid securely, every time.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Portfolio */}
      <section className="py-24 bg-[#F9F9F9]">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-16 text-[#0A0A0A]">
            Featured Work
          </h2>
          <div className="grid md:grid-cols-3 gap-8">
            {[1, 2, 3].map((item) => (
              <div
                key={item}
                className="fade-up group relative h-80 bg-gradient-to-br from-[#0066FF]/20 to-[#00FF88]/20 rounded-2xl overflow-hidden cursor-pointer"
              >
                <div className="absolute inset-0 bg-[#0A0A0A]/0 group-hover:bg-[#0A0A0A]/80 transition-all duration-300 flex items-center justify-center">
                  <div className="opacity-0 group-hover:opacity-100 transition-opacity text-center p-6">
                    <h3 className="text-2xl font-bold mb-2">Project {item}</h3>
                    <p className="text-white/70">E-commerce Platform Redesign</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section id="stats" className="py-24 bg-gradient-to-r from-[#0066FF] to-[#00FF88] relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxwYXRoIGQ9Ik0zNiAxOGMzLjMxNCAwIDYgMi42ODYgNiA2cy0yLjY4NiA2LTYgNi02LTIuNjg2LTYtNiAyLjY4Ni02IDYtNnoiIHN0cm9rZT0iI2ZmZiIgc3Ryb2tlLW9wYWNpdHk9Ii4xIi8+PC9nPjwvc3ZnPg==')] opacity-20"></div>
        
        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="grid md:grid-cols-3 gap-12 text-center">
            <div className="fade-up">
              <div className="text-6xl font-bold mb-2">{counters.projects}+</div>
              <p className="text-xl">Projects Delivered</p>
            </div>
            <div className="fade-up">
              <div className="text-6xl font-bold mb-2">{counters.freelancers}+</div>
              <p className="text-xl">Expert Freelancers</p>
            </div>
            <div className="fade-up">
              <div className="text-6xl font-bold mb-2">{counters.satisfaction}%</div>
              <p className="text-xl">Client Satisfaction</p>
            </div>
          </div>

          <div className="mt-16 flex flex-wrap justify-center gap-8 items-center opacity-70">
            {[1, 2, 3, 4, 5].map((i) => (
              <div key={i} className="text-2xl font-bold">PARTNER {i}</div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 bg-white">
        <div className="max-w-4xl mx-auto px-6">
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-16 text-[#0A0A0A]">
            What People Say
          </h2>
          
          <div className="relative">
            <div className="bg-[#F9F9F9] p-12 rounded-2xl text-center">
              <div className="flex justify-center mb-4">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-6 h-6 text-[#00FF88] fill-current" />
                ))}
              </div>
              <p className="text-xl text-[#2A2A2A] mb-6 italic">"{testimonials[currentTestimonial].text}"</p>
              <p className="font-bold text-[#0A0A0A]">{testimonials[currentTestimonial].name}</p>
              <p className="text-sm text-[#2A2A2A]">{testimonials[currentTestimonial].role}</p>
              <span className="inline-block mt-4 px-4 py-1 bg-[#0066FF] text-white text-sm rounded-full">
                {testimonials[currentTestimonial].type}
              </span>
            </div>

            <button
              onClick={prevTestimonial}
              className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-4 w-12 h-12 bg-white rounded-full shadow-lg flex items-center justify-center hover:bg-[#00FF88] transition-colors group"
            >
              <ChevronLeft className="w-6 h-6 text-[#0A0A0A] group-hover:text-white" />
            </button>
            <button
              onClick={nextTestimonial}
              className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-4 w-12 h-12 bg-white rounded-full shadow-lg flex items-center justify-center hover:bg-[#00FF88] transition-colors group"
            >
              <ChevronRight className="w-6 h-6 text-[#0A0A0A] group-hover:text-white" />
            </button>
          </div>
        </div>
      </section>

      {/* CTA Strip */}
      <section className="py-24 bg-gradient-to-r from-[#0066FF] to-[#00FF88] relative overflow-hidden">
        <div className="max-w-4xl mx-auto px-6 text-center relative z-10">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Work with us — Freelancers & Clients welcome
          </h2>
          <p className="text-xl mb-10 opacity-90">
            Join our growing community of creators and businesses
          </p>
          <div className="flex gap-4 justify-center flex-wrap">
            <button className="px-8 py-4 bg-white text-[#0066FF] rounded-full font-bold hover:scale-105 transition-transform shadow-xl animate-pulse-subtle">
              Hire Now
            </button>
            <button className="px-8 py-4 bg-[#0A0A0A] text-white rounded-full font-bold hover:scale-105 transition-transform shadow-xl">
              Apply as Freelancer
            </button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#0A0A0A] py-16 border-t border-white/10">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-4 gap-12 mb-12">
            <div>
              <div className="text-2xl font-bold bg-gradient-to-r from-[#0066FF] to-[#00FF88] bg-clip-text text-transparent mb-4">
                FreelanceHub
              </div>
              <p className="text-white/60">Your trusted on-demand freelancer agency</p>
            </div>
            <div>
              <h4 className="font-bold mb-4">Quick Links</h4>
              <ul className="space-y-2 text-white/60">
                {['Home', 'About', 'Services', 'Portfolio', 'Contact'].map(link => (
                  <li key={link}>
                    <a href={`#${link.toLowerCase()}`} className="hover:text-[#00FF88] transition-colors">
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h4 className="font-bold mb-4">Contact</h4>
              <ul className="space-y-2 text-white/60">
                <li>hello@freelancehub.com</li>
                <li>+1 (555) 123-4567</li>
                <li>123 Agency St, City</li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold mb-4">Follow Us</h4>
              <div className="flex gap-4">
                {['Twitter', 'LinkedIn', 'Instagram'].map(social => (
                  <a
                    key={social}
                    href="#"
                    className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-[#00FF88] transition-colors"
                  >
                    <span className="sr-only">{social}</span>
                  </a>
                ))}
              </div>
            </div>
          </div>
          <div className="text-center text-white/40 text-sm pt-8 border-t border-white/10">
            © 2025 FreelanceHub. All rights reserved.
          </div>
        </div>
      </footer>

      <style>{`
        @keyframes fadeUp {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-20px); }
        }

        @keyframes floatDelayed {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-20px); }
        }

        @keyframes pulseSlow {
          0%, 100% { opacity: 0.8; }
          50% { opacity: 1; }
        }

        .animate-fade-up {
          animation: fadeUp 1s ease-out forwards;
        }

        .animate-fade-up-delayed {
          animation: fadeUp 1s ease-out 0.3s forwards;
          opacity: 0;
        }

        .animate-fade-up-delayed-2 {
          animation: fadeUp 1s ease-out 0.6s forwards;
          opacity: 0;
        }

        .animate-float {
          animation: float 6s ease-in-out infinite;
        }

        .animate-float-delayed {
          animation: floatDelayed 6s ease-in-out infinite 3s;
        }

        .animate-pulse-slow {
          animation: pulseSlow 8s ease-in-out infinite;
        }

        .animate-pulse-subtle {
          animation: pulseSlow 3s ease-in-out infinite;
        }

        .fade-up {
          opacity: 0;
          transform: translateY(30px);
          transition: opacity 0.8s ease-out, transform 0.8s ease-out;
        }

        .fade-up.animate-in {
          opacity: 1;
          transform: translateY(0);
        }

        .fade-in {
          opacity: 0;
          transition: opacity 0.8s ease-out;
        }

        .fade-in.animate-in {
          opacity: 1;
        }
      `}</style>
    </div>
  );
}