import { useState, FormEvent } from 'react';
import { motion } from 'motion/react';
import { Mail, Phone, MapPin, Send, MessageSquare, CheckCircle } from 'lucide-react';
import SEO from '@/components/SEO';

export default function Contact() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    // Simulate API call
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
    }, 1500);
  };

  return (
    <div className="pt-24 pb-20">
      <SEO 
        title="Contact KodraTek | Let's Talk Business"
        description="Get in touch with KodraTek for a free consultation. We are ready to help you achieve your business goals with custom software and AI solutions."
        canonical="https://kodratek.com/contact"
      />
      {/* Header */}
      <section className="bg-slate-50 text-slate-900 py-20 md:py-32 relative overflow-hidden border-b border-slate-100">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-[800px] h-[400px] opacity-30 pointer-events-none">
          <div className="absolute top-[-20%] left-[20%] w-[400px] h-[400px] rounded-full bg-brand-blue/10 blur-[100px]"></div>
          <div className="absolute top-[10%] right-[20%] w-[300px] h-[300px] rounded-full bg-brand-orange/10 blur-[80px]"></div>
        </div>
        <div className="container mx-auto px-4 md:px-6 relative z-10 text-center max-w-4xl">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-6xl font-bold mb-6 tracking-tight"
          >
            Get in <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-blue to-brand-orange">Touch</span>
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-xl text-slate-600 leading-relaxed"
          >
            Ready to start your next project? Contact us today for a free consultation and let's build something amazing together.
          </motion.p>
        </div>
      </section>

      {/* Contact Content */}
      <section className="py-24 bg-slate-50">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid lg:grid-cols-2 gap-16">
            {/* Contact Info */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              className="space-y-12"
            >
              <div>
                <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-6">Let's Talk Business</h2>
                <p className="text-lg text-slate-600 leading-relaxed mb-8">
                  Whether you need a custom software solution, an intelligent recruitment system, or smart agriculture tools, our team is ready to help you achieve your goals.
                </p>
              </div>

              <div className="space-y-8">
                <div className="flex items-start gap-6">
                  <div className="w-14 h-14 bg-brand-light rounded-2xl flex items-center justify-center text-brand-orange shrink-0">
                    <MapPin className="w-7 h-7" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-slate-900 mb-2">Our Headquarters</h3>
                    <p className="text-slate-600 leading-relaxed">
                      889 2/13 Maradana Road,<br />
                      Colombo
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-6">
                  <div className="w-14 h-14 bg-brand-light rounded-2xl flex items-center justify-center text-brand-orange shrink-0">
                    <Phone className="w-7 h-7" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-slate-900 mb-2">Call Us</h3>
                    <p className="text-slate-600 leading-relaxed">
                      +94 71 015 1151
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-6">
                  <div className="w-14 h-14 bg-brand-light rounded-2xl flex items-center justify-center text-brand-orange shrink-0">
                    <Mail className="w-7 h-7" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-slate-900 mb-2">Email Us</h3>
                    <p className="text-slate-600 leading-relaxed">
                      hello@kodratek.lk
                    </p>
                  </div>
                </div>
              </div>

              {/* Social Proof/Trust */}
              <div className="pt-12 border-t border-slate-200">
                <div className="flex items-center gap-4 mb-6">
                  <div className="flex -space-x-4">
                    {[1, 2, 3, 4].map((i) => (
                      <img 
                        key={i} 
                        src={`https://i.pravatar.cc/100?img=${i + 20}`} 
                        alt="Client" 
                        className="w-12 h-12 rounded-full border-2 border-white"
                      />
                    ))}
                  </div>
                  <div className="text-sm font-medium text-slate-600">
                    Join <span className="text-brand-orange font-bold">500+</span> satisfied clients
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Contact Form */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
            >
              <div className="bg-white rounded-3xl p-8 md:p-12 shadow-xl border border-slate-100 relative overflow-hidden">
                <div className="absolute top-0 right-0 w-32 h-32 bg-brand-orange/10 rounded-full blur-3xl"></div>
                
                <div className="flex items-center gap-3 mb-8 relative z-10">
                  <MessageSquare className="w-6 h-6 text-brand-blue" />
                  <h3 className="text-2xl font-bold text-slate-900">Send us a message</h3>
                </div>

                <form className="space-y-6 relative z-10" onSubmit={handleSubmit}>
                  {isSubmitted ? (
                    <motion.div 
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      className="bg-green-50 border border-green-200 rounded-2xl p-8 text-center"
                    >
                      <div className="w-16 h-16 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-4">
                        <CheckCircle className="w-8 h-8" />
                      </div>
                      <h4 className="text-xl font-bold text-slate-900 mb-2">Message Sent Successfully!</h4>
                      <p className="text-slate-600 mb-6">Thank you for reaching out. We'll get back to you within 24 hours.</p>
                      <button 
                        type="button"
                        onClick={() => setIsSubmitted(false)}
                        className="text-brand-orange font-semibold hover:text-orange-700 transition-colors"
                      >
                        Send another message
                      </button>
                    </motion.div>
                  ) : (
                    <>
                      <div className="grid md:grid-cols-2 gap-6">
                        <div className="space-y-2">
                          <label htmlFor="firstName" className="text-sm font-semibold text-slate-700">First Name <span className="text-red-500">*</span></label>
                          <input 
                            type="text" 
                            id="firstName" 
                            required
                            className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-brand-orange focus:ring-2 focus:ring-brand-orange/20 outline-none transition-all bg-slate-50 focus:bg-white"
                            placeholder="John"
                          />
                        </div>
                        <div className="space-y-2">
                          <label htmlFor="lastName" className="text-sm font-semibold text-slate-700">Last Name <span className="text-red-500">*</span></label>
                          <input 
                            type="text" 
                            id="lastName" 
                            required
                            className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-brand-orange focus:ring-2 focus:ring-brand-orange/20 outline-none transition-all bg-slate-50 focus:bg-white"
                            placeholder="Doe"
                          />
                        </div>
                      </div>

                      <div className="space-y-2">
                        <label htmlFor="email" className="text-sm font-semibold text-slate-700">Work Email <span className="text-red-500">*</span></label>
                        <input 
                          type="email" 
                          id="email" 
                          required
                          className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-brand-orange focus:ring-2 focus:ring-brand-orange/20 outline-none transition-all bg-slate-50 focus:bg-white"
                          placeholder="john@company.com"
                        />
                      </div>

                      <div className="space-y-2">
                        <label htmlFor="service" className="text-sm font-semibold text-slate-700">Service of Interest <span className="text-red-500">*</span></label>
                        <select 
                          id="service" 
                          required
                          className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-brand-orange focus:ring-2 focus:ring-brand-orange/20 outline-none transition-all bg-slate-50 focus:bg-white appearance-none"
                        >
                          <option value="">Select a service...</option>
                          <option value="web">Website Development</option>
                          <option value="recruit">Recruitment Systems</option>
                          <option value="agri">Smart Agriculture</option>
                          <option value="ai">Agentic AI Tools</option>
                          <option value="custom">Custom Software</option>
                          <option value="other">Other</option>
                        </select>
                      </div>

                      <div className="space-y-2">
                        <label htmlFor="message" className="text-sm font-semibold text-slate-700">Project Details <span className="text-red-500">*</span></label>
                        <textarea 
                          id="message" 
                          rows={4}
                          required
                          className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-brand-orange focus:ring-2 focus:ring-brand-orange/20 outline-none transition-all bg-slate-50 focus:bg-white resize-none"
                          placeholder="Tell us about your project goals, timeline, and budget..."
                        ></textarea>
                      </div>

                      <button 
                        type="submit"
                        disabled={isSubmitting}
                        className="w-full bg-brand-blue hover:bg-blue-900 text-white px-8 py-4 rounded-xl font-bold transition-all flex items-center justify-center gap-2 group disabled:opacity-70 disabled:cursor-not-allowed"
                      >
                        {isSubmitting ? 'Sending...' : 'Send Message'}
                        {!isSubmitting && <Send className="w-5 h-5 group-hover:translate-x-1 transition-transform" />}
                      </button>
                      
                      <p className="text-xs text-center text-slate-500 mt-4">
                        By submitting this form, you agree to our Privacy Policy and Terms of Service.
                      </p>
                    </>
                  )}
                </form>
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
}
