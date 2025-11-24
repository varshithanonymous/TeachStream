"use client";
import { useState, useEffect } from 'react';

export default function Page() {
  const [scrolled, setScrolled] = useState(false);
  
  const [formData, setFormData] = useState({"name": "", "email": "", "message": ""});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState(null);

  const handleFormChange = (e) => {
    setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus(null);

    try {
      const { submitForm } = await import('../lib/supabase');
      await submitForm(formData);
      setSubmitStatus('success');
      setFormData({"name": "", "email": "", "message": ""});
      setTimeout(() => setSubmitStatus(null), 5000);
    } catch (error) {
      console.error('Form error:', error);
      setSubmitStatus('error');
      setTimeout(() => setSubmitStatus(null), 8000);
    } finally {
      setIsSubmitting(false);
    }
  };
  
  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);
  
  return (
    <div className="min-h-screen">
      <nav className={`fixed top-0 w-full backdrop-blur-lg z-50 border-b transition-all duration-300 ${scrolled ? 'py-3 shadow-xl' : 'py-4'}`} style={{borderColor: '#334155', background: scrolled ? '#0f172aee' : '#0f172add'}}>
        <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
          <div className="flex items-center gap-3">
            
            <h1 className="text-2xl font-bold bg-gradient-to-r from-blue-500 to-purple-500 bg-clip-text text-transparent">TeachStream</h1>
          </div>
          <div className="hidden md:flex gap-6 items-center">
            <a href="#features" className="hover:opacity-70 transition-all duration-300 hover:scale-110">Features</a>
            <a href="#contact" className="hover:opacity-70 transition-all duration-300 hover:scale-110">Contact</a>
            <button className="rounded-lg px-6 py-2 font-semibold shadow-md hover:shadow-xl transition-all duration-300 transform hover:scale-105" style={{background: '#6366f1'}}>
              Get Started
            </button>
          </div>
        </div>
      </nav>

      <main className="pt-20">
        
        <section className="text-center py-32 min-h-screen flex items-center justify-center relative overflow-hidden">
          <div className="absolute inset-0 opacity-20">
            <div className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full animate-pulse-slow" style={{background: `radial-gradient(circle, #6366f1 0%, transparent 70%)`}}>></div>
            <div className="absolute bottom-1/4 right-1/4 w-96 h-96 rounded-full animate-pulse-slow" style={{background: `radial-gradient(circle, #ec4899 0%, transparent 70%)`}}>></div>
          </div>
          <div className="max-w-6xl mx-auto px-6 relative z-10">
            <h1 className="text-6xl md:text-8xl font-bold mb-6 animate-fade-in bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 bg-clip-text text-transparent">Empower Education with TeachStream 📚</h1>
            <p className="text-2xl md:text-4xl opacity-90 mb-10 max-w-4xl mx-auto leading-relaxed animate-slide-up">Built with AI to revolutionize teaching and learning through seamless video sharing.</p>
            <div className="flex gap-6 justify-center flex-wrap animate-fade-in">
              <button className="rounded-xl px-12 py-6 text-xl font-bold shadow-2xl transition-all duration-300 transform hover:scale-110 hover:shadow-2xl" style={{background: '#6366f1'}}>
                Get Started Now →
              </button>
              <button className="rounded-xl border-2 px-12 py-6 text-xl font-semibold hover:bg-white hover:bg-opacity-10 transition-all duration-300 transform hover:scale-105" style={{borderColor: '#334155'}}>
                Learn More
              </button>
            </div>
          </div>
        </section>

        <section className="py-20 max-w-6xl mx-auto px-6 animate-fade-in">
          <div className="rounded-2xl p-12 shadow-2xl" style={{background: 'linear-gradient(135deg, #6366f1 0%, #ec4899 100%)'}}>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
              
          <div className="text-center transform transition-all duration-300 hover:scale-110">
            <div className="text-6xl font-bold mb-2 bg-gradient-to-r from-pink-500 to-purple-500 bg-clip-text text-transparent animate-pulse-slow">
              10,000+
            </div>
            <div className="text-xl opacity-80">Teachers Empowered Globally</div>
          </div>
          <div className="text-center transform transition-all duration-300 hover:scale-110">
            <div className="text-6xl font-bold mb-2 bg-gradient-to-r from-pink-500 to-purple-500 bg-clip-text text-transparent animate-pulse-slow">
              98%
            </div>
            <div className="text-xl opacity-80">Customer Satisfaction</div>
          </div>
          <div className="text-center transform transition-all duration-300 hover:scale-110">
            <div className="text-6xl font-bold mb-2 bg-gradient-to-r from-pink-500 to-purple-500 bg-clip-text text-transparent animate-pulse-slow">
              500,000+
            </div>
            <div className="text-xl opacity-80">Videos Uploaded to Date</div>
          </div>
          <div className="text-center transform transition-all duration-300 hover:scale-110">
            <div className="text-6xl font-bold mb-2 bg-gradient-to-r from-pink-500 to-purple-500 bg-clip-text text-transparent animate-pulse-slow">
              24/7
            </div>
            <div className="text-xl opacity-80">Dedicated Support Availability</div>
          </div>
            </div>
          </div>
        </section>

        <section className="py-24 max-w-6xl mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="animate-slide-up">
              <h2 className="text-5xl font-bold mb-6 bg-gradient-to-r from-blue-500 to-purple-500 bg-clip-text text-transparent">About TeachStream</h2>
              <p className="text-xl opacity-90 leading-relaxed mb-6">TeachStream is a cutting-edge platform designed specifically for teachers and educators to share their teaching videos, collaborate, and inspire learners globally. Built with AI technology, our platform simplifies video uploads and organization, enabling educators to focus on what they do best: teaching.</p>
              <div className="rounded-xl p-6 mb-4 transition-all duration-300 hover:scale-105" style={{background: "#1e293b"}}><div className="font-bold text-lg mb-2">🎯 Our Mission</div><p className="opacity-80">To empower educators with innovative tools to share knowledge and create impactful learning experiences for students worldwide.</p></div>
              <div className="rounded-xl p-6 transition-all duration-300 hover:scale-105" style={{background: "#1e293b"}}><div className="font-bold text-lg mb-2">🚀 Our Vision</div><p className="opacity-80">To become the leading teaching ecosystem where educators and learners thrive through collaborative technology.</p></div>
            </div>
            <div className="rounded-xl p-12 text-center animate-fade-in" style={{background: '#1e293b'}}>
              <div className="text-8xl mb-6 animate-pulse-slow">🚀</div>
              <h3 className="text-3xl font-bold">Innovation Driven</h3>
            </div>
          </div>
        </section>

        <section className="py-24 max-w-4xl mx-auto px-6">
          <div className="rounded-2xl p-16 text-center shadow-2xl animate-slide-up" style={{background: 'linear-gradient(135deg, #6366f1 0%, #ec4899 100%)'}}>
            <h2 className="text-5xl md:text-6xl font-bold mb-6">Ready to Get Started?</h2>
            <p className="text-2xl mb-8 opacity-90">Join thousands of satisfied customers today</p>
            <div className="flex gap-4 justify-center flex-wrap">
              <button className="rounded-xl px-10 py-5 text-xl font-bold shadow-2xl transition-all duration-300 transform hover:scale-110" style={{background: 'white', color: '#6366f1'}}>
                Get Started Now
              </button>
              <button className="rounded-xl px-10 py-5 text-xl font-bold border-2 border-white hover:bg-white hover:bg-opacity-20 transition-all duration-300 transform hover:scale-105">
                Learn More
              </button>
            </div>
          </div>
        </section>
        
        <section id="contact" className="py-24 max-w-4xl mx-auto px-6">
          <h2 className="text-6xl font-bold text-center mb-4">Get In Touch</h2>
          <p className="text-2xl text-center opacity-80 mb-12">We'd love to hear from you</p>
          <div className="rounded-2xl p-12 shadow-2xl" style={{background: '#1e293b'}}>
            <form onSubmit={handleSubmit} className="space-y-6">
              
              <div>
                <label className="block mb-2 font-semibold text-lg">Your Name *</label>
                <input 
                  type="text"
                  name="name"
                  required
                  value={formData.name}
                  onChange={handleFormChange}
                  className="w-full rounded-lg px-4 py-3 bg-black bg-opacity-30 border focus:border-2 focus:outline-none transition-all" 
                  style={{borderColor: '#334155'}}
                  placeholder="Enter your name"
                />
              </div>

              <div>
                <label className="block mb-2 font-semibold text-lg">Your Email *</label>
                <input 
                  type="email"
                  name="email"
                  required
                  value={formData.email}
                  onChange={handleFormChange}
                  className="w-full rounded-lg px-4 py-3 bg-black bg-opacity-30 border focus:border-2 focus:outline-none transition-all" 
                  style={{borderColor: '#334155'}}
                  placeholder="Enter your email"
                />
              </div>

              <div>
                <label className="block mb-2 font-semibold text-lg">Message *</label>
                <textarea 
                  name="message"
                  required
                  value={formData.message}
                  onChange={handleFormChange}
                  rows="4"
                  className="w-full rounded-lg px-4 py-3 bg-black bg-opacity-30 border focus:border-2 focus:outline-none transition-all" 
                  style={{borderColor: '#334155'}}
                  placeholder="Write your message here"
                ></textarea>
              </div>
              
              {submitStatus === 'success' && (
                <div className="rounded-lg p-4 text-center font-semibold animate-fade-in" style={{background: '#10b981', color: 'white'}}>
                  ✓ Message sent successfully! We'll get back to you soon.
                </div>
              )}
              
              {submitStatus === 'error' && (
                <div className="rounded-lg p-4 text-center font-semibold animate-fade-in" style={{background: '#ef4444', color: 'white'}}>
                  ✗ Error sending message. Please try again.
                </div>
              )}
              
              <button 
                type="submit" 
                disabled={isSubmitting}
                className="w-full rounded-lg px-8 py-4 text-lg font-bold shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 disabled:opacity-50 disabled:cursor-not-allowed" 
                style={{background: '#6366f1'}}>
                {isSubmitting ? 'Submitting...' : 'Submit'}
              </button>
            </form>
          </div>
        </section>
      </main>

      <footer className="border-t py-12" style={{borderColor: '#334155'}}>
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid md:grid-cols-3 gap-8 mb-8">
            <div>
              <h3 className="font-bold text-2xl mb-4 bg-gradient-to-r from-blue-500 to-purple-500 bg-clip-text text-transparent">TeachStream</h3>
              <p className="opacity-70 text-lg">Built with AI</p>
            </div>
            <div>
              <h4 className="font-bold text-xl mb-4">Contact</h4>
              <p className="opacity-70 mb-2">contact@teachstream.com</p>
              <p className="opacity-70">+1-800-TEACHSTREAM</p>
            </div>
            <div>
              <h4 className="font-bold text-xl mb-4">Follow Us</h4>
              <div className="flex gap-4">
                <a href="#" className="hover:opacity-70 transition-all duration-300 hover:scale-110">Twitter</a>
                <a href="#" className="hover:opacity-70 transition-all duration-300 hover:scale-110">LinkedIn</a>
                <a href="#" className="hover:opacity-70 transition-all duration-300 hover:scale-110">GitHub</a>
              </div>
            </div>
          </div>
          <div className="text-center pt-8 border-t opacity-60" style={{borderColor: '#334155'}}>
            <p className="text-lg">© 2024 TeachStream • Built with AI • Powered by Supabase</p>
          </div>
        </div>
      </footer>
    </div>
  );
}