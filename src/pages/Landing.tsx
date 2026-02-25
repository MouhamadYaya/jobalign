import React from 'react';
import { Link } from 'react-router-dom';
import { Button } from '../components/ui/Button';
import { CheckCircle, ArrowRight, Star, ChevronDown, Menu, X, Zap, Shield, TrendingUp } from 'lucide-react';
import { useState } from 'react';
import { motion } from 'motion/react';

export default function Landing() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => setIsMenuOpen(!isMenuOpen);

  const fadeInUp = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } }
  };

  const staggerContainer = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2
      }
    }
  };

  return (
    <div className="min-h-screen bg-[#050505] text-white font-sans selection:bg-blue-500/30 overflow-x-hidden">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-[#050505]/80 backdrop-blur-xl border-b border-white/5">
        <div className="max-w-7xl mx-auto px-6 h-24 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-blue-400 rounded-xl flex items-center justify-center shadow-lg shadow-blue-500/20">
              <span className="font-bold text-white text-xl">J</span>
            </div>
            <span className="text-2xl font-bold tracking-tight">JobAlign</span>
          </div>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-10">
            <a href="#features" className="text-sm font-medium text-gray-400 hover:text-white transition-colors">Features</a>
            <a href="#how-it-works" className="text-sm font-medium text-gray-400 hover:text-white transition-colors">How it Works</a>
            <a href="#pricing" className="text-sm font-medium text-gray-400 hover:text-white transition-colors">Pricing</a>
            <a href="#faq" className="text-sm font-medium text-gray-400 hover:text-white transition-colors">FAQ</a>
          </div>

          <div className="hidden md:flex items-center gap-4">
            <Link to="/login">
              <Button variant="ghost" className="text-gray-300 hover:text-white hover:bg-white/5">
                Sign In
              </Button>
            </Link>
            <Link to="/register">
              <Button className="bg-blue-600 hover:bg-blue-500 text-white rounded-full px-8 py-6 shadow-lg shadow-blue-600/20 transition-all hover:scale-105">
                Get Started Free
              </Button>
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button className="md:hidden text-gray-300" onClick={toggleMenu}>
            {isMenuOpen ? <X /> : <Menu />}
          </button>
        </div>

        {/* Mobile Nav */}
        {isMenuOpen && (
          <div className="md:hidden bg-[#050505] border-b border-white/10 p-6 space-y-6 absolute w-full z-50">
            <a href="#features" className="block text-lg text-gray-300 hover:text-white" onClick={toggleMenu}>Features</a>
            <a href="#how-it-works" className="block text-lg text-gray-300 hover:text-white" onClick={toggleMenu}>How it Works</a>
            <a href="#pricing" className="block text-lg text-gray-300 hover:text-white" onClick={toggleMenu}>Pricing</a>
            <div className="pt-6 border-t border-white/10 flex flex-col gap-4">
              <Link to="/login" onClick={toggleMenu}>
                <Button variant="ghost" className="w-full justify-start text-gray-300 text-lg">Sign In</Button>
              </Link>
              <Link to="/register" onClick={toggleMenu}>
                <Button className="w-full bg-blue-600 py-6 text-lg">Get Started Free</Button>
              </Link>
            </div>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section className="pt-48 pb-32 px-6 relative overflow-hidden">
        {/* Background Gradients */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1200px] h-[800px] bg-blue-600/10 blur-[150px] rounded-full pointer-events-none" />
        <div className="absolute bottom-0 right-0 w-[800px] h-[600px] bg-purple-600/5 blur-[150px] rounded-full pointer-events-none" />
        
        <div className="max-w-5xl mx-auto text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-3 px-4 py-2 rounded-full bg-white/5 border border-white/10 mb-10 backdrop-blur-sm"
          >
            <div className="flex -space-x-3">
              <img src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop&crop=faces" alt="User" className="w-8 h-8 rounded-full border-2 border-black object-cover" />
              <img src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&h=100&fit=crop&crop=faces" alt="User" className="w-8 h-8 rounded-full border-2 border-black object-cover" />
              <img src="https://images.unsplash.com/photo-1517841905240-472988babdf9?w=100&h=100&fit=crop&crop=faces" alt="User" className="w-8 h-8 rounded-full border-2 border-black object-cover" />
            </div>
            <span className="text-sm font-medium text-gray-300">Trusted by 10,000+ job seekers</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="text-5xl md:text-7xl font-bold tracking-tight mb-8 leading-[1.1]"
          >
            ATS-optimized resumes <br className="hidden md:block" />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-500">that get you hired.</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="text-xl md:text-2xl text-gray-400 mb-12 max-w-3xl mx-auto leading-relaxed"
          >
            Stop sending resumes into the void. Optimize your application for any job in seconds, tailored to pass ATS filters and impress hiring managers.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="flex flex-col items-center justify-center"
          >
            <Link to="/register">
              <Button size="lg" className="bg-blue-600 hover:bg-blue-500 text-white rounded-full px-12 py-8 text-xl font-semibold shadow-xl shadow-blue-600/30 transition-all hover:scale-105 hover:shadow-blue-600/50">
                Optimize Your Resume Free
              </Button>
            </Link>
            <p className="mt-6 text-sm text-gray-500">No credit card required. Free plan available.</p>
          </motion.div>
        </div>
      </section>

      {/* Social Proof / Logos */}
      <section className="py-16 border-y border-white/5 bg-white/[0.02]">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <p className="text-sm text-gray-500 mb-10 uppercase tracking-widest font-medium">Compatible with major job boards</p>
          <div className="flex flex-wrap justify-center items-center gap-12 md:gap-20 transition-all duration-700">
            {/* LinkedIn */}
            <div className="flex items-center gap-2 px-4 py-2 bg-[#0077B5]/10 rounded-lg border border-[#0077B5]/20">
              <svg className="h-6 w-6 fill-[#0077B5]" viewBox="0 0 24 24"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 21.227.792 22 1.771 22h20.451C23.2 22 24 21.227 24 20.271V1.729C24 .774 23.2 0 22.225 0z"/></svg>
              <span className="font-bold text-[#0077B5] text-lg">LinkedIn</span>
            </div>
            
            {/* Indeed */}
            <div className="px-4 py-2 bg-[#2164f3]/10 rounded-lg border border-[#2164f3]/20">
              <span className="text-2xl font-bold tracking-tighter text-[#2164f3]">indeed</span>
            </div>

            {/* Glassdoor */}
            <div className="px-4 py-2 bg-[#0CAA41]/10 rounded-lg border border-[#0CAA41]/20">
              <span className="text-2xl font-bold tracking-tighter text-[#0CAA41]">glassdoor</span>
            </div>

            {/* Monster */}
            <div className="px-4 py-2 bg-[#6E46AE]/10 rounded-lg border border-[#6E46AE]/20">
              <span className="text-2xl font-extrabold tracking-tighter text-[#6E46AE]">MONSTER</span>
            </div>

            {/* ZipRecruiter */}
            <div className="px-4 py-2 bg-[#37A000]/10 rounded-lg border border-[#37A000]/20">
              <span className="text-xl font-bold tracking-tighter text-[#37A000] italic">ZipRecruiter</span>
            </div>
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section id="features" className="py-32 px-6 relative">
        <div className="max-w-7xl mx-auto">
          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={fadeInUp}
            className="text-center mb-24"
          >
            <h2 className="text-4xl md:text-6xl font-bold mb-8">Everything you need to <br/>land your next role.</h2>
            <p className="text-xl text-gray-400 max-w-2xl mx-auto">Powerful AI features designed to accelerate your job search and connect you with the right opportunities.</p>
          </motion.div>

          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={staggerContainer}
            className="grid md:grid-cols-2 gap-8"
          >
            <FeatureCard
              icon={<Zap className="w-8 h-8 text-yellow-400" />}
              title="Intelligent Job Matching"
              description="Our AI scans your resume against job descriptions to identify gaps and provide actionable recommendations to increase your match score."
              items={['Instant match scoring', 'Keyword gap analysis', 'Tailored recommendations']}
            />
            <FeatureCard
              icon={<CheckCircle className="w-8 h-8 text-blue-400" />}
              title="Voice-Aligned Content"
              description="Generate cover letters and outreach messages that sound exactly like you. We analyze your writing style to maintain authenticity."
              items={['Tone analysis', 'Style mimicry', 'Authentic phrasing']}
            />
            <FeatureCard
              icon={<TrendingUp className="w-8 h-8 text-green-400" />}
              title="ATS-Ready Parsing"
              description="Import your PDF resume and let our system parse it into structured data, ready for optimization and export."
              items={['PDF extraction', 'Structured editing', 'Format preservation']}
            />
            <FeatureCard
              icon={<Shield className="w-8 h-8 text-purple-400" />}
              title="Application Tracking"
              description="Keep track of every application, generated document, and analysis in one centralized dashboard."
              items={['History log', 'Version control', 'Status tracking']}
            />
          </motion.div>
        </div>
      </section>

      {/* Comparison Table */}
      <section className="py-32 px-6 bg-gradient-to-b from-[#0A0A0A] to-black border-y border-white/5">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeInUp}
          >
            <h2 className="text-3xl md:text-5xl font-bold text-center mb-20">JobAlign vs. everyone else</h2>
            
            <div className="overflow-hidden rounded-2xl border border-white/10 bg-white/[0.02]">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-white/10 bg-white/5">
                    <th className="py-6 px-8 text-gray-400 font-medium uppercase tracking-wider text-sm">Feature</th>
                    <th className="py-6 px-8 text-blue-400 font-bold bg-blue-500/10 text-lg">JobAlign</th>
                    <th className="py-6 px-8 text-gray-400 font-medium uppercase tracking-wider text-sm">Competitors</th>
                    <th className="py-6 px-8 text-gray-400 font-medium uppercase tracking-wider text-sm">Manual</th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    { feature: 'Pass ATS Filters', us: '95% Success', them: 'Generic Templates', manual: '25% Success' },
                    { feature: 'Writing Style', us: 'Your Authentic Voice', them: 'Robotic / Spammy', manual: 'Slow & Painful' },
                    { feature: 'Time Per Application', us: '5-10 min', them: '30 sec (Low Quality)', manual: '2+ hours' },
                    { feature: 'Interview Rate', us: '15-25%', them: '2-5%', manual: '8-12%' },
                  ].map((row, i) => (
                    <tr key={i} className="border-b border-white/5 hover:bg-white/5 transition-colors">
                      <td className="py-6 px-8 text-white font-medium text-lg">{row.feature}</td>
                      <td className="py-6 px-8 text-blue-400 font-bold bg-blue-500/5 text-lg">{row.us}</td>
                      <td className="py-6 px-8 text-gray-400">{row.them}</td>
                      <td className="py-6 px-8 text-gray-400">{row.manual}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </motion.div>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="py-32 px-6">
        <div className="max-w-3xl mx-auto">
          <motion.h2 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeInUp}
            className="text-3xl md:text-5xl font-bold text-center mb-16"
          >
            Frequently Asked Questions
          </motion.h2>
          
          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={staggerContainer}
            className="space-y-6"
          >
            <FaqItem 
              question="How does the AI know my voice?" 
              answer="We analyze samples of your previous writing (emails, cover letters) to understand your tone, sentence structure, and vocabulary. We then use this profile to generate new content that sounds like you." 
            />
            <FaqItem 
              question="Is my data secure?" 
              answer="Yes. Your resumes and personal data are encrypted and stored securely. We do not share your personal data with third parties without your consent." 
            />
            <FaqItem 
              question="Can I export the optimized resume?" 
              answer="Currently, we help you optimize the content which you can copy back into your resume editor. Full PDF export with formatting is coming soon." 
            />
            <FaqItem 
              question="Does it work for all industries?" 
              answer="Yes! Our AI is trained on millions of job descriptions across tech, finance, healthcare, creative arts, and more." 
            />
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-16 px-6 border-t border-white/10 bg-black">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
              <span className="font-bold text-white text-sm">J</span>
            </div>
            <span className="text-xl font-bold">JobAlign</span>
          </div>
          
          <div className="flex gap-10 text-sm text-gray-400">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
            <a href="#" className="hover:text-white transition-colors">Contact Support</a>
          </div>
          
          <div className="text-sm text-gray-600">
            © 2026 JobAlign. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  );
}

function FeatureCard({ icon, title, description, items }: { icon: React.ReactNode, title: string, description: string, items: string[] }) {
  return (
    <motion.div 
      variants={{
        hidden: { opacity: 0, y: 20 },
        visible: { opacity: 1, y: 0, transition: { duration: 0.5 } }
      }}
      className="p-10 rounded-3xl bg-white/[0.03] border border-white/10 hover:border-blue-500/30 hover:bg-white/[0.05] transition-all group"
    >
      <div className="w-16 h-16 rounded-2xl bg-white/5 flex items-center justify-center mb-8 group-hover:scale-110 transition-transform duration-300 border border-white/5">
        {icon}
      </div>
      <h3 className="text-2xl font-bold mb-4">{title}</h3>
      <p className="text-gray-400 mb-8 leading-relaxed text-lg">{description}</p>
      <ul className="space-y-3">
        {items.map((item, i) => (
          <li key={i} className="flex items-center text-gray-300">
            <CheckCircle className="w-5 h-5 text-blue-500 mr-3" />
            {item}
          </li>
        ))}
      </ul>
    </motion.div>
  );
}

function FaqItem({ question, answer }: { question: string, answer: string }) {
  const [isOpen, setIsOpen] = useState(false);
  
  return (
    <motion.div 
      variants={{
        hidden: { opacity: 0, y: 10 },
        visible: { opacity: 1, y: 0 }
      }}
      className="border border-white/10 rounded-xl bg-white/[0.03] overflow-hidden"
    >
      <button 
        className="w-full flex items-center justify-between p-6 text-left hover:bg-white/5 transition-colors"
        onClick={() => setIsOpen(!isOpen)}
      >
        <span className="font-medium text-lg pr-8">{question}</span>
        <ChevronDown className={`w-5 h-5 transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`} />
      </button>
      {isOpen && (
        <div className="px-6 pb-6 text-gray-400 leading-relaxed border-t border-white/5 pt-4">
          {answer}
        </div>
      )}
    </motion.div>
  );
}
