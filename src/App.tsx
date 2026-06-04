import React, { useState, useTransition, ChangeEvent, FormEvent } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  Instagram,
  FileText,
  TrendingUp,
  Globe,
  Cpu,
  GitMerge,
  MapPin,
  ShoppingBag,
  Briefcase,
  Sparkles,
  Rocket,
  ArrowRight,
  Check,
  X,
  ChevronRight,
  Phone,
  Users,
  MessageSquare,
  Activity,
  Send,
  Sliders,
  Target,
  ExternalLink,
  Menu
} from "lucide-react";

import { SERVICES, WORK_STEPS, TARGET_AUDIENCES } from "./data";
import { ServiceItem, TargetAudience } from "./types";

export default function App() {
  // Navigation states
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // High-fidelity active elements state
  const [selectedService, setSelectedService] = useState<ServiceItem | null>(SERVICES[0]);
  const [activeAudience, setActiveAudience] = useState<TargetAudience>(TARGET_AUDIENCES[0]);
  const [problemSectionFocus, setProblemSectionFocus] = useState<"common" | "strategic">("strategic");

  // Lead / Audit states
  const [auditModalOpen, setAuditModalOpen] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    businessName: "",
    businessType: "Negocio Físico/Local",
    instagramOrWeb: "",
    mainObstacle: "No sé cómo conseguir clientes constantes",
    message: ""
  });
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [, startTransition] = useTransition();

  // Helper to map icon names to Lucide elements
  const renderIcon = (name: string, className: string = "w-6 h-6") => {
    switch (name) {
      case "Instagram":
        return <Instagram className={className} />;
      case "FileText":
        return <FileText className={className} />;
      case "TrendingUp":
        return <TrendingUp className={className} />;
      case "Globe":
        return <Globe className={className} />;
      case "Cpu":
        return <Cpu className={className} />;
      case "GitMerge":
        return <GitMerge className={className} />;
      case "MapPin":
        return <MapPin className={className} />;
      case "ShoppingBag":
        return <ShoppingBag className={className} />;
      case "Briefcase":
        return <Briefcase className={className} />;
      case "Sparkles":
        return <Sparkles className={className} />;
      case "Rocket":
        return <Rocket className={className} />;
      default:
        return <Activity className={className} />;
    }
  };

  // Form field update
  const handleInputChange = (e: ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  // Pre-compiled WhatsApp API link generator
  const getWhatsAppLink = (customForm?: typeof formData) => {
    const data = customForm || formData;
    const phone = "34669623378"; // WhatsApp number configured by user request
    const textIntro = `Hola! Vengo de la landing de marketing digital y quiero solicitar mi Auditoría Gratis 🚀\n\n`;
    const details = `👤 *Nombre:* ${data.name || "Interesado"}\n🏢 *Negocio:* ${data.businessName || "No especificado"}\n📱 *Instagram/Web:* ${data.instagramOrWeb || "No especificado"}\n💼 *Tipo de negocio:* ${data.businessType}\n⚠️ *Obstáculo principal:* ${data.mainObstacle}\n💬 *Comentario adicional:* ${data.message || "Sin comentarios adicionales"}`;
    return `https://wa.me/${phone}?text=${encodeURIComponent(textIntro + details)}`;
  };

  // Direct submit action inside screen that acts elegantly
  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.instagramOrWeb) {
      alert("Por favor completa los campos principales (Nombre e Instagram/Web) para continuar.");
      return;
    }
    setFormSubmitted(true);
    // Open WhatsApp in a new window using proper JSX referral protections.
    setTimeout(() => {
      const link = getWhatsAppLink();
      window.open(link, "_blank", "noopener,noreferrer");
    }, 1200);
  };

  // Smooth scroll links
  const scrollToSection = (id: string) => {
    setMobileMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <div className="bg-white min-h-screen text-slate-900 selection:bg-blue-600 selection:text-white font-sans antialiased overflow-x-hidden">
      
      {/* HEADER SECTION */}
      <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-slate-100 transition-all duration-300">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          
          {/* Logo */}
          <div 
            onClick={() => scrollToSection("hero")} 
            className="flex items-center space-x-3 cursor-pointer group"
            id="header-logo"
          >
            <div className="bg-electric-blue text-white w-10 py-2 rounded-lg flex items-center justify-center font-display font-black tracking-tighter text-xl shadow-md shadow-blue-500/10 group-hover:bg-black transition-colors duration-300">
              M
            </div>
            <div className="flex flex-col">
              <span className="font-display font-bold text-lg tracking-tight leading-none">Crecimiento Digital</span>
              <span className="text-[10px] text-slate-400 font-mono tracking-widest mt-0.5">ESTRATEGIA & ADS</span>
            </div>
          </div>

          {/* Nav links Desktop */}
          <nav className="hidden md:flex items-center space-x-8 text-sm font-medium text-slate-600" id="desktop-nav">
            <button onClick={() => scrollToSection("problema")} className="hover:text-electric-blue transition-colors duration-200">El Problema</button>
            <button onClick={() => scrollToSection("servicios")} className="hover:text-electric-blue transition-colors duration-200">Servicios</button>
            <button onClick={() => scrollToSection("proceso")} className="hover:text-electric-blue transition-colors duration-200 font-medium">Proceso</button>
            <button onClick={() => scrollToSection("para-quien")} className="hover:text-electric-blue transition-colors duration-200">Para Quién Es</button>
          </nav>

          {/* Action CTA Desktop */}
          <div className="hidden md:flex items-center space-x-4">
            <button
              id="cta-nav-button"
              onClick={() => {
                setAuditModalOpen(true);
              }}
              className="px-5 py-2.5 rounded-lg text-xs font-semibold uppercase tracking-wider bg-black text-white hover:bg-electric-blue transition-all duration-300 shadow-sm hover:shadow-lg hover:shadow-blue-500/10 hover:-translate-y-0.5 cursor-pointer"
            >
              Auditoría Gratis
            </button>
          </div>

          {/* Hamburger Mobile Toggle */}
          <button 
            id="mobile-menu-toggle"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 text-slate-700 hover:text-electric-blue focus:outline-none transition-colors"
          >
            <Menu className="w-6 h-6" />
          </button>
        </div>
      </header>

      {/* MOBILE NAV OVERLAY */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.2 }}
            className="fixed top-20 inset-x-0 bg-white border-b border-slate-100 shadow-xl z-40 p-6 md:hidden flex flex-col space-y-4"
            id="mobile-menu"
          >
            <button onClick={() => scrollToSection("problema")} className="text-left py-2 text-slate-800 font-medium border-b border-slate-50">El Problema</button>
            <button onClick={() => scrollToSection("servicios")} className="text-left py-2 text-slate-800 font-medium border-b border-slate-50">Servicios</button>
            <button onClick={() => scrollToSection("proceso")} className="text-left py-2 text-slate-800 font-medium border-b border-slate-50">Proceso</button>
            <button onClick={() => scrollToSection("para-quien")} className="text-left py-2 text-slate-800 font-medium border-b border-slate-50">Para Quién Es</button>
            <button 
              onClick={() => {
                setMobileMenuOpen(false);
                setAuditModalOpen(true);
              }}
              className="w-full py-3 bg-electric-blue text-white font-semibold rounded-lg text-center mt-2 shadow-md shadow-blue-500/10 hover:bg-blue-700 transition"
            >
              Quiero una auditoría gratis
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* HERO SECTION */}
      <section id="hero" className="relative overflow-hidden pt-12 pb-24 md:pt-20 md:pb-36 bg-gradient-to-b from-white via-slate-50 to-white">
        {/* Subtle grid pattern background to emphasize precision */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#00000005_1px,transparent_1px),linear-gradient(to_bottom,#00000005_1px,transparent_1px)] bg-[size:4rem_4rem]" />
        
        <div className="relative max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            
            {/* Hero text */}
            <div className="lg:col-span-7 flex flex-col space-y-8 text-center lg:text-left z-10">
              <div className="inline-flex self-center lg:self-start items-center space-x-2 bg-blue-50/75 border border-blue-100 px-4 py-1.5 rounded-full text-xs font-semibold text-electric-blue tracking-wide">
                <span>ESTRATEGIAS QUE CONVIERTEN</span>
                <span className="w-1.5 h-1.5 rounded-full bg-electric-blue animate-ping" />
              </div>
              
              <h1 className="font-display font-extrabold text-4xl sm:text-5xl lg:text-6xl text-slate-950 leading-[1.1] tracking-tight">
                Creamos tu presencia digital para que <span className="text-electric-blue relative inline-block">consigas más clientes</span>
              </h1>
              
              <p className="text-lg sm:text-xl text-slate-600 leading-relaxed max-w-2xl mx-auto lg:mx-0 font-light">
                Instagram, Meta Ads, contenido orgánico, publicidad paga y páginas web para negocios físicos y online.
              </p>

              <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 pt-2">
                <button
                  id="hero-cta-button"
                  onClick={() => setAuditModalOpen(true)}
                  className="w-full sm:w-auto px-8 py-4 bg-electric-blue hover:bg-black text-white font-bold rounded-xl text-md shadow-lg shadow-blue-500/20 hover:shadow-xl hover:-translate-y-0.5 transition-all duration-300 flex items-center justify-center space-x-2 cursor-pointer"
                >
                  <span>Quiero una auditoría gratis</span>
                  <ArrowRight className="w-5 h-5" />
                </button>
                <button
                  onClick={() => scrollToSection("servicios")}
                  className="w-full sm:w-auto px-8 py-4 bg-white border border-slate-200 hover:border-slate-800 text-slate-800 font-semibold rounded-xl text-md transition-all duration-300 flex items-center justify-center space-x-2 hover:bg-slate-50 cursor-pointer"
                >
                  Ver servicios
                </button>
              </div>

              {/* Confidence badges */}
              <div className="grid grid-cols-3 gap-4 pt-6 border-t border-slate-100 max-w-lg mx-auto lg:mx-0">
                <div className="flex flex-col items-center lg:items-start">
                  <span className="font-display font-extrabold text-2xl text-slate-900">Enfoque</span>
                  <span className="text-[11px] text-slate-500 uppercase tracking-wider font-medium text-center lg:text-left">Personalizado</span>
                </div>
                <div className="flex flex-col items-center lg:items-start">
                  <span className="font-display font-extrabold text-2xl text-slate-900">100%</span>
                  <span className="text-[11px] text-slate-500 uppercase tracking-wider font-medium text-center lg:text-left">Estrategia Real</span>
                </div>
                <div className="flex flex-col items-center lg:items-start">
                  <span className="font-display font-extrabold text-2xl text-slate-900">24/7</span>
                  <span className="text-[11px] text-slate-500 uppercase tracking-wider font-medium text-center lg:text-left">Automatizado</span>
                </div>
              </div>
            </div>

            {/* Top Right visual interactive dashboard to provide massive premium value split */}
            <div className="lg:col-span-5 relative">
              <div className="relative mx-auto max-w-[420px] lg:max-w-none">
                
                {/* Decorative blob backgrounds */}
                <div className="absolute -top-12 -left-12 w-64 h-64 bg-blue-100 rounded-full mix-blend-multiply filter blur-2xl opacity-70 animate-blob" />
                <div className="absolute -bottom-12 -right-12 w-64 h-64 bg-slate-100 rounded-full mix-blend-multiply filter blur-2xl opacity-70 animate-blob animation-delay-2000" />

                {/* Main Interactive Scorecard Mockup */}
                <div className="relative bg-black rounded-3xl p-6 sm:p-8 text-white shadow-2xl shadow-slate-900/40 border border-slate-800/80">
                  <div className="flex items-center justify-between mb-8 pb-4 border-b border-slate-800">
                    <div className="flex items-center space-x-2.5">
                      <div className="w-3.5 h-3.5 rounded-full bg-red-500" />
                      <div className="w-3.5 h-3.5 rounded-full bg-yellow-500" />
                      <div className="w-3.5 h-3.5 rounded-full bg-green-500" />
                    </div>
                    <span className="text-[10px] font-mono tracking-widest text-slate-400">ESTRATEGIA_LIVE.APP</span>
                  </div>

                  <p className="text-xs font-mono text-electric-blue uppercase font-bold tracking-widest mb-1.5">Embudo de Venta Activo</p>
                  <h3 className="text-xl font-display font-bold mb-4 tracking-tight">Atraer → Convertir → Vender</h3>

                  {/* Funnel simulation card items */}
                  <div className="space-y-3.5">
                    
                    {/* Level 1 Metas Ads */}
                    <div className="bg-slate-900/90 rounded-2xl p-3.5 border border-slate-800/50 hover:bg-slate-800/50 hover:scale-[1.02] active:scale-95 transition cursor-pointer">
                      <div className="flex items-center justify-between mb-1.5">
                        <div className="flex items-center space-x-2">
                          <span className="text-xs bg-electric-blue/10 text-electric-blue p-1 rounded font-mono font-bold">ADS</span>
                          <span className="text-xs font-bold text-slate-200">Meta Ads Plan</span>
                        </div>
                        <span className="text-[11px] font-mono text-green-400 font-bold">+189% Clientes</span>
                      </div>
                      <div className="w-full bg-slate-800 h-1.5 rounded-full overflow-hidden">
                        <div className="bg-electric-blue h-full rounded-full w-[85%]" />
                      </div>
                    </div>

                    {/* Level 2 Instagram */}
                    <div className="bg-slate-900/90 rounded-2xl p-3.5 border border-slate-800/50 hover:bg-slate-800/50 hover:scale-[1.02] active:scale-95 transition cursor-pointer">
                      <div className="flex items-center justify-between mb-1.5">
                        <div className="flex items-center space-x-2">
                          <span className="text-xs bg-pink-500/10 text-pink-500 p-1 rounded font-mono font-bold">ORG</span>
                          <span className="text-xs font-bold text-slate-200">Optimización de Instagram</span>
                        </div>
                        <span className="text-[11px] font-mono text-green-400 font-bold">Listo</span>
                      </div>
                      <div className="w-full bg-slate-800 h-1.5 rounded-full overflow-hidden">
                        <div className="bg-pink-500 h-full rounded-full w-[100%]" />
                      </div>
                    </div>

                    {/* Level 3 Sales Page */}
                    <div className="bg-slate-900/90 rounded-2xl p-3.5 border border-slate-800/50 hover:bg-slate-800/50 hover:scale-[1.02] active:scale-95 transition cursor-pointer">
                      <div className="flex items-center justify-between mb-1.5">
                        <div className="flex items-center space-x-2">
                          <span className="text-xs bg-amber-500/10 text-amber-500 p-1 rounded font-mono font-bold">WEB</span>
                          <span className="text-xs font-bold text-slate-200">Landing Page de Ventas</span>
                        </div>
                        <span className="text-[11px] font-mono text-amber-400 font-bold">Alta Conversión</span>
                      </div>
                      <div className="w-full bg-slate-800 h-1.5 rounded-full overflow-hidden">
                        <div className="bg-amber-500 h-full rounded-full w-[70%]" />
                      </div>
                    </div>

                  </div>

                  {/* Simulated Audit trigger button */}
                  <div className="mt-6 pt-5 border-t border-slate-800 flex items-center justify-between">
                    <div>
                      <p className="text-[10px] text-slate-400 uppercase tracking-widest font-mono">Próxima Consulta</p>
                      <p className="text-sm font-bold text-white">Análisis Inicial Gratis</p>
                    </div>
                    <button 
                      onClick={() => setAuditModalOpen(true)}
                      className="px-4 py-2 bg-electric-blue hover:bg-white hover:text-black text-white text-xs font-bold rounded-lg transition-all duration-300 flex items-center space-x-1"
                    >
                      <span>Diagnosticar</span>
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                {/* Floating graphic tags for aesthetic complexity */}
                <div className="absolute -top-6 -right-6 bg-white border border-slate-100 rounded-2xl p-4 shadow-xl hidden sm:flex items-center space-x-3 hover:translate-y-[-4px] transition-transform duration-300">
                  <div className="p-2 bg-green-50 text-green-600 rounded-xl">
                    <TrendingUp className="w-5 h-5 animate-pulse" />
                  </div>
                  <div>
                    <p className="text-[10px] text-slate-400 uppercase tracking-widest font-medium">ROI Estimado</p>
                    <p className="text-sm font-bold text-slate-900">Multiplica tus Ventas</p>
                  </div>
                </div>

                <div className="absolute -bottom-6 -left-6 bg-white border border-slate-100 rounded-2xl p-4 shadow-xl hidden sm:flex items-center space-x-3 hover:translate-y-[4px] transition-transform duration-300">
                  <div className="p-2 bg-blue-50 text-electric-blue rounded-xl">
                    <MessageSquare className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-[10px] text-slate-400 uppercase tracking-widest font-medium">Automatizaciones</p>
                    <p className="text-sm font-bold text-slate-900">Respuestas 24/7</p>
                  </div>
                </div>

              </div>
            </div>

          </div>
        </div>
      </section>

      {/* PROBLEMA SECTION */}
      <section id="problema" className="py-24 bg-black text-white relative overflow-hidden">
        {/* Subtle dynamic grid backgrounds */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff03_1px,transparent_1px),linear-gradient(to_bottom,#ffffff03_1px,transparent_1px)] bg-[size:3rem_3rem]" />
        
        <div className="relative max-w-7xl mx-auto px-6">
          <div className="max-w-3xl mx-auto text-center mb-16">
            <span className="text-xs text-electric-blue font-mono font-bold uppercase tracking-widest block mb-4">El Error de la Mayoría de Negocios</span>
            <h2 className="font-display font-extrabold text-3xl sm:text-4xl md:text-5xl tracking-tight leading-[1.15] mb-6">
              Publicar no es suficiente si no tienes estrategia
            </h2>
            <p className="text-lg text-slate-400 leading-relaxed font-light">
              Muchos negocios suben contenido a Instagram, pero no consiguen clientes porque no tienen una estructura clara para atraer, convertir y vender.
            </p>
          </div>

          {/* Interactive Toggle Showcase: Improvisar vs Estructura */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto mt-12">
            
            {/* Column A: Improvisado */}
            <div 
              onClick={() => setProblemSectionFocus("common")}
              className={`border rounded-3xl p-8 transition-all duration-300 cursor-pointer relative ${
                problemSectionFocus === "common" 
                  ? "border-red-500/50 bg-red-950/10 shadow-lg shadow-red-950/10" 
                  : "border-slate-800 bg-slate-950/40 opacity-70 hover:opacity-90"
              }`}
            >
              <div className="absolute top-6 right-6 px-3 py-1 rounded-full text-[10px] uppercase font-mono tracking-wider bg-red-500/10 text-red-400 font-bold">
                Pérdida de Tiempo
              </div>
              <h4 className="font-display font-bold text-lg mb-4 text-red-400 flex items-center space-x-2">
                <span>✕</span> <span>Enfoque Sin Estrategia</span>
              </h4>
              <p className="text-slate-400 text-sm mb-6 font-light">Subir publicaciones esperando "milagros", sin medir retorno y con perfil desordenado.</p>
              
              <ul className="space-y-3 text-xs text-slate-300 font-light">
                <li className="flex items-start space-x-2.5">
                  <span className="text-red-500 font-bold">✕</span>
                  <span>Seguidores que nunca se convierten en consultas de compra.</span>
                </li>
                <li className="flex items-start space-x-2.5">
                  <span className="text-red-500 font-bold">✕</span>
                  <span>Publicidad 'Promover Botón Azul' que gasta presupuesto sin dar ROI.</span>
                </li>
                <li className="flex items-start space-x-2.5">
                  <span className="text-red-500 font-bold">✕</span>
                  <span>Conversaciones frías que desaparecen al pasar los precios.</span>
                </li>
                <li className="flex items-start space-x-2.5">
                  <span className="text-red-500 font-bold">✕</span>
                  <span>Improvisar el contenido cada día a último momento.</span>
                </li>
              </ul>
            </div>

            {/* Column B: Estructura */}
            <div 
              onClick={() => setProblemSectionFocus("strategic")}
              className={`border rounded-3xl p-8 transition-all duration-300 cursor-pointer relative ${
                problemSectionFocus === "strategic" 
                  ? "border-electric-blue bg-blue-950/10 shadow-lg shadow-blue-500/10" 
                  : "border-slate-800 bg-slate-950/40 opacity-70 hover:opacity-90"
              }`}
            >
              <div className="absolute top-6 right-6 px-3 py-1 rounded-full text-[10px] uppercase font-mono tracking-wider bg-electric-blue/10 text-electric-blue font-bold">
                Estructura Profesional
              </div>
              <h4 className="font-display font-bold text-lg mb-4 text-electric-blue flex items-center space-x-2">
                <span>✓</span> <span>Estructura de Crecimiento</span>
              </h4>
              <p className="text-slate-200 text-sm mb-6 font-medium">Unir ads persistentes, perfil optimizado y embudo directo para capturar interés real.</p>
              
              <ul className="space-y-3 text-xs text-slate-300 font-light">
                <li className="flex items-start space-x-2.5">
                  <span className="text-electric-blue font-bold">✓</span>
                  <span className="text-white font-medium">Visitas de perfil que se capturan por flujos automatizados de inmediato.</span>
                </li>
                <li className="flex items-start space-x-2.5">
                  <span className="text-electric-blue font-bold">✓</span>
                  <span>Campañas en Administrador de Meta orientadas exclusivamente a Leads.</span>
                </li>
                <li className="flex items-start space-x-2.5">
                  <span className="text-electric-blue font-bold">✓</span>
                  <span>Mensajes prediseñados y flujos claros para facilitar el cierre.</span>
                </li>
                <li className="flex items-start space-x-2.5">
                  <span className="text-electric-blue font-bold">✓</span>
                  <span>Planificación de contenidos con un objetivo comercial definido.</span>
                </li>
              </ul>
            </div>

          </div>

          {/* Quick diagnostic helper trigger */}
          <div className="mt-16 text-center max-w-lg mx-auto">
            <p className="text-slate-400 text-sm mb-4">¿Quieres saber en qué estado se encuentra tu estrategia digital hoy?</p>
            <button 
              onClick={() => setAuditModalOpen(true)}
              className="inline-flex items-center space-x-2 px-6 py-3 bg-white text-black font-semibold rounded-xl text-xs uppercase tracking-wide hover:bg-electric-blue hover:text-white transition-all duration-300 shadow-md"
            >
              <span>Diagnosticar mi perfil gratis</span>
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>

        </div>
      </section>

      {/* SERVICIOS SECTION */}
      <section id="servicios" className="py-24 bg-slate-50 relative">
        <div className="max-w-7xl mx-auto px-6">
          
          <div className="text-center md:text-left md:flex md:items-end md:justify-between mb-16">
            <div className="max-w-xl">
              <span className="text-xs text-electric-blue font-mono font-bold uppercase tracking-widest block mb-4">Lo que hacemos por ti</span>
              <h2 className="font-display font-extrabold text-3xl sm:text-4xl lg:text-5xl tracking-tight text-slate-950">
                Servicios diseñados para atraer y convertir
              </h2>
            </div>
            <p className="text-slate-500 font-light text-md max-w-sm mt-4 md:mt-0">
              Estructuramos un ecosistema digital completo. Selecciona un servicio para ver de qué forma multiplicará tu negocio.
            </p>
          </div>

          {/* Service grid split view */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            
            {/* Left Column: Cards List */}
            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
              {SERVICES.map((srv) => {
                const isSelected = selectedService?.id === srv.id;
                return (
                  <div
                    key={srv.id}
                    onClick={() => setSelectedService(srv)}
                    id={`service-card-${srv.id}`}
                    className={`p-6 rounded-2xl border text-left cursor-pointer transition-all duration-300 hover:shadow-lg flex flex-col justify-between ${
                      isSelected 
                        ? "bg-white border-electric-blue shadow-md shadow-blue-500/5 ring-1 ring-electric-blue" 
                        : "bg-white border-slate-200/60 hover:border-slate-800"
                    }`}
                  >
                    <div>
                      <div className={`p-2.5 rounded-xl inline-block mb-4 ${
                        isSelected ? "bg-electric-blue text-white" : "bg-slate-100 text-slate-800"
                      }`}>
                        {renderIcon(srv.iconName, "w-5 h-5")}
                      </div>
                      <h3 className="font-display font-bold text-lg mb-2 text-slate-950 leading-snug">{srv.title}</h3>
                      <p className="text-xs text-slate-500 leading-relaxed font-light line-clamp-3">{srv.description}</p>
                    </div>
                    
                    <div className="flex items-center text-xs font-semibold mt-4 text-electric-blue group-hover:text-black">
                      <span>Ver detalles</span>
                      <ChevronRight className="w-4 h-4 ml-1 transition-transform group-hover:translate-x-1" />
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Right Column: Premium Active Detail Panel (Breathing space highlight) */}
            <div className="lg:col-span-5 sticky top-28 bg-white border border-slate-200/80 rounded-3xl p-8 shadow-xl shadow-slate-200/30">
              <AnimatePresence mode="wait">
                {selectedService ? (
                  <motion.div
                    key={selectedService.id}
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -15 }}
                    transition={{ duration: 0.2 }}
                    className="flex flex-col space-y-6"
                  >
                    <div className="flex items-center space-x-3.5">
                      <div className="p-3 bg-electric-blue/10 text-electric-blue rounded-2xl">
                        {renderIcon(selectedService.iconName, "w-7 h-7")}
                      </div>
                      <div>
                        <span className="text-[10px] text-slate-400 font-mono tracking-widest block">SERVICIO PRINCIPAL</span>
                        <h4 className="font-display font-extrabold text-2xl text-slate-900 leading-tight">{selectedService.title}</h4>
                      </div>
                    </div>

                    <p className="text-slate-600 text-sm leading-relaxed font-light">
                      {selectedService.extendedIntro}
                    </p>

                    <div className="pt-4 border-t border-slate-100">
                      <p className="text-xs font-bold text-slate-900 uppercase tracking-wider mb-3">¿Qué incluye específicamente?</p>
                      <ul className="space-y-3">
                        {selectedService.benefits.map((benefit, bIdx) => (
                          <li key={bIdx} className="flex items-start space-x-2.5">
                            <div className="p-0.5 rounded bg-blue-50 text-electric-blue mt-0.5">
                              <Check className="w-3.5 h-3.5 stroke-[3]" />
                            </div>
                            <span className="text-xs text-slate-700 font-medium leading-normal">{benefit}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="pt-4">
                      <button 
                        onClick={() => setAuditModalOpen(true)}
                        className="w-full py-3 bg-black hover:bg-electric-blue text-white text-xs font-bold uppercase tracking-wider rounded-xl transition-all duration-300 shadow-sm"
                      >
                        Preguntar por este plan
                      </button>
                    </div>
                  </motion.div>
                ) : (
                  <div className="h-48 flex items-center justify-center text-slate-400 text-sm font-light">
                    Selecciona un servicio de la lista para ver su estructura detallada.
                  </div>
                )}
              </AnimatePresence>
            </div>

          </div>

        </div>
      </section>

      {/* COMO TRABAJAMOS PROCESS SECTION */}
      <section id="proceso" className="py-24 bg-white relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-6">
          
          <div className="max-w-3xl mx-auto text-center mb-20">
            <span className="text-xs text-electric-blue font-mono font-bold uppercase tracking-widest block mb-4">Paso a paso sin improvisar</span>
            <h2 className="font-display font-extrabold text-3xl sm:text-4xl md:text-5xl tracking-tight text-slate-950 mb-6">
              Nuestra metodología estructurada
            </h2>
            <p className="text-lg text-slate-500 font-light max-w-2xl mx-auto leading-relaxed">
              No creemos en la improvisación diaria. Creamos estructuras lógicas, medibles y optimizables paso a paso para garantizar que consigas más clientes.
            </p>
          </div>

          {/* Interactive Steps Visual Map */}
          <div className="grid grid-cols-1 md:grid-cols-5 gap-6 relative">
            {/* Horizontal timeline connector lines for desktop */}
            <div className="hidden md:block absolute top-[52px] left-[10%] right-[10%] h-[2px] bg-slate-100 z-0" />
            
            {WORK_STEPS.map((step, idx) => (
              <div 
                key={step.number} 
                className="bg-slate-50 rounded-2xl p-6 relative hover:bg-white hover:shadow-xl hover:shadow-slate-100 hover:scale-[1.03] transition-all duration-300 z-10 border border-slate-100 flex flex-col justify-between"
              >
                <div>
                  {/* Number bubble */}
                  <div className="w-11 h-11 rounded-xl bg-black text-white font-display font-black text-lg flex items-center justify-center relative z-10 mb-6 group-hover:bg-electric-blue shadow-md shadow-slate-900/10">
                    {step.number}
                  </div>
                  
                  <h3 className="font-display font-bold text-md text-slate-950 mb-3 leading-snug">{step.title}</h3>
                  <p className="text-xs text-slate-500 font-light leading-relaxed mb-4">{step.description}</p>
                </div>
                
                <div className="pt-3 border-t border-slate-200/60 mt-auto">
                  <p className="text-[10px] text-electric-blue font-semibold">{step.detail}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-16 bg-slate-50 rounded-3xl p-8 max-w-4xl mx-auto border border-slate-100 flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex items-center space-x-4">
              <div className="p-3 bg-emerald-50 rounded-2xl text-emerald-600 hidden sm:block">
                <Rocket className="w-6 h-6" />
              </div>
              <div className="text-center md:text-left">
                <h4 className="font-display font-bold text-lg text-slate-900">¿Listo para dar el primer paso?</h4>
                <p className="text-xs text-slate-500 font-light mt-0.5">Analizamos tu situación actual sin cargo para diseñar el primer plan piloto.</p>
              </div>
            </div>
            
            <button 
              onClick={() => setAuditModalOpen(true)}
              className="py-3 px-6 bg-electric-blue hover:bg-black text-white text-xs font-bold uppercase tracking-wider rounded-xl transition-all duration-300 cursor-pointer shadow-md shadow-blue-500/10"
            >
              Iniciar diagnóstico gratuito
            </button>
          </div>

        </div>
      </section>

      {/* PARA QUIEN ES SECTION */}
      <section id="para-quien" className="py-24 bg-slate-50 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-6">
          
          <div className="max-w-3xl mx-auto text-center mb-16">
            <span className="text-xs text-electric-blue font-mono font-bold uppercase tracking-widest block mb-4">¿Encajas en nuestro perfil?</span>
            <h2 className="font-display font-extrabold text-3xl sm:text-4xl md:text-5xl tracking-tight text-slate-950 mb-6">
              Para quién está diseñado este servicio
            </h2>
            <p className="text-slate-500 font-light text-md max-w-2xl mx-auto leading-relaxed">
              Este servicio es para marcas y negocios que quieren dejar de improvisar y contratar una estructura digital con procesos sólidos de escala.
            </p>
          </div>

          {/* Tab Selector & Custom Strategy Preview */}
          <div className="flex flex-wrap items-center justify-center gap-2 max-w-4xl mx-auto mb-12">
            {TARGET_AUDIENCES.map((aud) => (
              <button
                key={aud.id}
                onClick={() => setActiveAudience(aud)}
                className={`px-5 py-3 rounded-full text-xs font-bold uppercase tracking-wider transition-all duration-300 flex items-center space-x-2 ${
                  activeAudience.id === aud.id 
                    ? "bg-black text-white shadow-md shadow-slate-900/10" 
                    : "bg-white border border-slate-200 text-slate-600 hover:border-slate-800"
                }`}
              >
                {renderIcon(aud.iconName, "w-4 h-4")}
                <span>{aud.title.split(" y ")[0]}</span>
              </button>
            ))}
          </div>

          <div className="max-w-4xl mx-auto bg-white border border-slate-200/80 rounded-3xl p-6 sm:p-10 shadow-xl shadow-slate-200/40">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeAudience.id}
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.98 }}
                transition={{ duration: 0.2 }}
                className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center"
              >
                
                {/* Left side text detail */}
                <div className="md:col-span-7 space-y-6">
                  <div className="flex items-center space-x-3 text-electric-blue">
                    <div className="p-2.5 bg-blue-50 rounded-xl">
                      {renderIcon(activeAudience.iconName, "w-6 h-6")}
                    </div>
                    <h3 className="font-display font-extrabold text-2xl text-slate-900 leading-tight">
                      {activeAudience.title}
                    </h3>
                  </div>

                  <p className="text-slate-600 text-sm leading-relaxed font-light">
                    {activeAudience.description}
                  </p>

                  <div className="bg-slate-50 border-l-4 border-electric-blue p-4 rounded-r-xl">
                    <p className="text-[10px] font-mono uppercase tracking-widest text-slate-400 mb-1">Estrategia sugerida</p>
                    <p className="text-xs font-bold text-slate-900 leading-normal">
                      {activeAudience.keyStrategy}
                    </p>
                  </div>

                  <p className="text-[11px] text-slate-400 font-light italic">
                    * Ideal para dejar de publicar publicaciones aleatorias y pasar a un flujo predecible con analíticas integradas.
                  </p>
                </div>

                {/* Right side visual strategy scorecard mock */}
                <div className="md:col-span-5 bg-gradient-to-br from-slate-900 to-black text-white rounded-2xl p-6 border border-slate-800 flex flex-col justify-between space-y-6">
                  <div>
                    <span className="text-[9px] font-mono tracking-widest text-electric-blue font-bold uppercase block mb-1">Embudos Recomendados</span>
                    <h4 className="font-display font-bold text-md leading-tight">Ecosistema {activeAudience.title.split(" y ")[0]}</h4>
                  </div>

                  <div className="space-y-2.5 text-xs">
                    <div className="flex items-center justify-between border-b border-slate-800 pb-2">
                      <span className="text-slate-400">Canal Principal:</span>
                      <span className="font-bold text-white">Instagram Meta Ads</span>
                    </div>
                    <div className="flex items-center justify-between border-b border-slate-800 pb-2">
                      <span className="text-slate-400">Punto de Destino:</span>
                      <span className="font-bold text-white">Landing/WhatsApp</span>
                    </div>
                    <div className="flex items-center justify-between pb-1">
                      <span className="text-slate-400">Contenido:</span>
                      <span className="font-bold text-white">Orgánico Educativo</span>
                    </div>
                  </div>

                  <button 
                    onClick={() => {
                      setFormData(prev => ({
                        ...prev,
                        businessType: activeAudience.title
                      }));
                      scrollToSection("cta");
                    }}
                    className="w-full py-2.5 bg-electric-blue hover:bg-white hover:text-black text-white text-xs font-bold uppercase tracking-wider rounded-lg transition-all duration-300 flex items-center justify-center space-x-1"
                  >
                    <span>Seleccionar este perfil</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>

              </motion.div>
            </AnimatePresence>
          </div>

        </div>
      </section>

      {/* FINAL INTERACTIVE CTA & AUDIT BUILDER SECTION */}
      <section id="cta" className="py-24 bg-white relative overflow-hidden border-t border-slate-100">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#00000003_1px,transparent_1px),linear-gradient(to_bottom,#00000003_1px,transparent_1px)] bg-[size:4rem_4rem] pointer-events-none" />
        
        <div className="relative max-w-4xl mx-auto px-6">
          <div className="text-center mb-12">
            <span className="text-xs text-electric-blue font-mono font-bold uppercase tracking-widest block mb-4">¿Qué necesita tu negocio?</span>
            <h2 className="font-display font-extrabold text-3xl sm:text-4xl md:text-5xl tracking-tight text-slate-950 mb-4">
              ¿Quieres saber qué necesita tu negocio para conseguir más clientes?
            </h2>
            <p className="text-slate-500 font-light text-sm max-w-xl mx-auto">
              Completa el breve cuestionario a continuación para simular tu perfil y recibir una auditoría digital completamente gratuita vía WhatsApp.
            </p>
          </div>

          <div className="bg-slate-50 border border-slate-200/80 rounded-3xl p-6 sm:p-10 shadow-xl shadow-slate-100/60">
            <form onSubmit={handleSubmit} className="space-y-6">
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-2">Tu Nombre *</label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    placeholder="Ej. Carlos Mendoza"
                    required
                    className="w-full bg-white border border-slate-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-electric-blue focus:ring-1 focus:ring-electric-blue transition"
                  />
                </div>
                
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-2">Nombre de tu Negocio</label>
                  <input
                    type="text"
                    name="businessName"
                    value={formData.businessName}
                    onChange={handleInputChange}
                    placeholder="Ej. Centro Estética Sol"
                    className="w-full bg-white border border-slate-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-electric-blue focus:ring-1 focus:ring-electric-blue transition"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-2">Tu Cuenta de Instagram o Sitio Web *</label>
                  <input
                    type="text"
                    name="instagramOrWeb"
                    value={formData.instagramOrWeb}
                    onChange={handleInputChange}
                    placeholder="Ej. @estetica.sol / www.esteticasol.com"
                    required
                    className="w-full bg-white border border-slate-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-electric-blue focus:ring-1 focus:ring-electric-blue transition"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-2">Tipo de Negocio</label>
                  <select
                    name="businessType"
                    value={formData.businessType}
                    onChange={handleInputChange}
                    className="w-full bg-white border border-slate-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-electric-blue focus:ring-1 focus:ring-electric-blue transition appearance-none cursor-pointer"
                  >
                    <option value="Negocio Físico / Local">Negocio Físico / Local</option>
                    <option value="Tienda Online / E-commerce">Tienda Online / E-commerce</option>
                    <option value="Profesional Independiente">Profesional Independiente</option>
                    <option value="Marca Personal">Marca Personal</option>
                    <option value="Emprendedor">Emprendedor</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-2">¿Cuál es tu principal obstáculo comercial hoy?</label>
                <select
                  name="mainObstacle"
                  value={formData.mainObstacle}
                  onChange={handleInputChange}
                  className="w-full bg-white border border-slate-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-electric-blue focus:ring-1 focus:ring-electric-blue transition appearance-none cursor-pointer"
                >
                  <option value="No sé cómo conseguir clientes constantes">No sé cómo conseguir clientes constantes</option>
                  <option value="Tengo seguidores en Instagram pero no me compran">Tengo seguidores en Instagram pero no me compran</option>
                  <option value="He intentado anuncios pagados sin resultados claros">He intentado anuncios pagados sin resultados claros</option>
                  <option value="Falta de tiempo para crear contenido estratégico">Falta de tiempo para crear contenido estratégico</option>
                  <option value="No tengo una página web ni embudo ordenado">No tengo una página web ni embudo ordenado</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-2">Comentarios adicionales / Mensaje</label>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleInputChange}
                  rows={3}
                  placeholder="Compártenos de qué trata tu proyecto o qué te gustaría lograr..."
                  className="w-full bg-white border border-slate-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-electric-blue focus:ring-1 focus:ring-electric-blue transition resize-none"
                />
              </div>

              <div className="pt-4 flex flex-col items-center">
                <AnimatePresence mode="wait">
                  {formSubmitted ? (
                    <motion.div
                      key="success"
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      className="w-full p-4 bg-emerald-50 border border-emerald-100 rounded-2xl text-center space-y-2 mb-2"
                    >
                      <p className="text-emerald-800 font-bold text-sm">📋 ¡Datos compilados con éxito!</p>
                      <p className="text-emerald-600 text-xs font-light">Abriendo tu chat de WhatsApp personalizado en una pestaña nueva para enviar el diagnóstico...</p>
                    </motion.div>
                  ) : (
                    <motion.button
                      key="submit"
                      type="submit"
                      id="submit-cta-button"
                      className="w-full py-4 bg-electric-blue hover:bg-black text-white font-bold rounded-xl text-sm uppercase tracking-wider shadow-lg shadow-blue-500/10 hover:shadow-xl transition-all duration-300 flex items-center justify-center space-x-2.5 cursor-pointer"
                    >
                      <Phone className="w-5 h-5 fill-current" />
                      <span>Solicitar auditoría gratis por WhatsApp</span>
                    </motion.button>
                  )}
                </AnimatePresence>
                
                <span className="text-[11px] text-slate-400 font-light mt-3 text-center">
                  * Al presionar, se generará una plantilla de WhatsApp automatizada con tus respuestas exactas.
                </span>
              </div>

            </form>
          </div>

        </div>
      </section>

      {/* REUSABLE AUDIT MODAL OVERLAY */}
      <AnimatePresence>
        {auditModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            {/* Backdrop line */}
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.6 }}
              exit={{ opacity: 0 }}
              onClick={() => setAuditModalOpen(false)}
              className="absolute inset-0 bg-slate-900"
            />

            {/* Modal Body */}
            <motion.div 
              initial={{ opacity: 0, scale: 0.95, y: 15 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 15 }}
              className="bg-white rounded-3xl w-full max-w-xl p-6 sm:p-8 relative z-10 shadow-2xl overflow-y-auto max-h-[90vh] border border-slate-100"
              id="audit-modal"
            >
              <button 
                onClick={() => setAuditModalOpen(false)}
                className="absolute top-6 right-6 p-1 rounded-full text-slate-400 hover:text-slate-800 hover:bg-slate-50 transition"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="mb-6">
                <span className="text-[10px] text-electric-blue font-mono font-bold uppercase tracking-widest block mb-1">Paso Inicial Gratis</span>
                <h3 className="font-display font-extrabold text-2xl text-slate-900 leading-tight">Tu Auditoría Digital 360°</h3>
                <p className="text-slate-500 font-light text-xs mt-1.5 leading-relaxed">
                  Analizamos tu cuenta de Instagram y tu estructura de conversión sin costos para brindarte un plan con mejoras rápidas sugeridas.
                </p>
              </div>

              {/* Duplicate micro-form layout with immediate submit */}
              <div className="space-y-4">
                <div>
                  <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-700 mb-1">Nombre Completo *</label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    placeholder="Ej. Laura Ortiz"
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 text-xs focus:outline-none focus:border-electric-blue focus:ring-1 focus:ring-electric-blue transition"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-700 mb-1">Instagram o Página Web *</label>
                  <input
                    type="text"
                    name="instagramOrWeb"
                    value={formData.instagramOrWeb}
                    onChange={handleInputChange}
                    placeholder="Ej. @laura.co / www.lauracoaching.test"
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 text-xs focus:outline-none focus:border-electric-blue focus:ring-1 focus:ring-electric-blue transition"
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-700 mb-1">Negocio</label>
                    <input
                      type="text"
                      name="businessName"
                      value={formData.businessName}
                      onChange={handleInputChange}
                      placeholder="Ej. Laura Coach"
                      className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2.5 text-xs focus:outline-none focus:border-electric-blue focus:ring-1 focus:ring-electric-blue transition"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-700 mb-1">Tipo Perfil</label>
                    <select
                      name="businessType"
                      value={formData.businessType}
                      onChange={handleInputChange}
                      className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2.5 text-xs focus:outline-none focus:border-electric-blue transition cursor-pointer appearance-none"
                    >
                      <option value="Negocio Físico / Local">Físico / Local</option>
                      <option value="Tienda Online / E-commerce">E-commerce</option>
                      <option value="Profesional Independiente">Profesional</option>
                      <option value="Marca Personal">Marca Person.</option>
                      <option value="Emprendedor">Emprendedor</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-700 mb-1">Principal Dificultad</label>
                  <select
                    name="mainObstacle"
                    value={formData.mainObstacle}
                    onChange={handleInputChange}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2.5 text-xs focus:outline-none focus:border-electric-blue transition cursor-pointer appearance-none"
                  >
                    <option value="No sé cómo conseguir clientes constantes">No sé cómo conseguir clientes constantes</option>
                    <option value="Tengo seguidores en Instagram pero no me compran">Tengo seguidores en Instagram pero no me compran</option>
                    <option value="He intentado anuncios pagados sin resultados claros">He intentado anuncios pagados sin resultados claros</option>
                    <option value="Falta de tiempo para crear contenido estratégico">Falta de tiempo para crear contenido estratégico</option>
                  </select>
                </div>

                <div className="pt-4">
                  <a
                    href={getWhatsAppLink()}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => {
                      setFormSubmitted(true);
                      setTimeout(() => setAuditModalOpen(false), 2000);
                    }}
                    className="w-full py-3.5 bg-electric-blue hover:bg-black text-white font-bold rounded-xl text-xs uppercase tracking-widest flex items-center justify-center space-x-2 shadow-lg shadow-blue-500/10 hover:shadow-xl transition-all duration-300"
                  >
                    <Phone className="w-4 h-4 fill-current" />
                    <span>Conectar mi WhatsApp</span>
                  </a>
                  <p className="text-center text-[10px] text-slate-400 mt-2.5 font-light">
                    Abrirá un chat directo sin intermediarios ni demoras manuales.
                  </p>
                </div>

              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* FOOTER */}
      <footer className="bg-black text-slate-400 py-16 border-t border-slate-800 relative z-10">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-12 pb-12 border-b border-slate-800">
            
            {/* Col 1 Info */}
            <div className="md:col-span-5 space-y-4">
              <div className="flex items-center space-x-3 cursor-pointer" onClick={() => scrollToSection("hero")}>
                <div className="bg-electric-blue text-white w-9 py-1.5 rounded-lg flex items-center justify-center font-display font-black tracking-tighter text-md">
                  M
                </div>
                <span className="font-display font-bold text-lg tracking-tight text-white leading-none">Crecimiento Digital</span>
              </div>
              <p className="text-xs text-slate-400 leading-relaxed font-light max-w-sm">
                Diseñamos y escalamos ecosistemas de captación de clientes integrando Meta Ads, consultoría de marca, páginas de alta velocidad y automatizaciones pragmáticas.
              </p>
            </div>

            {/* Col 2 Navigation */}
            <div className="md:col-span-3 space-y-3">
              <h4 className="text-white text-xs font-bold uppercase tracking-wider font-mono">Estructura</h4>
              <ul className="space-y-2 text-xs font-light">
                <li><button onClick={() => scrollToSection("problema")} className="hover:text-white transition">El Problema de Base</button></li>
                <li><button onClick={() => scrollToSection("servicios")} className="hover:text-white transition">Servicios de Conversión</button></li>
                <li><button onClick={() => scrollToSection("proceso")} className="hover:text-white transition font-medium text-slate-300">Nuestra Metodología</button></li>
                <li><button onClick={() => scrollToSection("para-quien")} className="hover:text-white transition">Estudios por Sector</button></li>
              </ul>
            </div>

            {/* Col 3 Contact */}
            <div className="md:col-span-4 space-y-3">
              <h4 className="text-white text-xs font-bold uppercase tracking-wider font-mono">Contacto Directo</h4>
              <p className="text-xs text-slate-400 font-light leading-relaxed">
                ¿Prefieres enviarnos un correo antes o tienes dudas específicas?
              </p>
              <div className="pt-2">
                <a 
                  href="mailto:hola@agenciadigital.test" 
                  className="text-xs font-bold text-white hover:text-electric-blue transition-colors flex items-center space-x-1.5"
                >
                  <span>hola@crecimientodigital.com</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>

          </div>

          <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-[11px] text-slate-500 font-light gap-4">
            <p>© {new Date().getFullYear()} Crecimiento Digital. Todos los derechos reservados.</p>
            <div className="flex space-x-6">
              <span className="hover:text-slate-300 transition cursor-pointer">Términos y Condiciones</span>
              <span className="hover:text-slate-300 transition cursor-pointer">Política de Privacidad</span>
            </div>
          </div>
        </div>
      </footer>

    </div>
  );
}
