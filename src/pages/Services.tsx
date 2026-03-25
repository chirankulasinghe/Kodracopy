import { motion } from 'motion/react';
import { Code2, Users, Leaf, Cpu, Zap, ArrowRight, CheckCircle, BarChart3, Layers, Globe, ShieldCheck } from 'lucide-react';
import { Link } from 'react-router-dom';
import SEO from '@/components/SEO';

const services = [
  {
    id: 'ai-solutions',
    icon: Cpu,
    title: 'AI Solutions',
    description: 'We design and develop intelligent systems that automate processes and enhance decision-making.',
    features: ['AI chatbots & virtual assistants', 'Predictive analytics & forecasting', 'Computer vision solutions', 'Natural language processing (NLP)', 'Custom AI model development'],
    benefits: 'Dramatically increase productivity, reduce human error, and unlock new operational capabilities.',
    color: 'text-purple-500',
    bg: 'bg-purple-50',
    image: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'data-engineering',
    icon: BarChart3,
    title: 'Data Engineering & Analytics',
    description: 'Transform your data into actionable insights with scalable data solutions.',
    features: ['Data pipeline development (ETL)', 'Data warehousing & management', 'Real-time data processing', 'Business intelligence dashboards', 'Data integration & optimization'],
    benefits: 'Make data-driven decisions, uncover hidden trends, and optimize your business strategies.',
    color: 'text-blue-500',
    bg: 'bg-blue-50',
    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'iot-solutions',
    icon: Zap,
    title: 'IoT Solutions',
    description: 'Connect and control your devices with smart, reliable IoT systems.',
    features: ['Smart device integration', 'Remote monitoring systems', 'Sensor-based automation', 'Industrial IoT solutions', 'Smart home & business systems'],
    benefits: 'Enhance operational efficiency, reduce costs, and create seamless connected experiences.',
    color: 'text-brand-orange',
    bg: 'bg-orange-50',
    image: 'https://images.unsplash.com/photo-1518770660439-4636190af475?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'ai-iot-integration',
    icon: Layers,
    title: 'AI + IoT Integration',
    description: 'We combine AI and IoT to build powerful, intelligent ecosystems.',
    features: ['Predictive maintenance systems', 'Smart surveillance & security', 'Intelligent energy management', 'Real-time analytics & automation', 'Smart agriculture solutions'],
    benefits: 'Maximize resource utilization, predict failures before they happen, and build truly autonomous systems.',
    color: 'text-green-500',
    bg: 'bg-green-50',
    image: 'https://images.unsplash.com/photo-1625246333195-78d9c38ad449?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'custom-software',
    icon: Code2,
    title: 'Custom Software Development',
    description: 'Robust applications that support and scale your business operations.',
    features: ['Web & mobile application development', 'Admin dashboards & control panels', 'API development & system integration', 'Cloud-based platforms'],
    benefits: 'Gain a competitive edge with software that perfectly aligns with your specific business processes.',
    color: 'text-brand-blue',
    bg: 'bg-blue-50',
    image: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'cloud-infrastructure',
    icon: Globe,
    title: 'Cloud & Infrastructure',
    description: 'Secure, scalable, and high-performance infrastructure for modern applications.',
    features: ['Cloud deployment (AWS, Azure, GCP)', 'IoT cloud integration', 'Data storage & security', 'Performance optimization & scaling'],
    benefits: 'Ensure high availability, robust security, and seamless scalability for your digital assets.',
    color: 'text-indigo-500',
    bg: 'bg-indigo-50',
    image: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'maintenance-support',
    icon: ShieldCheck,
    title: 'Maintenance & Support',
    description: 'We ensure your systems run smoothly with continuous support and updates.',
    features: ['System monitoring & maintenance', 'Bug fixes & improvements', 'Performance tuning', 'Ongoing technical support'],
    benefits: 'Minimize downtime, ensure system reliability, and focus on your core business with peace of mind.',
    color: 'text-slate-500',
    bg: 'bg-slate-50',
    image: 'https://images.unsplash.com/photo-1581092921461-eab62e97a780?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
  }
];

export default function Services() {
  return (
    <div className="pt-24 pb-20">
      <SEO 
        title="IT Services & Solutions | KodraTek"
        description="Explore KodraTek's comprehensive IT services including AI Solutions, IoT Integration, Custom Software Development, and Data Engineering."
        canonical="https://kodratek.com/services"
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
            Our <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-blue to-brand-orange">Services</span>
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-xl text-slate-600 leading-relaxed"
          >
            Comprehensive IT solutions designed to empower your business, streamline operations, and drive innovation.
          </motion.p>
        </div>
      </section>

      {/* Services List */}
      <section className="py-24 bg-slate-50">
        <div className="container mx-auto px-4 md:px-6">
          <div className="space-y-24">
            {services.map((service, index) => (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.6 }}
                className={`flex flex-col ${index % 2 === 1 ? 'lg:flex-row-reverse' : 'lg:flex-row'} gap-12 lg:gap-20 items-center`}
              >
                {/* Content */}
                <div className="flex-1 space-y-6">
                  <div className={`w-16 h-16 rounded-2xl flex items-center justify-center ${service.bg} ${service.color} mb-8`}>
                    <service.icon className="w-8 h-8" />
                  </div>
                  <h2 className="text-3xl md:text-4xl font-bold text-slate-900">{service.title}</h2>
                  <p className="text-lg text-slate-600 leading-relaxed">
                    {service.description}
                  </p>
                  
                  <div className="pt-6">
                    <h3 className="font-semibold text-slate-900 mb-4 uppercase tracking-wide text-sm">Key Features</h3>
                    <ul className="grid sm:grid-cols-2 gap-3">
                      {service.features.map((feature, i) => (
                        <li key={i} className="flex items-center gap-2 text-slate-700">
                          <CheckCircle className={`w-5 h-5 ${service.color}`} />
                          {feature}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="pt-6 border-t border-slate-200">
                    <h3 className="font-semibold text-slate-900 mb-2 uppercase tracking-wide text-sm">The Benefit</h3>
                    <p className="text-slate-600 italic">"{service.benefits}"</p>
                  </div>

                  <div className="pt-4">
                    <Link 
                      to="/contact" 
                      className="inline-flex items-center font-bold text-brand-blue hover:text-brand-orange transition-colors"
                    >
                      Discuss this service <ArrowRight className="w-5 h-5 ml-2" />
                    </Link>
                  </div>
                </div>

                {/* Visual Image */}
                <div className="flex-1 w-full">
                  <div className="aspect-[4/3] rounded-3xl bg-white border border-slate-100 shadow-xl overflow-hidden relative group">
                    <img 
                      src={service.image} 
                      alt={service.title} 
                      className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-900/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-end p-8">
                       <service.icon className="w-12 h-12 text-white opacity-90" />
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 md:px-6 text-center">
          <div className="max-w-3xl mx-auto bg-brand-dark rounded-3xl p-12 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-64 h-64 bg-brand-orange/20 rounded-full blur-3xl"></div>
            <div className="absolute bottom-0 left-0 w-64 h-64 bg-brand-blue/50 rounded-full blur-3xl"></div>
            
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-6 relative z-10">Not sure which solution fits?</h2>
            <p className="text-lg text-slate-300 mb-8 relative z-10">
              Our experts are ready to analyze your business needs and recommend the perfect technology stack.
            </p>
            <Link
              to="/contact"
              className="inline-flex items-center justify-center gap-2 bg-brand-orange hover:bg-orange-600 text-white px-8 py-4 rounded-full font-bold transition-all relative z-10"
            >
              Get a Free Consultation
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
