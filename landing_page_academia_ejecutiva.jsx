import React, { useState } from "react";
import { motion } from "framer-motion";
import { Check, GraduationCap, Clock, Laptop, FileText, Users, ArrowRight, Mail, Phone, MapPin, Shield, Star } from "lucide-react";

// Landing page para "Academia Ejecutiva"
// Single-file React component. Estilos con TailwindCSS.

const features = [
  {
    icon: <FileText className="w-6 h-6" />,
    title: "Gestión documental",
    desc: "Aprende a organizar, digitalizar y archivar como en una oficina real.",
  },
  {
    icon: <Laptop className="w-6 h-6" />,
    title: "Herramientas digitales",
    desc: "Word, Excel, Google Workspace y flujos en la nube listos para trabajar.",
  },
  {
    icon: <Users className="w-6 h-6" />,
    title: "Atención y comunicación",
    desc: "Redacción ejecutiva, protocolo y trato profesional al cliente.",
  },
  {
    icon: <Clock className="w-6 h-6" />,
    title: "Modalidad flexible",
    desc: "Presencial y virtual con clases grabadas y acceso 24/7.",
  },
];

const plans = [
  {
    name: "Starter",
    price: "S/ 290",
    period: "por curso",
    perks: [
      "Acceso a 1 módulo (4 semanas)",
      "Materiales descargables",
      "Certificado digital",
    ],
    highlight: false,
  },
  {
    name: "Profesional",
    price: "S/ 490",
    period: "por programa",
    perks: [
      "3 módulos + proyecto final",
      "Mentoría y bolsa laboral",
      "Clases grabadas 24/7",
    ],
    highlight: true,
  },
  {
    name: "Corporate",
    price: "A medida",
    period: "para empresas",
    perks: [
      "Capacitación in-house",
      "Contenido personalizado",
      "Reporte de progreso",
    ],
    highlight: false,
  },
];

const faqs = [
  {
    q: "¿Cuál es la duración de cada curso?",
    a: "Cada módulo dura 4 semanas, combinando clases en vivo, prácticas y contenido on-demand.",
  },
  {
    q: "¿Entregan certificado?",
    a: "Sí, entregamos certificado digital al aprobar los módulos y el proyecto final.",
  },
  {
    q: "¿Necesito experiencia previa?",
    a: "No. Tenemos rutas para principiantes y para quienes desean actualizarse.",
  },
  {
    q: "¿Cómo son las clases virtuales?",
    a: "Vía plataforma con grabaciones, foros de dudas y recursos descargables. También hay sesiones presenciales opcionales.",
  },
];

const courses = [
  {
    title: "Secretariado 4.0",
    tag: "Programa integral",
    desc: "De cero a asistente ejecutivo: gestión, ofimática, comunicación y protocolo.",
  },
  {
    title: "Excel para oficina",
    tag: "Módulo práctico",
    desc: "Fórmulas, tablas, reportes y automatización básica para la oficina.",
  },
  {
    title: "Redacción y atención al cliente",
    tag: "Comunicación",
    desc: "Correos, informes, trato profesional y manejo de situaciones.",
  },
];

function Stat({ number, label }) {
  return (
    <div className="text-center">
      <div className="text-3xl font-bold">{number}</div>
      <div className="text-sm text-gray-600">{label}</div>
    </div>
  );
}

function PlanCard({ plan }) {
  return (
    <div className={`rounded-2xl p-6 shadow-lg border ${
      plan.highlight ? "bg-white/60 backdrop-blur border-indigo-200 ring-2 ring-indigo-400" : "bg-white border-gray-100"
    }`}> 
      <div className="flex items-center gap-2">
        <Shield className="w-5 h-5" />
        <h3 className="text-lg font-semibold">{plan.name}</h3>
      </div>
      <div className="mt-4">
        <div className="text-3xl font-bold">{plan.price}</div>
        <div className="text-sm text-gray-600">{plan.period}</div>
      </div>
      <ul className="mt-4 space-y-2">
        {plan.perks.map((p, i) => (
          <li key={i} className="flex items-start gap-2 text-sm">
            <Check className="w-4 h-4 mt-0.5" /> {p}
          </li>
        ))}
      </ul>
      <a
        href="#contacto"
        className={`mt-6 inline-flex items-center justify-center w-full rounded-xl px-4 py-2 font-medium transition ${
          plan.highlight
            ? "bg-indigo-600 text-white hover:bg-indigo-700"
            : "bg-gray-900 text-white hover:bg-black"
        }`}
      >
        Quiero inscribirme <ArrowRight className="w-4 h-4 ml-2" />
      </a>
    </div>
  );
}

export default function AcademiaEjecutivaLanding() {
  const [openFaq, setOpenFaq] = useState(0);

  return (
    <div className="min-h-screen bg-gradient-to-b from-indigo-50 via-white to-white text-gray-900">
      {/* NAV */}
      <header className="sticky top-0 z-30 bg-white/80 backdrop-blur border-b border-gray-100">
        <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">
          <a href="#inicio" className="flex items-center gap-2 font-semibold">
            <GraduationCap className="w-6 h-6 text-indigo-600" /> Academia Ejecutiva
          </a>
          <nav className="hidden md:flex gap-6 text-sm">
            <a href="#programas" className="hover:text-indigo-600">Programas</a>
            <a href="#beneficios" className="hover:text-indigo-600">Beneficios</a>
            <a href="#precios" className="hover:text-indigo-600">Precios</a>
            <a href="#contacto" className="hover:text-indigo-600">Contacto</a>
          </nav>
          <a href="#contacto" className="hidden md:inline-flex items-center gap-2 rounded-xl bg-indigo-600 text-white px-4 py-2 text-sm font-medium hover:bg-indigo-700">
            Inscríbete
          </a>
        </div>
      </header>

      {/* HERO */}
      <section id="inicio" className="max-w-6xl mx-auto px-4 pt-12 pb-16 grid md:grid-cols-2 items-center gap-10">
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
          <span className="inline-flex items-center gap-2 text-xs bg-indigo-100 text-indigo-700 px-3 py-1 rounded-full">
            <Star className="w-3 h-3" /> Lanzamiento 2025 – Cupos limitados
          </span>
          <h1 className="mt-4 text-4xl md:text-5xl font-extrabold leading-tight">
            Formación secretarial <span className="text-indigo-600">moderna y práctica</span>
          </h1>
          <p className="mt-4 text-gray-700">
            Conviértete en Asistente Ejecutivo 4.0: domina gestión documental, ofimática, comunicación y protocolo con clases híbridas y certificación.
          </p>
          <div className="mt-6 flex flex-col sm:flex-row gap-3">
            <a href="#precios" className="inline-flex items-center justify-center rounded-xl bg-indigo-600 text-white px-5 py-3 font-medium hover:bg-indigo-700">
              Ver planes
            </a>
            <a href="#programas" className="inline-flex items-center justify-center rounded-xl border border-gray-300 px-5 py-3 font-medium hover:bg-gray-50">
              Explorar programas
            </a>
          </div>
          <div className="mt-8 grid grid-cols-3 gap-4">
            <Stat number="+120h" label="Prácticas guiadas" />
            <Stat number="24/7" label="Clases grabadas" />
            <Stat number="Cert." label="Digital válida" />
          </div>
        </motion.div>
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }} className="md:pl-10">
          <div className="relative">
            <div className="absolute -inset-2 bg-gradient-to-tr from-indigo-200 via-purple-200 to-pink-200 blur-2xl rounded-3xl opacity-60" />
            <div className="relative rounded-3xl bg-white shadow-2xl p-6 border border-indigo-100">
              <div className="flex items-center gap-3 mb-4">
                <div className="p-2 rounded-xl bg-indigo-50 text-indigo-700"><Laptop className="w-5 h-5" /></div>
                <div>
                  <p className="text-xs text-gray-500">Aula Virtual</p>
                  <p className="text-sm font-semibold">Panel del estudiante</p>
                </div>
              </div>
              <ul className="space-y-3 text-sm">
                <li className="flex items-center gap-2"><Check className="w-4 h-4" /> Clases en vivo y grabadas</li>
                <li className="flex items-center gap-2"><Check className="w-4 h-4" /> Recursos descargables (PDF, plantillas)</li>
                <li className="flex items-center gap-2"><Check className="w-4 h-4" /> Foros y resolución de dudas</li>
                <li className="flex items-center gap-2"><Check className="w-4 h-4" /> Seguimiento y mentoría</li>
              </ul>
            </div>
          </div>
        </motion.div>
      </section>

      {/* BENEFICIOS */}
      <section id="beneficios" className="max-w-6xl mx-auto px-4 py-12">
        <h2 className="text-2xl md:text-3xl font-bold">Lo que te llevas</h2>
        <p className="text-gray-700 mt-2">Un plan diseñado con el mercado laboral en mente: aprende haciendo.</p>
        <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-6 mt-8">
          {features.map((f, i) => (
            <div key={i} className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
              <div className="p-2 inline-flex rounded-xl bg-indigo-50 text-indigo-700">{f.icon}</div>
              <h3 className="mt-3 font-semibold">{f.title}</h3>
              <p className="text-sm text-gray-600 mt-1">{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* PROGRAMAS */}
      <section id="programas" className="max-w-6xl mx-auto px-4 py-12">
        <h2 className="text-2xl md:text-3xl font-bold">Programas y cursos</h2>
        <div className="grid md:grid-cols-3 gap-6 mt-6">
          {courses.map((c, i) => (
            <div key={i} className="rounded-2xl p-6 bg-white border border-gray-100 shadow-sm">
              <span className="text-xs bg-emerald-50 text-emerald-700 px-2 py-1 rounded-full">{c.tag}</span>
              <h3 className="mt-3 text-lg font-semibold">{c.title}</h3>
              <p className="text-sm text-gray-600 mt-1">{c.desc}</p>
              <a href="#contacto" className="mt-4 inline-flex items-center gap-2 text-indigo-600 hover:text-indigo-700 font-medium">
                Solicitar temario <ArrowRight className="w-4 h-4" />
              </a>
            </div>
          ))}
        </div>
      </section>

      {/* TESTIMONIOS SIMPLES */}
      <section className="max-w-6xl mx-auto px-4 py-12">
        <div className="rounded-3xl bg-gradient-to-r from-indigo-600 to-violet-600 text-white p-8">
          <h2 className="text-2xl md:text-3xl font-bold">Historias de éxito</h2>
          <div className="grid md:grid-cols-3 gap-6 mt-6">
            {[1,2,3].map((i) => (
              <div key={i} className="bg-white/10 rounded-2xl p-5">
                <p className="text-sm">“Gracias a la Academia Ejecutiva conseguí mi primer empleo administrativo en 2 meses. Las prácticas reales marcaron la diferencia.”</p>
                <div className="mt-3 text-xs opacity-90">Egresada del Programa Secretariado 4.0</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PRECIOS */}
      <section id="precios" className="max-w-6xl mx-auto px-4 py-12">
        <h2 className="text-2xl md:text-3xl font-bold">Planes y precios</h2>
        <p className="text-gray-700 mt-2">Elige el plan que se ajuste a tus metas. Becas y facilidades disponibles.</p>
        <div className="grid md:grid-cols-3 gap-6 mt-8">
          {plans.map((plan, i) => (
            <PlanCard key={i} plan={plan} />
          ))}
        </div>
      </section>

      {/* FAQ */}
      <section className="max-w-6xl mx-auto px-4 py-12">
        <h2 className="text-2xl md:text-3xl font-bold">Preguntas frecuentes</h2>
        <div className="mt-6 divide-y rounded-2xl border border-gray-100 bg-white">
          {faqs.map((f, i) => (
            <div key={i} className="p-5">
              <button
                onClick={() => setOpenFaq(openFaq === i ? -1 : i)}
                className="w-full flex items-center justify-between text-left"
              >
                <span className="font-medium">{f.q}</span>
                <ArrowRight className={`w-4 h-4 transition-transform ${openFaq === i ? "rotate-90" : ""}`} />
              </button>
              {openFaq === i && (
                <p className="mt-3 text-sm text-gray-600">{f.a}</p>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* CONTACTO */}
      <section id="contacto" className="max-w-6xl mx-auto px-4 py-12">
        <div className="grid md:grid-cols-2 gap-8 items-start">
          <div>
            <h2 className="text-2xl md:text-3xl font-bold">Contáctanos e inscríbete</h2>
            <p className="text-gray-700 mt-2">Cuéntanos tu objetivo y te recomendamos la ruta ideal.</p>
            <div className="mt-6 space-y-3 text-sm">
              <div className="flex items-center gap-2"><Mail className="w-4 h-4" /> academia.ejecutiva@correo.com</div>
              <div className="flex items-center gap-2"><Phone className="w-4 h-4" /> +51 999 999 999 (WhatsApp)</div>
              <div className="flex items-center gap-2"><MapPin className="w-4 h-4" /> Lima, Perú · Modalidad híbrida</div>
            </div>
          </div>
          <form onSubmit={(e) => e.preventDefault()} className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm">
            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <label className="text-xs text-gray-600">Nombres</label>
                <input className="mt-1 w-full rounded-xl border border-gray-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500" placeholder="Tu nombre" />
              </div>
              <div>
                <label className="text-xs text-gray-600">Apellidos</label>
                <input className="mt-1 w-full rounded-xl border border-gray-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500" placeholder="Tus apellidos" />
              </div>
              <div className="sm:col-span-2">
                <label className="text-xs text-gray-600">Correo</label>
                <input type="email" className="mt-1 w-full rounded-xl border border-gray-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500" placeholder="correo@ejemplo.com" />
              </div>
              <div className="sm:col-span-2">
                <label className="text-xs text-gray-600">Mensaje</label>
                <textarea className="mt-1 w-full rounded-xl border border-gray-300 px-3 py-2 h-28 focus:outline-none focus:ring-2 focus:ring-indigo-500" placeholder="¿Qué curso te interesa?" />
              </div>
            </div>
            <a href="mailto:academia.ejecutiva@correo.com" className="mt-4 inline-flex items-center gap-2 rounded-xl bg-indigo-600 text-white px-5 py-3 font-medium hover:bg-indigo-700">
              Enviar consulta <ArrowRight className="w-4 h-4" />
            </a>
          </form>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-gray-100">
        <div className="max-w-6xl mx-auto px-4 py-8 text-sm text-gray-600 flex flex-col md:flex-row md:items-center md:justify-between gap-3">
          <div className="flex items-center gap-2 text-gray-800 font-medium">
            <GraduationCap className="w-4 h-4 text-indigo-600" /> Academia Ejecutiva
          </div>
          <div className="opacity-80">© {new Date().getFullYear()} Academia Ejecutiva. Todos los derechos reservados.</div>
        </div>
      </footer>
    </div>
  );
}
