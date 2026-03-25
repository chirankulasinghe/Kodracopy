import { motion } from 'motion/react';
import { Briefcase, MapPin, Clock, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import SEO from '@/components/SEO';

const jobs = [
  {
    title: 'Senior Machine Learning Engineer',
    department: 'Engineering',
    location: 'Remote / San Francisco',
    type: 'Full-time',
  },
  {
    title: 'Full Stack React Developer',
    department: 'Engineering',
    location: 'Remote',
    type: 'Full-time',
  },
  {
    title: 'IoT Solutions Architect',
    department: 'Architecture',
    location: 'New York / Hybrid',
    type: 'Full-time',
  },
  {
    title: 'Technical Product Manager',
    department: 'Product',
    location: 'Remote',
    type: 'Full-time',
  }
];

export default function Careers() {
  return (
    <div className="bg-white">
      <SEO 
        title="Careers at KodraTek | Join Our Tech Team"
        description="Explore career opportunities at KodraTek. We are hiring software engineers, AI specialists, and product managers to build the future of enterprise tech."
        canonical="https://kodratek.com/careers"
      />
      
      {/* Hero Section */}
      <section className="pt-32 pb-20 bg-slate-50 border-b border-slate-200">
        <div className="container mx-auto px-4 md:px-6">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-4xl md:text-6xl font-bold text-slate-900 tracking-tight mb-6">
              Build the Future with Us
            </h1>
            <p className="text-xl text-slate-600 leading-relaxed mb-8">
              Join a team of passionate engineers, designers, and strategists dedicated to solving the world's most complex technological challenges.
            </p>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-20">
        <div className="container mx-auto px-4 md:px-6">
          <div className="max-w-3xl mx-auto mb-16 text-center">
            <h2 className="text-3xl font-bold text-slate-900 mb-6">Open Positions</h2>
            <p className="text-lg text-slate-600">
              We're always looking for talented individuals to join our growing team. Explore our current openings below.
            </p>
          </div>

          <div className="max-w-4xl mx-auto space-y-6">
            {jobs.map((job, index) => (
              <div key={index} className="bg-white border border-slate-200 rounded-2xl p-6 md:p-8 hover:border-brand-blue/50 hover:shadow-lg transition-all flex flex-col md:flex-row md:items-center justify-between gap-6">
                <div>
                  <h3 className="text-2xl font-bold text-slate-900 mb-3">{job.title}</h3>
                  <div className="flex flex-wrap items-center gap-4 text-sm text-slate-600">
                    <span className="flex items-center gap-1.5 bg-slate-100 px-3 py-1 rounded-full">
                      <Briefcase className="w-4 h-4" />
                      {job.department}
                    </span>
                    <span className="flex items-center gap-1.5 bg-slate-100 px-3 py-1 rounded-full">
                      <MapPin className="w-4 h-4" />
                      {job.location}
                    </span>
                    <span className="flex items-center gap-1.5 bg-slate-100 px-3 py-1 rounded-full">
                      <Clock className="w-4 h-4" />
                      {job.type}
                    </span>
                  </div>
                </div>
                <Link
                  to="/contact"
                  className="inline-flex items-center justify-center gap-2 bg-slate-900 hover:bg-brand-blue text-white px-6 py-3 rounded-full font-medium transition-colors shrink-0"
                >
                  Apply Now
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
