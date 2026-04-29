import React, { useState, useEffect, useRef } from 'react';
import { Menu, X, ArrowRight, Play, MessageCircle, Calendar, Globe, Zap, CheckCircle, Phone, Instagram, Facebook, ChevronDown, Star, Users, Clock, Shield, HelpCircle, ChevronUp, Sparkles, Target, TrendingUp, Eye, Smartphone, Bot, BarChart3 } from 'lucide-react';

/* ───────────────────────────────────────────
   A&D IA Digital — Versión Final Pulida
   ─────────────────────────────────────────── */

function AnimatedCounter({ end, suffix = '', duration = 2000 }) {
  const [count, setCount] = useState(0);
  const [started, setStarted] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting && !started) setStarted(true); },
      { threshold: 0.5 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [started]);

  useEffect(() => {
    if (!started) return;
    let start = 0;
    const step = end / (duration / 16);
    const timer = setInterval(() => {
      start += step;
      if (start >= end) { setCount(end); clearInterval(timer); }
      else setCount(Math.floor(start));
    }, 16);
    return () => clearInterval(timer);
  }, [started, end, duration]);

  return <span ref={ref}>{count}{suffix}</span>;
}

export default function AEDIADigital() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeTab, setActiveTab] = useState(0);
  const [openFaq, setOpenFaq] = useState(null);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const openWhatsApp = () => {
    window.open('https://wa.me/56978195832?text=Hola%20A%26D%20IA%20Digital%2C%20me%20interesa%20conocer%20sus%20servicios', '_blank');
  };

  const services = [
    {
      icon: <Globe className="w-7 h-7" />,
      title: 'Páginas Web',
      desc: 'Diseño moderno y responsive que convierte visitantes en clientes reales.',
      image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=600&h=400&fit=crop',
      features: ['Diseño personalizado con tu marca', 'Optimizada para móvil', 'SEO básico incluido', 'Formulario + WhatsApp integrado', 'Galería de imágenes / carrusel'],
      color: 'from-pink-500 to-rose-600'
    },
    {
      icon: <MessageCircle className="w-7 h-7" />,
      title: 'WhatsApp Bot',
      desc: 'Automatización inteligente que atiende a tus clientes 24/7 sin intervención.',
      image: 'https://images.unsplash.com/photo-1611746872915-64382b5c76da?w=600&h=400&fit=crop',
      features: ['Respuestas automáticas personalizadas', 'Recordatorio de citas 24h antes', 'Menú interactivo de servicios', 'Atención 24/7 sin pausas', 'Historial de conversaciones'],
      color: 'from-blue-500 to-cyan-600'
    },
    {
      icon: <Calendar className="w-7 h-7" />,
      title: 'Calendarios + CRM',
      desc: 'Gestión de citas online. Tus clientes reservan solos, sin papeleos.',
      image: 'https://images.unsplash.com/photo-1611532736597-de2d4265fba3?w=600&h=400&fit=crop',
      features: ['Reservas online desde tu web', 'Disponibilidad en tiempo real', 'Dashboard de citas del día', 'Base de datos de clientes', 'Reportes mensuales básicos'],
      color: 'from-purple-500 to-violet-600'
    }
  ];

  const useCases = [
    {
      name: 'Veterinarias',
      type: 'Web + WhatsApp Bot + Citas Online',
      image: 'https://images.unsplash.com/photo-1629909613654-28e377c37b09?w=600&h=400&fit=crop',
      problem: 'Clientes que olvidan citas y no confirman',
      solution: 'Recordatorios automáticos + reserva online',
      tags: ['Web', 'Bot', 'CRM'],
      icon: '🐾'
    },
    {
      name: 'Peluquerías Caninas',
      type: 'Web + Galería + Calendario',
      image: 'https://images.unsplash.com/photo-1516734212186-a967f81ad0d7?w=600&h=400&fit=crop',
      problem: 'Pierden tiempo contestando precio y horarios',
      solution: 'Bot responde solo + clientes reservan online',
      tags: ['Web', 'WhatsApp', 'Calendario'],
      icon: '✂️'
    },
    {
      name: 'Restaurantes',
      type: 'Web + Menú Digital + Reservas',
      image: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=600&h=400&fit=crop',
      problem: 'No tienen presencia en Google, pierden clientes',
      solution: 'Web con menú + reservas + Google visible',
      tags: ['Web', 'Menú', 'SEO'],
      icon: '🍽️'
    }
  ];

  const faqs = [
    { q: '¿Cuánto tiempo toma tener todo listo?', a: 'En promedio, 7 días hábiles desde que recibes el material (logo, fotos, textos). Si tienes todo listo, podemos hacerlo en 5 días.' },
    { q: '¿Necesito saber de tecnología?', a: 'No. Nosotros nos encargamos de todo. Tú solo nos das la información de tu negocio (servicios, precios, horarios) y nosotros hacemos el resto.' },
    { q: '¿Qué pasa si quiero hacer cambios después?', a: 'Los cambios menores (textos, fotos, horarios) están incluidos en tu plan mensual. Cambios mayores (nuevas secciones, funcionalidades) se cotizan aparte.' },
    { q: '¿La mensualidad es obligatoria?', a: 'La mensualidad cubre hosting, soporte técnico, actualizaciones y mantenimiento. Sin ella, tu sitio seguiría activo pero sin soporte ni cambios.' },
    { q: '¿Puedo cancelar cuando quiera?', a: 'Sí. No hay contratos de permanencia. Puedes cancelar la mensualidad en cualquier momento. Tu sitio web queda activo hasta fin del período pagado.' },
    { q: '¿Funciona en celular?', a: 'Sí, todo lo que hacemos está 100% optimizado para celular. De hecho, el 85% de tus clientes te visitarán desde su teléfono.' },
    { q: '¿Incluyen dominio (.com)?', a: 'En el Plan Completo sí. En el Plan Básico puedes usar tu propio dominio o te ayudamos a comprar uno (costo aparte ~$12 USD/año).' },
    { q: '¿Cómo es el WhatsApp Bot?', a: 'Es un sistema automático que responde a tus clientes cuando te escriben. Puede mostrar menú de servicios, precios, agendar citas y enviar recordatorios. Tú defines qué responde.' },
  ];

  return (
    <div className="bg-slate-950 min-h-screen text-white overflow-hidden" style={{ fontFamily: "'Outfit', sans-serif" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;500;600;700;800;900&family=Syne:wght@700;800&display=swap');
        html { scroll-behavior: smooth; }
        .font-display { font-family: 'Syne', sans-serif; }
        .img-cover { object-fit: cover; width: 100%; height: 100%; }
        .text-gradient {
          background: linear-gradient(135deg, #ec4899, #8b5cf6, #3b82f6);
          -webkit-background-clip: text; -webkit-text-fill-color: transparent;
          background-clip: text;
        }
        @keyframes float { 0%,100%{transform:translateY(0)} 50%{transform:translateY(-16px)} }
        @keyframes slideUp { from{opacity:0;transform:translateY(30px)} to{opacity:1;transform:translateY(0)} }
        @keyframes scaleIn { from{opacity:0;transform:scale(0.92)} to{opacity:1;transform:scale(1)} }
        @keyframes gradient-shift { 0%{background-position:0% 50%} 50%{background-position:100% 50%} 100%{background-position:0% 50%} }
        @keyframes pulse-glow { 0%,100%{box-shadow:0 0 20px rgba(236,72,153,0.3)} 50%{box-shadow:0 0 40px rgba(236,72,153,0.5)} }
        @keyframes shimmer { 0%{background-position:-200% 0} 100%{background-position:200% 0} }
        .animate-float { animation: float 6s ease-in-out infinite; }
        .animate-up { animation: slideUp 0.7s ease-out both; }
        .animate-scale { animation: scaleIn 0.6s ease-out both; }
        .animate-gradient { background-size:200% 200%; animation: gradient-shift 4s ease infinite; }
        .animate-glow { animation: pulse-glow 3s ease-in-out infinite; }
        .glass { background:rgba(15,23,42,0.7); backdrop-filter:blur(16px); -webkit-backdrop-filter:blur(16px); }
        .delay-1 { animation-delay: 0.1s; }
        .delay-2 { animation-delay: 0.2s; }
        .delay-3 { animation-delay: 0.3s; }
        .delay-4 { animation-delay: 0.4s; }
      `}</style>

      {/* ═══════════ NAV ═══════════ */}
      <nav className={`fixed w-full top-0 z-50 transition-all duration-300 ${scrolled ? 'glass border-b border-white/5 shadow-lg shadow-black/20' : 'bg-transparent'}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 flex justify-between items-center">
          <a href="#" className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-to-br from-pink-500 via-purple-500 to-blue-500 rounded-xl flex items-center justify-center animate-gradient">
              <Play className="w-5 h-5 text-white fill-white" />
            </div>
            <div>
              <h1 className="font-display text-lg text-white tracking-tight leading-none">A&D IA</h1>
              <p className="text-[10px] text-blue-400 font-semibold tracking-[0.25em]">DIGITAL</p>
            </div>
          </a>
          <div className="hidden md:flex gap-8 items-center">
            {[{l:'Servicios',h:'#servicios'},{l:'Casos de Uso',h:'#casos'},{l:'Precios',h:'#precios'},{l:'FAQ',h:'#faq'},{l:'Contacto',h:'#contacto'}].map(i => (
              <a key={i.l} href={i.h} className="text-sm text-slate-300 hover:text-white transition font-medium">{i.l}</a>
            ))}
            <button onClick={openWhatsApp} className="px-6 py-2.5 bg-gradient-to-r from-pink-500 via-purple-500 to-blue-500 rounded-xl text-white text-sm font-bold hover:shadow-lg hover:shadow-pink-500/30 transition transform hover:scale-105 animate-gradient">
              Hablemos
            </button>
          </div>
          <button onClick={() => setMenuOpen(!menuOpen)} className="md:hidden text-white">
            {menuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
        {menuOpen && (
          <div className="md:hidden glass border-t border-white/5 p-6 space-y-4 animate-up">
            {[{l:'Servicios',h:'#servicios'},{l:'Casos de Uso',h:'#casos'},{l:'Precios',h:'#precios'},{l:'FAQ',h:'#faq'},{l:'Contacto',h:'#contacto'}].map(i => (
              <a key={i.l} href={i.h} onClick={()=>setMenuOpen(false)} className="block text-slate-300 hover:text-white font-medium">{i.l}</a>
            ))}
            <button onClick={openWhatsApp} className="w-full py-3 bg-gradient-to-r from-pink-500 to-blue-500 rounded-xl text-white font-bold">Hablemos</button>
          </div>
        )}
      </nav>

      {/* ═══════════ HERO ═══════════ */}
      <section className="relative min-h-screen flex items-center pt-20 overflow-hidden">
        <div className="absolute inset-0">
          <img src="https://images.unsplash.com/photo-1551434678-e076c223a692?w=1600&h=900&fit=crop" alt="" className="img-cover opacity-15" />
          <div className="absolute inset-0 bg-gradient-to-b from-slate-950/70 via-slate-950/90 to-slate-950"></div>
        </div>
        <div className="absolute top-20 right-10 w-72 h-72 bg-pink-500/15 rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 left-10 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl"></div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div className="space-y-8">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-pink-500/30 bg-pink-500/10 animate-up">
                <Sparkles className="w-4 h-4 text-pink-400" />
                <span className="text-sm text-pink-300 font-medium">Potenciado con Inteligencia Artificial</span>
              </div>
              <h1 className="font-display text-5xl sm:text-6xl lg:text-7xl font-extrabold leading-none animate-up delay-1">
                Lleva tu negocio al{' '}
                <span className="text-gradient">mundo digital</span>
              </h1>
              <p className="text-xl text-slate-300 leading-relaxed max-w-xl animate-up delay-2">
                Presencia digital + Automatización para pequeños negocios. Páginas web, WhatsApp inteligente y gestión de citas — todo listo en 7 días.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 animate-up delay-3">
                <button onClick={openWhatsApp} className="group px-8 py-4 bg-gradient-to-r from-pink-500 via-purple-500 to-blue-500 rounded-xl text-white font-bold flex items-center justify-center gap-3 hover:shadow-xl hover:shadow-pink-500/40 transition transform hover:scale-105 animate-gradient animate-glow">
                  <MessageCircle className="w-5 h-5" />
                  Consulta gratis
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition" />
                </button>
                <a href="#casos" className="px-8 py-4 border border-slate-600 rounded-xl text-white font-semibold flex items-center justify-center gap-2 hover:border-pink-500/50 hover:bg-white/5 transition">
                  Ver ejemplos
                </a>
              </div>
              <div className="flex flex-wrap gap-6 pt-4 animate-up delay-4">
                {[
                  {icon:<Clock className="w-4 h-4"/>,text:'Listo en 7 días'},
                  {icon:<Shield className="w-4 h-4"/>,text:'Soporte incluido'},
                  {icon:<Smartphone className="w-4 h-4"/>,text:'Mobile first'}
                ].map((b,i) => (
                  <div key={i} className="flex items-center gap-2 text-slate-400">
                    <div className="text-pink-400">{b.icon}</div>
                    <span className="text-sm font-medium">{b.text}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="hidden lg:block relative animate-scale delay-3">
              <div className="relative">
                <div className="rounded-2xl overflow-hidden shadow-2xl shadow-pink-500/10 border border-white/10">
                  <img src="https://images.unsplash.com/photo-1555421689-d68471e189f2?w=700&h=500&fit=crop" alt="" className="img-cover" style={{height:'420px'}} />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/60 to-transparent"></div>
                </div>
                <div className="absolute -bottom-6 -left-6 glass rounded-xl p-4 border border-white/10 animate-float shadow-xl">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-green-500/20 rounded-lg flex items-center justify-center">
                      <MessageCircle className="w-5 h-5 text-green-400" />
                    </div>
                    <div>
                      <p className="text-sm font-bold">WhatsApp Bot</p>
                      <p className="text-xs text-green-400">Activo 24/7</p>
                    </div>
                  </div>
                </div>
                <div className="absolute -top-4 -right-4 glass rounded-xl p-4 border border-white/10 shadow-xl" style={{animation:'float 6s ease-in-out 1s infinite'}}>
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-blue-500/20 rounded-lg flex items-center justify-center">
                      <TrendingUp className="w-5 h-5 text-blue-400" />
                    </div>
                    <div>
                      <p className="text-sm font-bold">+40% ventas</p>
                      <p className="text-xs text-blue-400">Con presencia digital</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
          <ChevronDown className="w-6 h-6 text-slate-500" />
        </div>
      </section>

      {/* ═══════════ STATS ═══════════ */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 border-y border-white/5 bg-slate-900/30">
        <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-8">
          {[
            {end:7, suffix:' días', label:'Tiempo de entrega', icon:<Zap className="w-5 h-5"/>},
            {end:100, suffix:'%', label:'Responsive mobile', icon:<Smartphone className="w-5 h-5"/>},
            {end:24, suffix:'/7', label:'Atención WhatsApp', icon:<Bot className="w-5 h-5"/>},
            {end:50, suffix:' USD', label:'Desde / mes', icon:<BarChart3 className="w-5 h-5"/>}
          ].map((s,i) => (
            <div key={i} className="text-center">
              <div className="w-12 h-12 bg-gradient-to-br from-pink-500/10 to-blue-500/10 rounded-xl flex items-center justify-center text-pink-400 mx-auto mb-3">{s.icon}</div>
              <p className="text-3xl md:text-4xl font-display font-extrabold text-white">
                <AnimatedCounter end={s.end} suffix={s.suffix} />
              </p>
              <p className="text-sm text-slate-400 mt-1">{s.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ═══════════ ABOUT ═══════════ */}
      <section className="py-24 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <p className="text-sm font-bold text-pink-400 uppercase tracking-widest mb-4">Sobre Nosotros</p>
              <h2 className="font-display text-4xl md:text-5xl font-extrabold mb-6">
                Tecnología <span className="text-gradient">simple</span> para negocios reales
              </h2>
              <div className="space-y-4 text-slate-300 leading-relaxed">
                <p>Somos <strong className="text-white">A&D IA Digital</strong>, una agencia especializada en llevar pequeños negocios al mundo digital sin complicaciones.</p>
                <p>Sabemos que no todos tienen tiempo ni presupuesto para agencias grandes. Por eso creamos soluciones <strong className="text-white">rápidas, bonitas y que funcionan</strong> — listas en 7 días, con soporte continuo.</p>
                <p>Nuestro enfoque: automatizar lo repetitivo (responder WhatsApp, agendar citas, mostrar servicios) para que tú puedas enfocarte en lo que mejor haces — <strong className="text-white">atender a tus clientes.</strong></p>
              </div>
              <div className="grid grid-cols-3 gap-6 mt-8 pt-8 border-t border-white/5">
                {[
                  {icon:<Target className="w-5 h-5"/>, label:'Enfocados en PyMEs'},
                  {icon:<Zap className="w-5 h-5"/>, label:'Entrega en 7 días'},
                  {icon:<Shield className="w-5 h-5"/>, label:'Soporte continuo'}
                ].map((v,i) => (
                  <div key={i} className="text-center">
                    <div className="w-10 h-10 bg-pink-500/10 rounded-xl flex items-center justify-center text-pink-400 mx-auto mb-2">{v.icon}</div>
                    <p className="text-xs text-slate-400 font-medium">{v.label}</p>
                  </div>
                ))}
              </div>
            </div>
            <div className="relative">
              <div className="rounded-2xl overflow-hidden border border-white/10 shadow-2xl">
                <img src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=600&h=500&fit=crop" alt="Equipo trabajando" className="img-cover" style={{height:'450px'}} />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/40 to-transparent"></div>
              </div>
              <div className="absolute -bottom-4 -right-4 glass rounded-xl p-5 border border-white/10 shadow-xl">
                <p className="text-sm font-bold text-white">Hecho en Chile 🇨🇱</p>
                <p className="text-xs text-slate-400">Para negocios latinoamericanos</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════ SERVICES ═══════════ */}
      <section id="servicios" className="py-24 px-4 sm:px-6 lg:px-8 bg-slate-900/30">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <p className="text-sm font-bold text-pink-400 uppercase tracking-widest mb-4">Servicios</p>
            <h2 className="font-display text-4xl md:text-5xl font-extrabold">
              Todo lo que necesitas para <span className="text-gradient">crecer</span>
            </h2>
          </div>
          <div className="flex flex-wrap justify-center gap-3 mb-12">
            {services.map((s,i) => (
              <button key={i} onClick={()=>setActiveTab(i)} className={`px-6 py-3 rounded-xl font-semibold text-sm transition flex items-center gap-2 ${activeTab===i ? 'bg-gradient-to-r from-pink-500 to-blue-500 text-white shadow-lg shadow-pink-500/20' : 'bg-slate-800/50 text-slate-400 hover:text-white border border-slate-700'}`}>
                {s.icon}{s.title}
              </button>
            ))}
          </div>
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="rounded-2xl overflow-hidden border border-white/10 shadow-2xl">
              <img src={services[activeTab].image} alt={services[activeTab].title} className="img-cover" style={{height:'400px'}} />
            </div>
            <div className="space-y-6">
              <div className={`w-14 h-14 bg-gradient-to-br ${services[activeTab].color} rounded-2xl flex items-center justify-center`}>
                {services[activeTab].icon}
              </div>
              <h3 className="font-display text-3xl font-bold">{services[activeTab].title}</h3>
              <p className="text-lg text-slate-300">{services[activeTab].desc}</p>
              <div className="space-y-3">
                {services[activeTab].features.map((f,i) => (
                  <div key={i} className="flex items-center gap-3">
                    <CheckCircle className="w-5 h-5 text-green-400 flex-shrink-0" />
                    <span className="text-slate-300">{f}</span>
                  </div>
                ))}
              </div>
              <button onClick={openWhatsApp} className="mt-4 px-6 py-3 bg-gradient-to-r from-pink-500 to-blue-500 rounded-xl text-white font-bold hover:shadow-lg hover:shadow-pink-500/30 transition flex items-center gap-2">
                Quiero este servicio <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════ PROCESS ═══════════ */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
        <div className="absolute inset-0">
          <img src="https://images.unsplash.com/photo-1497366216548-37526070297c?w=1600&h=600&fit=crop" alt="" className="img-cover opacity-5" />
        </div>
        <div className="max-w-7xl mx-auto relative z-10">
          <div className="text-center mb-16">
            <p className="text-sm font-bold text-blue-400 uppercase tracking-widest mb-4">Proceso</p>
            <h2 className="font-display text-4xl md:text-5xl font-extrabold">De cero a <span className="text-gradient">digital en 7 días</span></h2>
          </div>
          <div className="grid md:grid-cols-4 gap-8">
            {[
              {num:'01',title:'Consulta',desc:'Entendemos tu negocio en 30 min. Sin compromiso.',icon:<Phone className="w-6 h-6"/>},
              {num:'02',title:'Diseño',desc:'Creamos todo con tu marca, colores y estilo.',icon:<Eye className="w-6 h-6"/>},
              {num:'03',title:'Automatización',desc:'Configuramos WhatsApp bot + citas + ecosistema.',icon:<Zap className="w-6 h-6"/>},
              {num:'04',title:'Lanzamiento',desc:'Publicamos, te capacitamos y activamos soporte.',icon:<CheckCircle className="w-6 h-6"/>}
            ].map((step,i) => (
              <div key={i} className="glass rounded-2xl p-8 border border-white/5 hover:border-pink-500/20 transition h-full">
                <div className="text-5xl font-display font-extrabold text-white/5 mb-4">{step.num}</div>
                <div className="w-12 h-12 bg-gradient-to-br from-pink-500/20 to-blue-500/20 rounded-xl flex items-center justify-center text-pink-400 mb-4">{step.icon}</div>
                <h4 className="text-xl font-bold mb-3">{step.title}</h4>
                <p className="text-sm text-slate-400 leading-relaxed">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════ USE CASES (antes Portfolio) ═══════════ */}
      <section id="casos" className="py-24 px-4 sm:px-6 lg:px-8 bg-slate-900/30">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <p className="text-sm font-bold text-pink-400 uppercase tracking-widest mb-4">Casos de Uso</p>
            <h2 className="font-display text-4xl md:text-5xl font-extrabold">
              Soluciones para <span className="text-gradient">tu industria</span>
            </h2>
            <p className="text-slate-400 mt-4 max-w-2xl mx-auto">Así es como transformamos negocios reales con presencia digital y automatización.</p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {useCases.map((uc,i) => (
              <div key={i} className="group rounded-2xl overflow-hidden border border-white/5 bg-slate-900/50 hover:border-pink-500/30 transition duration-500">
                <div className="relative overflow-hidden" style={{height:'220px'}}>
                  <img src={uc.image} alt={uc.name} className="img-cover transition duration-500 group-hover:scale-110" />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/40 to-transparent"></div>
                  <div className="absolute top-4 left-4 text-4xl">{uc.icon}</div>
                  <div className="absolute bottom-4 left-4 right-4">
                    <div className="flex gap-2 flex-wrap">
                      {uc.tags.map((t,j) => (
                        <span key={j} className="px-2 py-1 bg-white/10 rounded-md text-xs font-medium backdrop-blur-sm">{t}</span>
                      ))}
                    </div>
                  </div>
                </div>
                <div className="p-6 space-y-3">
                  <h4 className="text-xl font-bold">{uc.name}</h4>
                  <p className="text-sm text-slate-400">{uc.type}</p>
                  <div className="pt-3 border-t border-white/5 space-y-2">
                    <div className="flex items-start gap-2">
                      <span className="text-red-400 text-sm mt-0.5">✗</span>
                      <p className="text-sm text-slate-400"><strong className="text-slate-300">Problema:</strong> {uc.problem}</p>
                    </div>
                    <div className="flex items-start gap-2">
                      <span className="text-green-400 text-sm mt-0.5">✓</span>
                      <p className="text-sm text-slate-400"><strong className="text-green-400">Solución:</strong> {uc.solution}</p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════ PRICING ═══════════ */}
      <section id="precios" className="py-24 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <p className="text-sm font-bold text-pink-400 uppercase tracking-widest mb-4">Precios</p>
            <h2 className="font-display text-4xl md:text-5xl font-extrabold">Inversión <span className="text-gradient">transparente</span></h2>
            <p className="text-slate-400 mt-4">Sin sorpresas. Sin letras chicas. Sin contratos de permanencia.</p>
          </div>
          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {/* Básico */}
            <div className="glass rounded-2xl p-8 border border-white/10 hover:border-pink-500/20 transition">
              <h4 className="font-display text-2xl font-bold mb-1">Presencia Básica</h4>
              <p className="text-slate-400 text-sm mb-8">Ideal para comenzar</p>
              <div className="mb-1"><span className="text-5xl font-display font-extrabold">$300</span><span className="text-slate-400 ml-2">USD</span></div>
              <p className="text-slate-500 text-sm mb-8">+ $50 USD/mes mantenimiento</p>
              <div className="space-y-4 mb-8">
                {['Página web (5 secciones)','WhatsApp automático básico','Galería de imágenes','Formulario + botón WhatsApp','Responsive (móvil + desktop)','Soporte por email'].map((f,i) => (
                  <div key={i} className="flex items-center gap-3">
                    <CheckCircle className="w-5 h-5 text-slate-500 flex-shrink-0" />
                    <span className="text-sm text-slate-300">{f}</span>
                  </div>
                ))}
              </div>
              <button onClick={openWhatsApp} className="w-full py-4 border border-slate-600 text-white rounded-xl font-bold hover:border-pink-500 hover:bg-pink-500/10 transition">Consultar</button>
            </div>
            {/* Completo */}
            <div className="relative rounded-2xl p-8 bg-gradient-to-br from-pink-500/10 via-purple-500/5 to-blue-500/10 border border-pink-500/30">
              <div className="absolute -top-3 right-6 px-4 py-1.5 bg-gradient-to-r from-pink-500 to-blue-500 text-white text-xs font-bold rounded-full">Recomendado</div>
              <h4 className="font-display text-2xl font-bold mb-1">Presencia Completa</h4>
              <p className="text-slate-400 text-sm mb-8">Todo lo que necesitas</p>
              <div className="mb-1"><span className="text-5xl font-display font-extrabold">$500</span><span className="text-slate-400 ml-2">USD</span></div>
              <p className="text-slate-500 text-sm mb-8">+ $100 USD/mes mantenimiento</p>
              <div className="space-y-4 mb-8">
                {['Página web completa (10+ secciones)','WhatsApp bot avanzado con IA','Calendario de citas integrado','Dashboard de clientes','CRM básico + reportes','Soporte prioritario 24/7','Dominio incluido'].map((f,i) => (
                  <div key={i} className="flex items-center gap-3">
                    <CheckCircle className="w-5 h-5 text-pink-400 flex-shrink-0" />
                    <span className="text-sm text-white">{f}</span>
                  </div>
                ))}
              </div>
              <button onClick={openWhatsApp} className="w-full py-4 bg-gradient-to-r from-pink-500 via-purple-500 to-blue-500 text-white rounded-xl font-bold hover:shadow-xl hover:shadow-pink-500/30 transition animate-gradient">Quiero esto</button>
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════ FAQ ═══════════ */}
      <section id="faq" className="py-24 px-4 sm:px-6 lg:px-8 bg-slate-900/30">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-16">
            <p className="text-sm font-bold text-blue-400 uppercase tracking-widest mb-4">FAQ</p>
            <h2 className="font-display text-4xl md:text-5xl font-extrabold">Preguntas <span className="text-gradient">frecuentes</span></h2>
          </div>
          <div className="space-y-3">
            {faqs.map((faq,i) => (
              <div key={i} className="glass rounded-xl border border-white/5 overflow-hidden">
                <button onClick={()=>setOpenFaq(openFaq===i?null:i)} className="w-full px-6 py-5 flex justify-between items-center text-left hover:bg-white/5 transition">
                  <span className="font-semibold text-sm pr-4">{faq.q}</span>
                  {openFaq===i ? <ChevronUp className="w-5 h-5 text-pink-400 flex-shrink-0"/> : <ChevronDown className="w-5 h-5 text-slate-500 flex-shrink-0"/>}
                </button>
                {openFaq===i && (
                  <div className="px-6 pb-5 animate-up">
                    <p className="text-sm text-slate-400 leading-relaxed">{faq.a}</p>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════ CTA FINAL ═══════════ */}
      <section id="contacto" className="py-24 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
        <div className="absolute inset-0">
          <img src="https://images.unsplash.com/photo-1519389950473-47ba0277781c?w=1600&h=600&fit=crop" alt="" className="img-cover opacity-10" />
          <div className="absolute inset-0 bg-gradient-to-r from-pink-500/10 via-slate-950/80 to-blue-500/10"></div>
        </div>
        <div className="max-w-4xl mx-auto text-center relative z-10">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-green-500/30 bg-green-500/10 mb-8">
            <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
            <span className="text-sm text-green-300 font-medium">Respondemos en menos de 2 horas</span>
          </div>
          <h2 className="font-display text-5xl md:text-6xl font-extrabold mb-6">
            ¿Listo para <span className="text-gradient">crecer?</span>
          </h2>
          <p className="text-xl text-slate-300 mb-10 leading-relaxed max-w-2xl mx-auto">
            Agenda una consulta gratuita de 30 minutos. Sin compromiso. Te mostramos exactamente cómo transformar tu negocio.
          </p>
          <button onClick={openWhatsApp} className="px-10 py-5 bg-gradient-to-r from-pink-500 via-purple-500 to-blue-500 rounded-xl text-white text-lg font-bold flex items-center justify-center gap-3 mx-auto hover:shadow-2xl hover:shadow-pink-500/40 transition transform hover:scale-105 animate-gradient animate-glow">
            <MessageCircle className="w-6 h-6" />
            Habla con nosotros ahora
          </button>
        </div>
      </section>

      {/* ═══════════ FOOTER ═══════════ */}
      <footer className="border-t border-white/5 py-16 px-4 sm:px-6 lg:px-8 bg-slate-950">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-4 gap-12 mb-12">
            <div className="md:col-span-2">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 bg-gradient-to-br from-pink-500 to-blue-500 rounded-xl flex items-center justify-center">
                  <Play className="w-5 h-5 text-white fill-white" />
                </div>
                <h3 className="font-display text-lg text-white">A&D IA Digital</h3>
              </div>
              <p className="text-slate-400 text-sm leading-relaxed max-w-sm">Presencia digital + Automatización inteligente para pequeños negocios que quieren crecer sin complicaciones.</p>
            </div>
            <div>
              <h4 className="font-bold mb-4 text-sm uppercase tracking-wider text-slate-300">Servicios</h4>
              <ul className="space-y-3 text-sm text-slate-400">
                <li><a href="#servicios" className="hover:text-pink-400 transition">Páginas Web</a></li>
                <li><a href="#servicios" className="hover:text-pink-400 transition">WhatsApp Bot</a></li>
                <li><a href="#servicios" className="hover:text-pink-400 transition">Calendarios + CRM</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold mb-4 text-sm uppercase tracking-wider text-slate-300">Contacto</h4>
              <ul className="space-y-3 text-sm text-slate-400">
                <li><a href="https://wa.me/56978195832" className="hover:text-pink-400 transition flex items-center gap-2"><MessageCircle className="w-4 h-4"/> +56 9 7819 5832</a></li>
                <li className="flex items-center gap-2"><Globe className="w-4 h-4"/> adiadigital.com</li>
              </ul>
            </div>
          </div>
          <div className="border-t border-white/5 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-sm text-slate-500">© 2025 A&D IA Digital. Todos los derechos reservados.</p>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 bg-slate-800 rounded-lg flex items-center justify-center text-slate-400 hover:text-pink-400 hover:bg-slate-700 transition"><Instagram className="w-5 h-5"/></a>
              <a href="#" className="w-10 h-10 bg-slate-800 rounded-lg flex items-center justify-center text-slate-400 hover:text-blue-400 hover:bg-slate-700 transition"><Facebook className="w-5 h-5"/></a>
            </div>
          </div>
        </div>
      </footer>

      {/* WhatsApp flotante */}
      <button onClick={openWhatsApp} className="fixed bottom-6 right-6 z-50 w-14 h-14 bg-green-500 rounded-full flex items-center justify-center shadow-lg shadow-green-500/30 hover:shadow-green-500/50 hover:scale-110 transition">
        <MessageCircle className="w-7 h-7 text-white" />
      </button>
    </div>
  );
}