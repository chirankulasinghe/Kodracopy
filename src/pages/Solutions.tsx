import { motion } from 'motion/react';
import { CheckCircle2, ArrowRight, Box, Layers, ShieldCheck } from 'lucide-react';
import { Link } from 'react-router-dom';
import SEO from '@/components/SEO';

const products = [
  {
    id: 'kodra-recruit',
    name: 'KodraRecruit',
    tagline: 'Intelligent Applicant Tracking System',
    description: 'An AI-powered recruitment platform that automates candidate screening, interview scheduling, and talent pipeline management.',
    features: ['AI Resume Parsing', 'Automated Email Sequences', 'Interview Video Integration', 'Diversity & Inclusion Metrics'],
    icon: Layers,
    color: 'from-brand-orange to-orange-600',
    image: 'https://images.unsplash.com/photo-1552664730-d307ca884978?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'kodra-farm',
    name: 'KodraFarm',
    tagline: 'Smart Agriculture Management',
    description: 'A comprehensive IoT dashboard for modern farms. Monitor soil moisture, weather patterns, and automate irrigation systems from your smartphone.',
    features: ['Real-time Sensor Data', 'Predictive Weather Models', 'Automated Irrigation Control', 'Yield Analytics'],
    icon: Box,
    color: 'from-emerald-500 to-green-600',
    image: 'https://images.unsplash.com/photo-1586771107445-d3ca888129ff?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'kodra-agent',
    name: 'KodraAgent',
    tagline: 'Autonomous Business AI',
    description: 'A customizable AI agent framework that integrates with your existing tools to handle repetitive tasks, data entry, and customer inquiries.',
    features: ['Custom Workflow Builder', 'Multi-System Integration', 'Natural Language Interface', 'Enterprise Security'],
    icon: ShieldCheck,
    color: 'from-brand-blue to-blue-700',
    image: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
  }
];

export default function Solutions() {
  return (
    <div className="pt-24 pb-20">
      <SEO 
        title="Software Products & Solutions | KodraTek"
        description="Discover KodraTek's suite of ready-to-deploy software products including KodraRecruit, KodraFarm, and KodraAgent."
        canonical="https://kodratek.com/solutions"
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
            Solutions & <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-blue to-brand-orange">Products</span>
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-xl text-slate-600 leading-relaxed"
          >
            Discover our suite of ready-to-deploy software products designed to solve industry-specific challenges.
          </motion.p>
        </div>
      </section>

      {/* Products Grid */}
      <section className="py-24 bg-slate-50">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid lg:grid-cols-3 gap-8">
            {products.map((product, index) => (
              <motion.div
                key={product.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-white rounded-3xl overflow-hidden shadow-sm border border-slate-100 flex flex-col hover:shadow-xl transition-shadow"
              >
                {/* Product Header */}
                <div className="relative h-64 overflow-hidden group-hover:shadow-inner">
                  <img 
                    src={product.image} 
                    alt={product.name} 
                    className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                    referrerPolicy="no-referrer"
                  />
                  <div className={`absolute inset-0 bg-gradient-to-br ${product.color} mix-blend-multiply opacity-80 transition-opacity group-hover:opacity-70`}></div>
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-900/90 via-slate-900/40 to-transparent p-8 flex flex-col justify-end">
                    <product.icon className="w-10 h-10 mb-4 text-white opacity-90" />
                    <h2 className="text-3xl font-bold mb-1 text-white">{product.name}</h2>
                    <p className="text-white/80 font-medium">{product.tagline}</p>
                  </div>
                </div>

                {/* Product Body */}
                <div className="p-8 flex-1 flex flex-col">
                  <p className="text-slate-600 leading-relaxed mb-8">
                    {product.description}
                  </p>

                  <div className="mb-8 flex-1">
                    <h3 className="font-semibold text-slate-900 mb-4 uppercase tracking-wide text-sm">Core Capabilities</h3>
                    <ul className="space-y-3">
                      {product.features.map((feature, i) => (
                        <li key={i} className="flex items-start gap-3">
                          <CheckCircle2 className="w-5 h-5 text-brand-orange shrink-0 mt-0.5" />
                          <span className="text-slate-700">{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <Link
                    to="/contact"
                    className="inline-flex items-center justify-center w-full gap-2 bg-slate-100 hover:bg-slate-200 text-slate-900 px-6 py-3 rounded-xl font-semibold transition-colors"
                  >
                    Request Demo
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Case Studies */}
      <section className="py-24 bg-white relative overflow-hidden">
        {/* Subtle background pattern */}
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-[0.03] pointer-events-none"></div>
        
        <div className="container mx-auto px-4 md:px-6 relative z-10">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-6">Success Stories</h2>
            <p className="text-lg text-slate-600">
              See how our solutions have transformed businesses across various industries.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                title: 'Increasing Crop Yield by 30% with IoT',
                category: 'Agriculture',
                image: 'https://images.unsplash.com/photo-1592982537447-6f2a6a0c6c1b?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
              },
              {
                title: 'Automating 80% of Initial Candidate Screening',
                category: 'Recruitment',
                image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
              },
              {
                title: 'Reducing Operational Costs by 45% with AI Agents',
                category: 'Enterprise AI',
                image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
              }
            ].map((study, i) => (
              <motion.div 
                key={i} 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="group cursor-pointer flex flex-col"
              >
                <div className="aspect-[4/3] bg-slate-100 rounded-2xl overflow-hidden mb-6 relative shadow-sm group-hover:shadow-md transition-shadow">
                  <img 
                    src={study.image} 
                    alt={study.title} 
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 via-slate-900/20 to-transparent flex items-end p-6 opacity-80 group-hover:opacity-100 transition-opacity">
                    <span className="bg-brand-orange text-white text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-full shadow-sm">
                      {study.category}
                    </span>
                  </div>
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-3 group-hover:text-brand-blue transition-colors line-clamp-2">
                  {study.title}
                </h3>
                <p className="text-slate-600 mb-4 flex-1">
                  Discover how we implemented our smart solutions to solve complex operational bottlenecks and drive measurable ROI.
                </p>
                <span className="text-brand-orange font-semibold inline-flex items-center group-hover:translate-x-1 transition-transform">
                  Read Case Study <ArrowRight className="w-4 h-4 ml-2" />
                </span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
