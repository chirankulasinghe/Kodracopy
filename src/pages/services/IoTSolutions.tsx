import { motion } from 'motion/react';
import { Cpu, Wifi, Shield, Database, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import SEO from '@/components/SEO';

export default function IoTSolutions() {
  return (
    <div className="bg-white">
      <SEO 
        title="Industrial IoT Solutions & Smart Devices | KodraTek"
        description="Connect and monitor your physical assets with KodraTek's Industrial IoT (IIoT) solutions. We provide secure device management, edge computing, and real-time analytics."
        canonical="https://kodratek.com/services/iot-solutions"
      />
      
      {/* Hero Section */}
      <section className="pt-32 pb-20 bg-slate-50 border-b border-slate-200">
        <div className="container mx-auto px-4 md:px-6">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-4xl md:text-6xl font-bold text-slate-900 tracking-tight mb-6">
              Industrial IoT Solutions
            </h1>
            <p className="text-xl text-slate-600 leading-relaxed mb-8">
              Bridge the gap between physical assets and digital intelligence. Our enterprise IoT platforms deliver real-time visibility, predictive maintenance, and automated control.
            </p>
            <Link
              to="/contact"
              className="inline-flex items-center justify-center gap-2 bg-brand-blue hover:bg-blue-900 text-white px-8 py-4 rounded-full font-semibold transition-all shadow-lg"
            >
              Connect Your Devices
              <ArrowRight className="w-5 h-5" />
            </Link>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-20">
        <div className="container mx-auto px-4 md:px-6">
          <div className="max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl font-bold text-slate-900 mb-6">Secure, Scalable Internet of Things Architecture</h2>
            <p className="text-lg text-slate-600 mb-6">
              From manufacturing floors to smart cities, KodraTek engineers robust IoT ecosystems. We handle the entire stack: sensor integration, edge computing, secure data transmission, and cloud-based analytics dashboards.
            </p>
            <p className="text-lg text-slate-600">
              Our solutions are built with military-grade security protocols to ensure your operational technology (OT) remains protected from cyber threats while delivering actionable business intelligence.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-12 max-w-5xl mx-auto">
            <div className="bg-slate-50 p-8 rounded-3xl border border-slate-200">
              <Wifi className="w-12 h-12 text-brand-orange mb-6" />
              <h3 className="text-2xl font-bold text-slate-900 mb-4">Device Connectivity & Management</h3>
              <p className="text-slate-600 leading-relaxed">
                Seamlessly connect thousands of sensors and devices using MQTT, CoAP, and custom protocols. Manage firmware updates, monitor device health, and provision new hardware at scale.
              </p>
            </div>
            <div className="bg-slate-50 p-8 rounded-3xl border border-slate-200">
              <Cpu className="w-12 h-12 text-brand-blue mb-6" />
              <h3 className="text-2xl font-bold text-slate-900 mb-4">Edge Computing</h3>
              <p className="text-slate-600 leading-relaxed">
                Process critical data locally on edge gateways to reduce latency, save bandwidth, and ensure continuous operation even when cloud connectivity is temporarily lost.
              </p>
            </div>
            <div className="bg-slate-50 p-8 rounded-3xl border border-slate-200">
              <Database className="w-12 h-12 text-brand-blue mb-6" />
              <h3 className="text-2xl font-bold text-slate-900 mb-4">Real-Time Telemetry & Analytics</h3>
              <p className="text-slate-600 leading-relaxed">
                Ingest massive streams of time-series data into high-performance databases. Visualize metrics through custom dashboards and trigger automated alerts based on complex rules.
              </p>
            </div>
            <div className="bg-slate-50 p-8 rounded-3xl border border-slate-200">
              <Shield className="w-12 h-12 text-brand-orange mb-6" />
              <h3 className="text-2xl font-bold text-slate-900 mb-4">IoT Security & Compliance</h3>
              <p className="text-slate-600 leading-relaxed">
                Implement end-to-end encryption, mutual TLS authentication, and secure boot mechanisms to protect your IoT infrastructure against unauthorized access and tampering.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
