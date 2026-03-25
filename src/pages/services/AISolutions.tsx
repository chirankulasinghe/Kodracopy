import { motion } from 'motion/react';
import { BrainCircuit, Bot, Network, Workflow, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import SEO from '@/components/SEO';

export default function AISolutions() {
  return (
    <div className="bg-white">
      <SEO 
        title="Enterprise AI Solutions & Machine Learning Services | KodraTek"
        description="Transform your business with KodraTek's enterprise AI solutions. We build custom machine learning models, NLP systems, and predictive analytics platforms."
        canonical="https://kodratek.com/services/ai-solutions"
      />
      
      {/* Hero Section */}
      <section className="pt-32 pb-20 bg-slate-50 border-b border-slate-200">
        <div className="container mx-auto px-4 md:px-6">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-4xl md:text-6xl font-bold text-slate-900 tracking-tight mb-6">
              Enterprise AI Solutions
            </h1>
            <p className="text-xl text-slate-600 leading-relaxed mb-8">
              Unlock the power of artificial intelligence to automate complex workflows, gain predictive insights, and create personalized customer experiences at scale.
            </p>
            <Link
              to="/contact"
              className="inline-flex items-center justify-center gap-2 bg-brand-blue hover:bg-blue-900 text-white px-8 py-4 rounded-full font-semibold transition-all shadow-lg"
            >
              Discuss Your AI Strategy
              <ArrowRight className="w-5 h-5" />
            </Link>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-20">
        <div className="container mx-auto px-4 md:px-6">
          <div className="max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl font-bold text-slate-900 mb-6">Custom Artificial Intelligence for Modern Business</h2>
            <p className="text-lg text-slate-600 mb-6">
              At KodraTek, we don't just implement off-the-shelf AI tools. We engineer custom machine learning models, natural language processing (NLP) systems, and computer vision applications tailored to your specific operational challenges.
            </p>
            <p className="text-lg text-slate-600">
              Our AI solutions are designed to integrate seamlessly with your existing infrastructure, ensuring high performance, data security, and measurable ROI from day one.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-12 max-w-5xl mx-auto">
            <div className="bg-slate-50 p-8 rounded-3xl border border-slate-200">
              <BrainCircuit className="w-12 h-12 text-brand-orange mb-6" />
              <h3 className="text-2xl font-bold text-slate-900 mb-4">Machine Learning Models</h3>
              <p className="text-slate-600 leading-relaxed">
                Deploy predictive algorithms that analyze historical data to forecast trends, optimize pricing, and detect anomalies in real-time. Our ML pipelines are built for scale and continuous learning.
              </p>
            </div>
            <div className="bg-slate-50 p-8 rounded-3xl border border-slate-200">
              <Bot className="w-12 h-12 text-brand-blue mb-6" />
              <h3 className="text-2xl font-bold text-slate-900 mb-4">Generative AI & NLP</h3>
              <p className="text-slate-600 leading-relaxed">
                Automate customer support, document analysis, and content generation using state-of-the-art Large Language Models (LLMs) fine-tuned on your proprietary enterprise data.
              </p>
            </div>
            <div className="bg-slate-50 p-8 rounded-3xl border border-slate-200">
              <Network className="w-12 h-12 text-brand-blue mb-6" />
              <h3 className="text-2xl font-bold text-slate-900 mb-4">Computer Vision</h3>
              <p className="text-slate-600 leading-relaxed">
                Implement visual AI systems for quality control, facial recognition, and automated inspection. We process visual data at the edge or in the cloud for maximum efficiency.
              </p>
            </div>
            <div className="bg-slate-50 p-8 rounded-3xl border border-slate-200">
              <Workflow className="w-12 h-12 text-brand-orange mb-6" />
              <h3 className="text-2xl font-bold text-slate-900 mb-4">Intelligent Automation</h3>
              <p className="text-slate-600 leading-relaxed">
                Combine AI with Robotic Process Automation (RPA) to handle complex, multi-step workflows that previously required human intervention, reducing errors and operational costs.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
