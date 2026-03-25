import { motion } from 'motion/react';
import { Target, Lightbulb, Shield, Users2 } from 'lucide-react';
import SEO from '@/components/SEO';

const values = [
  {
    icon: Target,
    title: 'Precision & Excellence',
    description: 'We deliver high-quality solutions tailored precisely to your business objectives.'
  },
  {
    icon: Lightbulb,
    title: 'Innovation First',
    description: 'Constantly exploring new technologies to keep you ahead of the curve.'
  },
  {
    icon: Shield,
    title: 'Unwavering Integrity',
    description: 'Building trust through transparency, security, and ethical practices.'
  },
  {
    icon: Users2,
    title: 'Collaborative Partnership',
    description: 'Your success is our success. We work with you, not just for you.'
  }
];

export default function About() {
  return (
    <div className="pt-24 pb-20">
      <SEO 
        title="About KodraTek | Our Mission & Team"
        description="Learn about KodraTek's mission, core values, and the leadership team driving innovation in enterprise IT and AI solutions."
        canonical="https://kodratek.com/about"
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
            About <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-blue to-brand-orange">KodraTek</span>
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-xl text-slate-600 leading-relaxed"
          >
            We are a team of passionate technologists dedicated to solving complex business challenges through innovative software and AI solutions.
          </motion.p>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="space-y-6"
            >
              <h2 className="text-3xl md:text-4xl font-bold text-slate-900">Our Story</h2>
              <p className="text-lg text-slate-600 leading-relaxed">
                Founded with a vision to bridge the gap between complex technology and practical business needs, KodraTek has grown into a leading IT solutions provider.
              </p>
              <p className="text-lg text-slate-600 leading-relaxed">
                We recognized early on that businesses don't just need software; they need strategic tools that drive efficiency, growth, and innovation. From custom web development to advanced agentic AI systems, our portfolio reflects our commitment to pushing boundaries.
              </p>
              <div className="pt-6 border-t border-slate-100">
                <div className="flex items-center gap-4">
                  <div className="w-16 h-16 bg-brand-light rounded-full flex items-center justify-center text-brand-orange font-bold text-2xl">
                    10+
                  </div>
                  <div>
                    <h3 className="font-bold text-slate-900">Years Experience</h3>
                    <p className="text-sm text-slate-500">Delivering excellence</p>
                  </div>
                </div>
              </div>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="relative rounded-3xl overflow-hidden shadow-2xl"
            >
              {/* 
                HOW TO ADD YOUR OWN IMAGE:
                1. Add your image to public/images/about/
                2. Name it 'team-meeting.jpg'
              */}
              <img 
                src="/images/about/team-meeting.jpg" 
                onError={(e) => { e.currentTarget.src = "https://images.unsplash.com/photo-1552664730-d307ca884978?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80" }}
                alt="Team meeting" 
                className="w-full h-[500px] object-cover"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-brand-dark/80 to-transparent flex items-end p-8">
                <p className="text-white text-xl font-medium">Building the future of IT, together.</p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="py-20 bg-slate-50">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-6">Our Core Values</h2>
            <p className="text-lg text-slate-600">
              These principles guide everything we do, from the code we write to the relationships we build with our clients.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100 text-center hover:-translate-y-2 transition-transform"
              >
                <div className="w-16 h-16 mx-auto bg-brand-light rounded-2xl flex items-center justify-center text-brand-orange mb-6">
                  <value.icon className="w-8 h-8" />
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-4">{value.title}</h3>
                <p className="text-slate-600 leading-relaxed">{value.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Placeholder */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 md:px-6 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-16">Meet Our Leadership</h2>
          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {/* 
              HOW TO ADD YOUR OWN LEADERSHIP IMAGES:
              1. Add your images to public/images/team/
              2. Name them 'leader-1.jpg', 'leader-2.jpg', and 'leader-3.jpg'
            */}
            {[1, 2, 3].map((i) => (
              <div key={i} className="group">
                <div className="aspect-square bg-slate-100 rounded-3xl mb-6 overflow-hidden relative">
                  <img 
                    src={`/images/team/leader-${i}.jpg`} 
                    onError={(e) => { e.currentTarget.src = `https://i.pravatar.cc/400?img=${i + 10}` }}
                    alt={`Team member ${i}`} 
                    className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <h3 className="text-xl font-bold text-slate-900">John Doe {i}</h3>
                <p className="text-brand-orange font-medium">Executive Role</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
