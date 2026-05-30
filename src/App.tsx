import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import "./index.css";

const phoneNumber = "212696326416";
const emailUrl = "mailto:cours.si.skri@gmail.com";
const mapsUrl =
  "https://www.google.com/maps?q=Près de Libraire Al Menzah, Sidi Allal Al Bahraoui";

const whatsappMessage =
  "Bonjour NGS, je souhaite avoir plus d'informations";

function openWhatsApp() {
  const encodedMessage = encodeURIComponent(whatsappMessage);

  const appUrl = `whatsapp://send?phone=${phoneNumber}&text=${encodedMessage}`;
  const webUrl = `https://wa.me/${phoneNumber}?text=${encodedMessage}`;

  window.location.href = appUrl;

  setTimeout(() => {
    window.location.href = webUrl;
  }, 800);
}

export default function App() {
  return (
    <div className="min-h-screen bg-[#f8f9fa] text-[#001e40] overflow-x-hidden">
      <Navbar />
      <Hero />
      <Features />
      <CTA />
      <Footer />
    </div>
  );
}

function Navbar() {
  const [contactOpen, setContactOpen] = useState(false);
  const [comingSoon, setComingSoon] = useState("");

  const showComingSoon = (name: string) => {
    setComingSoon(name);
    setTimeout(() => setComingSoon(""), 2200);
  };

  return (
    <>
      <nav className="sticky top-0 z-50 bg-white/90 backdrop-blur-xl border-b border-slate-200 shadow-sm">
        <div className="max-w-7xl mx-auto px-6 md:px-16 h-20 flex items-center justify-between">
          <a href="#" className="text-3xl font-black tracking-tight">
            NGS
          </a>

          <div className="hidden md:flex items-center gap-9 text-sm font-semibold">
            <a
              className="text-[#735c00] border-b-2 border-[#735c00]"
              href="#programme"
            >
              Courses
            </a>

            {["Workshops", "Camps", "Competitions"].map((item) => (
              <button
                key={item}
                onClick={() => showComingSoon(item)}
                className="hover:text-[#735c00] transition"
              >
                {item}
              </button>
            ))}
          </div>

          <div className="relative">
            <button
              onClick={() => setContactOpen(!contactOpen)}
              className="bg-[#001e40] text-white px-5 py-3 rounded-xl text-sm font-bold hover:bg-[#003366] transition"
            >
              Contactez-nous
            </button>

            <AnimatePresence>
              {contactOpen && (
                <motion.div
                  initial={{ opacity: 0, y: -10, scale: 0.96 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -10, scale: 0.96 }}
                  className="absolute right-0 mt-3 w-72 bg-white border border-slate-200 rounded-2xl shadow-2xl overflow-hidden"
                >
                  <button
                    onClick={openWhatsApp}
                    className="w-full text-left block px-5 py-4 hover:bg-[#fff7d6] font-semibold"
                  >
                    WhatsApp — 06 96 32 64 16
                  </button>

                  <a
                    href={emailUrl}
                    className="block px-5 py-4 hover:bg-[#fff7d6] font-semibold border-t"
                  >
                    Email — cours.si.skri@gmail.com
                  </a>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </nav>

      <AnimatePresence>
        {comingSoon && (
          <motion.div
            initial={{ opacity: 0, y: -30, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -30, scale: 0.95 }}
            className="fixed top-24 left-1/2 -translate-x-1/2 z-[100] bg-[#001e40] text-white px-8 py-4 rounded-2xl shadow-2xl border border-[#fed65b]/40"
          >
            <span className="text-[#fed65b] font-black">{comingSoon}</span>{" "}
            arrive bientôt
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

function Hero() {
  return (
    <section className="relative min-h-[82vh] flex items-center overflow-hidden border-b-4 border-[#fed65b] bg-[#001e40]">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,#fed65b22,transparent_30%),radial-gradient(circle_at_80%_40%,#ffffff18,transparent_25%)]" />

      <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-16 grid md:grid-cols-2 gap-14 items-center">
        <motion.div
          initial={{ opacity: 0, x: -35 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center md:text-left"
        >
          <p className="text-[#fed65b] uppercase tracking-[0.25em] text-xs font-bold mb-5">
            Next Generation School
          </p>

          <h1 className="text-4xl md:text-6xl font-black text-white leading-tight mb-6">
            NGS: L'école de Robotique
            <span className="text-[#fed65b] block">pour tous les âges</span>
          </h1>

          <p className="text-white/85 text-xl font-semibold mb-8 max-w-xl">
            De la curiosité à la création, nous construisons le futur.
          </p>

          <a
            href="#programme"
            className="inline-flex border-2 border-white text-white px-8 py-4 rounded-xl font-bold hover:bg-white/10 transition"
          >
            Découvrir le Programme
          </a>
        </motion.div>

        <RobotVisual />
      </div>
    </section>
  );
}

function RobotVisual() {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.8, rotate: -8 }}
      animate={{ opacity: 1, scale: 1, rotate: 0 }}
      transition={{ duration: 0.9 }}
      className="hidden md:flex justify-center"
    >
      <motion.div
        whileHover={{ scale: 1.05, rotate: 2 }}
        className="relative w-[340px] h-[340px] rounded-[2rem] border-4 border-[#fed65b] bg-white/5 backdrop-blur-xl shadow-2xl flex items-center justify-center overflow-hidden"
      >
        <div className="absolute inset-0 robot-grid opacity-30" />
        <div className="absolute w-72 h-72 rounded-full border border-[#fed65b]/30 robot-orbit" />
        <div className="absolute w-52 h-52 rounded-full border border-white/20 robot-orbit-reverse" />

        <div className="robot-core">
          <div className="robot-head">
            <span />
            <span />
          </div>
          <div className="robot-body">
            <div />
            <div />
            <div />
          </div>
        </div>

        <div className="absolute bottom-5 text-white/80 text-xs tracking-[0.35em]">
          ROBOTICS LAB
        </div>
      </motion.div>
    </motion.div>
  );
}

function Features() {
  const features = [
    {
      n: "01",
      title: "Parcours adaptés",
      text: "Des programmes pour enfants, adolescents et adultes avec une progression simple et motivante.",
    },
    {
      n: "02",
      title: "Ateliers réels",
      text: "Les élèves manipulent, testent, construisent et corrigent leurs robots étape par étape.",
      dark: true,
    },
    {
      n: "03",
      title: "Pensée logique",
      text: "Chaque séance développe l’analyse, la créativité, la résolution de problèmes et l’autonomie.",
    },
    {
      n: "04",
      title: "Culture d’innovation",
      text: "NGS prépare les apprenants à comprendre la technologie et créer leurs propres solutions.",
    },
  ];

  return (
    <section id="programme" className="py-24 px-6 md:px-16 pattern-bg">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <p className="text-[#735c00] uppercase tracking-[0.25em] text-xs font-bold mb-3">
            Notre différence
          </p>
          <h2 className="text-3xl md:text-5xl font-black">
            Pourquoi choisir NGS ?
          </h2>
          <div className="w-24 h-1 bg-[#735c00] mx-auto mt-6" />
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          {features.map((f, index) => (
            <motion.div
              key={f.title}
              initial={{ opacity: 0, y: 35 }}
              whileInView={{ opacity: 1, y: 0 }}
              whileHover={{ y: -10 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.08 }}
              className={`rounded-[2rem] p-8 min-h-[340px] border transition ${
                f.dark
                  ? "bg-[#001e40] text-white border-[#001e40]"
                  : "bg-white text-[#001e40] border-slate-200"
              }`}
            >
              <div
                className={`text-sm font-black tracking-widest mb-12 ${
                  f.dark ? "text-[#fed65b]" : "text-[#735c00]"
                }`}
              >
                {f.n}
              </div>

              <h3 className="text-2xl font-black mb-5">{f.title}</h3>
              <p className={f.dark ? "text-white/75" : "text-slate-600"}>
                {f.text}
              </p>

              <div
                className={`mt-10 h-1 w-16 rounded-full ${
                  f.dark ? "bg-[#fed65b]" : "bg-[#001e40]"
                }`}
              />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function CTA() {
  const [contactOpen, setContactOpen] = useState(false);

  return (
    <section className="py-16 px-6 md:px-16 bg-slate-100">
      <div className="max-w-7xl mx-auto bg-[#001e40] rounded-[2rem] border border-[#fed65b]/30 p-8 md:p-12 flex flex-col md:flex-row items-center justify-between gap-8">
        <div>
          <h3 className="text-2xl md:text-3xl font-black text-[#fed65b] mb-4">
            Inscriptions Ouvertes !
          </h3>
          <p className="text-white/85">Cours • Ateliers • Stages • Compétitions</p>
        </div>

        <div className="relative">
          <button
            onClick={() => setContactOpen(!contactOpen)}
            className="bg-[#fed65b] text-[#241a00] px-8 py-4 rounded-xl font-black hover:bg-[#ffe088] transition"
          >
            Contactez-nous
          </button>

          <AnimatePresence>
            {contactOpen && (
              <motion.div
                initial={{ opacity: 0, y: 10, scale: 0.96 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 10, scale: 0.96 }}
                className="absolute right-0 bottom-16 w-72 bg-white border border-slate-200 rounded-2xl shadow-2xl overflow-hidden"
              >
                <button
                  onClick={openWhatsApp}
                  className="w-full text-left block px-5 py-4 hover:bg-[#fff7d6] font-semibold text-[#001e40]"
                >
                  WhatsApp — 06 96 32 64 16
                </button>

                <a
                  href={emailUrl}
                  className="block px-5 py-4 hover:bg-[#fff7d6] font-semibold border-t text-[#001e40]"
                >
                  Email — cours.si.skri@gmail.com
                </a>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="bg-[#001e40] text-white py-10 px-6 md:px-16">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-10 text-center md:text-left">
        <div>
          <h2 className="text-3xl font-black text-[#fed65b] mb-4">NGS</h2>
          <p className="text-white/75">Apprendre aujourd’hui, innover demain.</p>
        </div>

        <div className="space-y-3">
          <a href={mapsUrl} target="_blank" className="block hover:text-[#fed65b]">
            Près de Libraire Al Menzah, Sidi Allal Al Bahraoui
          </a>

          <button
            onClick={openWhatsApp}
            className="block mx-auto md:mx-0 hover:text-[#fed65b]"
          >
            06 96 32 64 16
          </button>

          <a href={emailUrl} className="block hover:text-[#fed65b]">
            cours.si.skri@gmail.com
          </a>
        </div>

        <div className="md:text-right flex items-end justify-center md:justify-end">
          <p className="text-white/50 text-sm">
            © 2024 Next Generation School. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}