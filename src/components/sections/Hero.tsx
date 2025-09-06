'use client';

import { Shield, ArrowRight } from 'lucide-react';
import { useEffect, useState } from 'react';

export function Hero() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const stats = [
    { value: '500+', label: 'Empresas Protegidas' },
    { value: '15+', label: 'Anos de Experiência' },
    { value: '99.9%', label: 'Uptime Garantido' }
  ];

  return (
    <section className="relative min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 overflow-hidden">
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0" style={{
          backgroundImage: 'radial-gradient(circle at 1px 1px, rgba(255,255,255,0.15) 1px, transparent 0)',
          backgroundSize: '40px 40px'
        }}></div>
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center max-w-5xl mx-auto">
          <div className={`inline-flex items-center px-6 py-3 bg-slate-800/80 border border-slate-600 rounded-lg text-slate-300 text-sm font-medium mb-8 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
            <Shield className="h-4 w-4 mr-2 text-blue-400" />
            Consultoria Especializada em Cibersegurança Corporativa
          </div>

          <h1 className={`text-4xl md:text-6xl lg:text-7xl font-bold mb-6 transition-all duration-1000 delay-200 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
            <span className="text-white">Proteção</span>{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-400">
              Corporativa
            </span>
            <br />
            <span className="text-slate-300 text-3xl md:text-4xl lg:text-5xl">
              de Nível Empresarial
            </span>
          </h1>

          <p className={`text-xl md:text-2xl text-slate-400 mb-12 max-w-3xl mx-auto leading-relaxed transition-all duration-1000 delay-400 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
            Especialistas certificados em pentesting, auditorias de segurança e conformidade LGPD. 
            Proteja sua empresa com soluções profissionais de cibersegurança.
          </p>

          <div className={`flex flex-col sm:flex-row gap-6 justify-center mb-16 transition-all duration-1000 delay-600 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
            <button
              onClick={() => scrollToSection('contact-form')}
              className="px-8 py-4 bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-700 hover:to-cyan-700 text-white font-bold rounded-lg transition-all duration-300 flex items-center justify-center space-x-2 shadow-xl hover:shadow-2xl transform hover:scale-105"
            >
              <span>Solicitar Consulta Gratuita</span>
              <ArrowRight className="h-5 w-5" />
            </button>
            
            <button
              onClick={() => scrollToSection('services')}
              className="px-8 py-4 bg-transparent border-2 border-slate-600 text-slate-300 hover:border-blue-500 hover:text-white font-bold rounded-lg transition-all duration-300 flex items-center justify-center space-x-2"
            >
              <span>Ver Serviços</span>
              <Shield className="h-5 w-5" />
            </button>
          </div>

          <div className={`grid grid-cols-1 md:grid-cols-3 gap-8 max-w-2xl mx-auto transition-all duration-1000 delay-800 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="text-3xl lg:text-4xl font-bold text-blue-400 mb-2">{stat.value}</div>
                <div className="text-slate-400">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-blue-400 rounded-full flex justify-center">
          <div className="w-1 h-3 bg-blue-400 rounded-full mt-2 animate-pulse"></div>
        </div>
      </div>
    </section>
  );
}
