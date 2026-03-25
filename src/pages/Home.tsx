import { motion } from 'motion/react';
import { ArrowRight, CheckCircle2, Code2, Cpu, Leaf, Users, Zap, BarChart3, ShieldCheck, Sparkles, Globe, LineChart, Layers } from 'lucide-react';
import { Link } from 'react-router-dom';
import { cn } from '@/lib/utils';
import SEO from '@/components/SEO';

const features = [
  'Scalable Architecture',
  'Enterprise-Grade Security',
  '24/7 Technical Support',
  'Agile Development Process',
  'Cloud-Native Solutions',
  'Data-Driven Insights',
];

export default function Home() {
  return (
    <div className="overflow-hidden bg-white">
      <SEO 
        title="KodraTek | Enterprise IT & AI Solutions"
        description="KodraTek delivers cutting-edge software, agentic AI tools, and smart systems to transform your operations, automate workflows, and drive unprecedented growth."
        canonical="https://kodratek.com/"
      />
      {/* Hero Section */}
      <section className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden min-h-[90vh] flex items-center">
        {/* Background Video */}
        <div className="absolute inset-0 w-full h-full z-0">
          {/* 
            HOW TO ADD YOUR OWN VIDEO:
            1. Create a folder named 'videos' inside the 'public' folder.
            2. Add your video file there and name it 'hero-background.mp4'.
            (The current src points to this local path)
          */}
          <video
            autoPlay
            loop
            muted
            playsInline
            className="absolute inset-0 w-full h-full object-cover opacity-40"
          >
            <source src="/videos/hero-background.mp4" type="video/mp4" />
          </video>
          {/* Gradient Overlay to ensure text readability and blend with the next section */}
          <div className="absolute inset-0 bg-gradient-to-b from-white/70 via-white/80 to-white"></div>
        </div>

        {/* Abstract Background Elements */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-[1000px] h-[500px] opacity-30 pointer-events-none z-0">
          <div className="absolute top-[-20%] left-[20%] w-[600px] h-[600px] rounded-full bg-brand-blue/20 blur-[120px]"></div>
          <div className="absolute top-[10%] right-[20%] w-[500px] h-[500px] rounded-full bg-brand-orange/10 blur-[100px]"></div>
        </div>

        <div className="container mx-auto px-4 md:px-6 relative z-10">
          <div className="flex flex-col items-center text-center max-w-4xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-brand-blue/5 border border-brand-blue/10 text-sm font-medium text-brand-blue mb-8"
            >
              <Sparkles className="w-4 h-4 text-brand-orange" />
              <span>Introducing KodraTek AI Solutions</span>
              <div className="w-px h-4 bg-brand-blue/20 mx-1"></div>
              <Link to="/solutions" className="flex items-center gap-1 hover:text-brand-orange transition-colors">
                Read more <ArrowRight className="w-3 h-3" />
              </Link>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="text-5xl md:text-7xl lg:text-[80px] font-bold tracking-tighter text-slate-900 leading-[1.05] mb-8"
            >
              Scale your business with <br className="hidden md:block" />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-blue via-blue-700 to-brand-orange">
                intelligent IT solutions.
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="text-lg md:text-xl text-slate-600 mb-10 max-w-2xl leading-relaxed"
            >
              KodraTek delivers cutting-edge software, agentic AI tools, and smart systems to transform your operations, automate workflows, and drive unprecedented growth.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="flex flex-col sm:flex-row items-center gap-4 w-full sm:w-auto"
            >
              <Link
                to="/contact"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-brand-blue hover:bg-blue-900 text-white px-8 py-4 rounded-full font-semibold transition-all shadow-lg shadow-brand-blue/20 hover:shadow-brand-blue/30 hover:-translate-y-0.5"
              >
                Start Your Project
              </Link>
              <Link
                to="/services"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-white hover:bg-slate-50 text-slate-900 border border-slate-200 px-8 py-4 rounded-full font-semibold transition-all hover:-translate-y-0.5"
              >
                Explore Services
              </Link>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Bento Grid Features */}
      <section className="py-24 bg-white relative z-20">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <p className="text-brand-orange font-semibold tracking-wide uppercase text-sm mb-3">Everything you need</p>
            <h2 className="text-3xl md:text-5xl font-bold text-slate-900 tracking-tight mb-6">A complete suite for modern business.</h2>
            <p className="text-lg text-slate-600">
              We provide end-to-end technology services designed to optimize your workflows, enhance customer experiences, and scale your operations.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-7xl mx-auto">
            {/* Card 1: AI Solutions */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="bg-slate-50 rounded-3xl border border-slate-200 group hover:border-brand-blue/30 transition-colors overflow-hidden flex flex-col"
            >
              <div className="h-48 relative overflow-hidden">
                {/* 
                  HOW TO ADD YOUR OWN IMAGE:
                  1. Create a folder named 'images' inside the 'public' folder.
                  2. Inside 'images', create a folder named 'services'.
                  3. Add your image there and name it 'ai-solutions.jpg'.
                  (The onError fallback keeps the site looking good until you add your file)
                */}
                <img 
                  src="/images/services/ai-solutions.jpg" 
                  onError={(e) => { e.currentTarget.src = "https://images.unsplash.com/photo-1677442136019-21780ecad995?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" }}
                  alt="AI Solutions" 
                  className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="p-6 relative z-10 flex-1 flex flex-col bg-slate-50">
                <div className="w-12 h-12 bg-white rounded-xl shadow-sm border border-slate-200 flex items-center justify-center text-brand-blue mb-4 -mt-12 relative z-20">
                  <Cpu className="w-6 h-6" />
                </div>
                <h3 className="text-lg font-bold text-slate-900 mb-2">AI Solutions</h3>
                <p className="text-sm text-slate-600 leading-relaxed">
                  We design and develop intelligent systems that automate processes and enhance decision-making.
                </p>
              </div>
            </motion.div>

            {/* Card 2: Data Engineering & Analytics */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="bg-slate-50 rounded-3xl border border-slate-200 group hover:border-brand-orange/30 transition-colors overflow-hidden flex flex-col"
            >
              <div className="h-48 relative overflow-hidden">
                <img 
                  src="/images/services/data-engineering.jpg" 
                  onError={(e) => { e.currentTarget.src = "https://images.unsplash.com/photo-1551288049-bebda4e38f71?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" }}
                  alt="Data Engineering & Analytics" 
                  className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="p-6 relative z-10 flex-1 flex flex-col bg-slate-50">
                <div className="w-12 h-12 bg-white rounded-xl shadow-sm border border-slate-200 flex items-center justify-center text-brand-orange mb-4 -mt-12 relative z-20">
                  <BarChart3 className="w-6 h-6" />
                </div>
                <h3 className="text-lg font-bold text-slate-900 mb-2">Data Engineering & Analytics</h3>
                <p className="text-sm text-slate-600 leading-relaxed">
                  Transform your data into actionable insights with scalable data solutions.
                </p>
              </div>
            </motion.div>

            {/* Card 3: IoT Solutions */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="bg-slate-50 rounded-3xl border border-slate-200 group hover:border-brand-blue/30 transition-colors overflow-hidden flex flex-col"
            >
              <div className="h-48 relative overflow-hidden">
                <img 
                  src="/images/services/iot-solutions.jpg" 
                  onError={(e) => { e.currentTarget.src = "https://images.unsplash.com/photo-1518770660439-4636190af475?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" }}
                  alt="IoT Solutions" 
                  className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="p-6 relative z-10 flex-1 flex flex-col bg-slate-50">
                <div className="w-12 h-12 bg-white rounded-xl shadow-sm border border-slate-200 flex items-center justify-center text-brand-blue mb-4 -mt-12 relative z-20">
                  <Zap className="w-6 h-6" />
                </div>
                <h3 className="text-lg font-bold text-slate-900 mb-2">IoT Solutions</h3>
                <p className="text-sm text-slate-600 leading-relaxed">
                  Connect and control your devices with smart, reliable IoT systems.
                </p>
              </div>
            </motion.div>

            {/* Card 4: Custom Software & Web Dev */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
              className="bg-slate-50 rounded-3xl border border-slate-200 group hover:border-brand-orange/30 transition-colors overflow-hidden flex flex-col"
            >
              <div className="h-48 relative overflow-hidden">
                <img 
                  src="/images/services/custom-software.jpg" 
                  onError={(e) => { e.currentTarget.src = "https://images.unsplash.com/photo-1555066931-4365d14bab8c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" }}
                  alt="Custom Software" 
                  className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="p-6 relative z-10 flex-1 flex flex-col bg-slate-50">
                <div className="w-12 h-12 bg-white rounded-xl shadow-sm border border-slate-200 flex items-center justify-center text-brand-orange mb-4 -mt-12 relative z-20">
                  <Code2 className="w-6 h-6" />
                </div>
                <h3 className="text-lg font-bold text-slate-900 mb-2">Custom Software</h3>
                <p className="text-sm text-slate-600 leading-relaxed">
                  Robust applications that support and scale your business operations.
                </p>
              </div>
            </motion.div>

            {/* Card 5: AI + IoT Integration */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4 }}
              className="bg-slate-50 rounded-3xl border border-slate-200 group hover:border-green-500/30 transition-colors overflow-hidden flex flex-col"
            >
              <div className="h-48 relative overflow-hidden">
                <img 
                  src="/images/services/ai-iot-integration.jpg" 
                  onError={(e) => { e.currentTarget.src = "https://images.unsplash.com/photo-1625246333195-78d9c38ad449?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" }}
                  alt="AI + IoT Integration" 
                  className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="p-6 relative z-10 flex-1 flex flex-col bg-slate-50">
                <div className="w-12 h-12 bg-white rounded-xl shadow-sm border border-slate-200 flex items-center justify-center text-green-500 mb-4 -mt-12 relative z-20">
                  <Layers className="w-6 h-6" />
                </div>
                <h3 className="text-lg font-bold text-slate-900 mb-2">AI + IoT Integration</h3>
                <p className="text-sm text-slate-600 leading-relaxed">
                  We combine AI and IoT to build powerful, intelligent ecosystems.
                </p>
              </div>
            </motion.div>

            {/* Card 6: Cloud & Infrastructure */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.5 }}
              className="bg-slate-50 rounded-3xl border border-slate-200 group hover:border-indigo-500/30 transition-colors overflow-hidden flex flex-col"
            >
              <div className="h-48 relative overflow-hidden">
                <img 
                  src="/images/services/cloud-infrastructure.jpg" 
                  onError={(e) => { e.currentTarget.src = "https://images.unsplash.com/photo-1451187580459-43490279c0fa?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" }}
                  alt="Cloud & Infrastructure" 
                  className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="p-6 relative z-10 flex-1 flex flex-col bg-slate-50">
                <div className="w-12 h-12 bg-white rounded-xl shadow-sm border border-slate-200 flex items-center justify-center text-indigo-500 mb-4 -mt-12 relative z-20">
                  <Globe className="w-6 h-6" />
                </div>
                <h3 className="text-lg font-bold text-slate-900 mb-2">Cloud & Infrastructure</h3>
                <p className="text-sm text-slate-600 leading-relaxed">
                  Secure, scalable, and high-performance infrastructure for modern applications.
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Dashboard/App Mockup */}
      <section className="py-20 bg-slate-50 overflow-hidden relative">
        <div className="container mx-auto px-4 md:px-6 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative max-w-5xl mx-auto"
          >
            <div className="absolute inset-0 bg-gradient-to-t from-slate-50 via-transparent to-transparent z-10 h-full w-full pointer-events-none"></div>
            <div className="rounded-2xl md:rounded-[32px] border border-slate-200/60 bg-white/50 backdrop-blur-xl shadow-2xl overflow-hidden p-2 md:p-4">
              <div className="rounded-xl md:rounded-[24px] overflow-hidden border border-slate-100 bg-slate-50 relative aspect-[16/9] flex items-center justify-center">
                {/* Abstract Dashboard UI */}
                <div className="absolute inset-0 p-6 md:p-10 flex flex-col gap-6">
                  {/* Header */}
                  <div className="flex items-center justify-between border-b border-slate-200 pb-6">
                    <div className="flex items-center gap-4">
                      <div className="w-10 h-10 rounded-xl bg-brand-blue flex items-center justify-center">
                        <span className="text-white font-bold">K</span>
                      </div>
                      <div className="h-6 w-32 bg-slate-200 rounded-md"></div>
                    </div>
                    <div className="flex gap-3">
                      <div className="h-8 w-8 rounded-full bg-slate-200"></div>
                      <div className="h-8 w-8 rounded-full bg-slate-200"></div>
                    </div>
                  </div>
                  {/* Body */}
                  <div className="flex-1 grid grid-cols-12 gap-6">
                    <div className="col-span-3 space-y-4 hidden md:block">
                      {[1, 2, 3, 4, 5].map(i => (
                        <div key={i} className="h-10 w-full bg-slate-200/50 rounded-lg"></div>
                      ))}
                    </div>
                    <div className="col-span-12 md:col-span-9 flex flex-col gap-6">
                      <div className="grid grid-cols-3 gap-6">
                        {[1, 2, 3].map(i => (
                          <div key={i} className="h-24 bg-white rounded-xl border border-slate-200 p-4 flex flex-col justify-between shadow-sm">
                            <div className="h-4 w-1/2 bg-slate-100 rounded"></div>
                            <div className="h-8 w-3/4 bg-slate-200 rounded"></div>
                          </div>
                        ))}
                      </div>
                      <div className="flex-1 bg-white rounded-xl border border-slate-200 p-6 shadow-sm relative overflow-hidden">
                        <div className="absolute bottom-0 left-0 w-full h-1/2 bg-gradient-to-t from-brand-blue/5 to-transparent"></div>
                        <div className="h-full w-full flex items-end justify-between gap-2 px-4">
                          {[40, 70, 45, 90, 65, 85, 100, 60, 80].map((h, i) => (
                            <div key={i} className="w-full bg-brand-blue/20 rounded-t-md relative" style={{ height: `${h}%` }}>
                              <div className="absolute bottom-0 left-0 w-full bg-brand-blue rounded-t-md" style={{ height: `${h * 0.7}%` }}></div>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Logo Marquee */}
      <section className="py-10 border-y border-slate-100 bg-white overflow-hidden">
        <div className="container mx-auto px-4 md:px-6 mb-6">
          <p className="text-center text-sm font-semibold text-slate-500 uppercase tracking-wider">Trusted by innovative companies worldwide</p>
        </div>
        <div className="flex w-full overflow-hidden relative">
          <div className="absolute left-0 top-0 bottom-0 w-32 bg-gradient-to-r from-white to-transparent z-10"></div>
          <div className="absolute right-0 top-0 bottom-0 w-32 bg-gradient-to-l from-white to-transparent z-10"></div>
          
          <div className="flex animate-marquee whitespace-nowrap items-center gap-16 md:gap-24 px-8 opacity-50 grayscale">
            {[...Array(2)].map((_, i) => (
              <div key={i} className="flex items-center gap-16 md:gap-24">
                <span className="text-2xl font-bold font-serif">Acme Corp</span>
                <span className="text-2xl font-bold font-sans tracking-tighter">GLOBAL</span>
                <span className="text-2xl font-bold font-mono">TECH.IO</span>
                <span className="text-2xl font-bold italic">Innovate</span>
                <span className="text-2xl font-bold tracking-widest">NEXUS</span>
                <span className="text-2xl font-bold font-serif">Acme Corp</span>
                <span className="text-2xl font-bold font-sans tracking-tighter">GLOBAL</span>
                <span className="text-2xl font-bold font-mono">TECH.IO</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-24 bg-slate-900 text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-5 mix-blend-overlay"></div>
        <div className="container mx-auto px-4 md:px-6 relative z-10">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12 text-center divide-x divide-white/10">
            <div>
              <div className="text-4xl md:text-5xl font-bold text-brand-orange mb-2">99.9%</div>
              <div className="text-sm text-slate-400 font-medium uppercase tracking-wider">Uptime SLA</div>
            </div>
            <div>
              <div className="text-4xl md:text-5xl font-bold text-white mb-2">500+</div>
              <div className="text-sm text-slate-400 font-medium uppercase tracking-wider">Projects Delivered</div>
            </div>
            <div>
              <div className="text-4xl md:text-5xl font-bold text-white mb-2">24/7</div>
              <div className="text-sm text-slate-400 font-medium uppercase tracking-wider">Expert Support</div>
            </div>
            <div>
              <div className="text-4xl md:text-5xl font-bold text-brand-orange mb-2">10x</div>
              <div className="text-sm text-slate-400 font-medium uppercase tracking-wider">ROI Average</div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-32 relative overflow-hidden bg-white">
        <div className="container mx-auto px-4 md:px-6 relative z-10">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="max-w-5xl mx-auto bg-brand-blue rounded-[40px] p-10 md:p-20 text-center relative overflow-hidden shadow-2xl"
          >
            {/* Background Glows */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[800px] bg-brand-orange/20 rounded-full blur-[120px] pointer-events-none"></div>
            
            <div className="relative z-10">
              <h2 className="text-4xl md:text-6xl font-bold text-white tracking-tight mb-6">
                Ready to transform <br className="hidden md:block" /> your business?
              </h2>
              <p className="text-xl text-blue-100 mb-10 max-w-2xl mx-auto">
                Join hundreds of forward-thinking companies that use KodraTek to automate workflows, build custom software, and scale faster.
              </p>
              <div className="flex flex-col sm:flex-row justify-center gap-4">
                <Link
                  to="/contact"
                  className="inline-flex items-center justify-center gap-2 bg-brand-orange hover:bg-orange-600 text-white px-8 py-4 rounded-full text-lg font-bold transition-all hover:scale-105 shadow-xl shadow-brand-orange/20"
                >
                  Get Started Today
                  <ArrowRight className="w-5 h-5" />
                </Link>
                <Link
                  to="/contact"
                  className="inline-flex items-center justify-center gap-2 bg-white/10 hover:bg-white/20 text-white border border-white/20 px-8 py-4 rounded-full text-lg font-bold transition-all"
                >
                  Talk to Sales
                </Link>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
