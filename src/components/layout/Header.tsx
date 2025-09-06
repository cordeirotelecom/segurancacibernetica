"use client";

import Link from "next/link";
import { useState } from "react";
import { Shield, Menu, X, ChevronDown } from "lucide-react";

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isServicesOpen, setIsServicesOpen] = useState(false);

  return (
    <header className="fixed top-0 w-full bg-slate-900/95 backdrop-blur-sm border-b border-green-500/20 z-50">
      <nav className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-2">
            <Shield className="h-8 w-8 text-green-400" />
            <span className="text-2xl font-bold cyber-text">CyberSec Pro</span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            <Link href="/" className="text-white hover:text-green-400 transition-colors">
              Início
            </Link>
            
            {/* Services Dropdown */}
            <div className="relative">
              <button
                className="flex items-center text-white hover:text-green-400 transition-colors"
                onMouseEnter={() => setIsServicesOpen(true)}
                onMouseLeave={() => setIsServicesOpen(false)}
              >
                Serviços
                <ChevronDown className="ml-1 h-4 w-4" />
              </button>
              
              {isServicesOpen && (
                <div
                  className="absolute top-full left-0 mt-2 w-64 bg-slate-800 border border-green-500/20 rounded-lg shadow-xl"
                  onMouseEnter={() => setIsServicesOpen(true)}
                  onMouseLeave={() => setIsServicesOpen(false)}
                >
                  <div className="p-4 space-y-2">
                    <Link href="/pentest" className="block text-white hover:text-green-400 transition-colors">
                      Análise de Pentest
                    </Link>
                    <Link href="/relatorios" className="block text-white hover:text-green-400 transition-colors">
                      Relatórios de Segurança
                    </Link>
                    <Link href="/consultoria" className="block text-white hover:text-green-400 transition-colors">
                      Consultoria Especializada
                    </Link>
                  </div>
                </div>
              )}
            </div>

            <Link href="/conteudo" className="text-white hover:text-green-400 transition-colors">
              Conteúdo
            </Link>
            <Link href="/isos" className="text-white hover:text-green-400 transition-colors">
              ISOs
            </Link>
            <Link href="/guias" className="text-white hover:text-green-400 transition-colors">
              Guias
            </Link>
            <Link href="/aprendizado" className="text-white hover:text-green-400 transition-colors">
              Aprendizado
            </Link>
            <Link href="/blog" className="text-white hover:text-green-400 transition-colors">
              Blog
            </Link>
          </div>

          {/* CTA Buttons */}
          <div className="hidden md:flex items-center space-x-4">
            <Link
              href="/login"
              className="text-white hover:text-green-400 transition-colors"
            >
              Login
            </Link>
            <Link
              href="/analise"
              className="bg-gradient-to-r from-green-600 to-cyan-600 text-white px-6 py-2 rounded-lg font-medium hover:from-green-500 hover:to-cyan-500 transition-all glow-pulse"
            >
              Solicitar Análise
            </Link>
          </div>

          {/* Mobile menu button */}
          <button
            className="md:hidden text-white"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden mt-4 pb-4 border-t border-green-500/20">
            <div className="flex flex-col space-y-4 mt-4">
              <Link href="/" className="text-white hover:text-green-400 transition-colors">
                Início
              </Link>
              <Link href="/pentest" className="text-white hover:text-green-400 transition-colors">
                Análise de Pentest
              </Link>
              <Link href="/conteudo" className="text-white hover:text-green-400 transition-colors">
                Conteúdo
              </Link>
              <Link href="/isos" className="text-white hover:text-green-400 transition-colors">
                ISOs
              </Link>
              <Link href="/guias" className="text-white hover:text-green-400 transition-colors">
                Guias
              </Link>
              <Link href="/aprendizado" className="text-white hover:text-green-400 transition-colors">
                Aprendizado
              </Link>
              <Link href="/blog" className="text-white hover:text-green-400 transition-colors">
                Blog
              </Link>
              <div className="flex flex-col space-y-2 pt-4 border-t border-green-500/20">
                <Link
                  href="/login"
                  className="text-white hover:text-green-400 transition-colors"
                >
                  Login
                </Link>
                <Link
                  href="/analise"
                  className="bg-gradient-to-r from-green-600 to-cyan-600 text-white px-6 py-2 rounded-lg font-medium hover:from-green-500 hover:to-cyan-500 transition-all text-center"
                >
                  Solicitar Análise
                </Link>
              </div>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
}
