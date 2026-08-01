"use client";

import { motion } from "framer-motion";
import { FaInstagram, FaWhatsapp, FaMapMarkerAlt, FaPhone } from "react-icons/fa";

export default function Scene5({ back }: { back?: () => void }) {
  const softGlow = {
    color: "#FFFFFF",
    textShadow: "0 0 4px rgba(255, 255, 255, 0.5), 0 1px 3px rgba(0,0,0,0.8)",
  };

  const petals = Array.from({ length: 15 });

  return (
    <div className="relative min-h-screen w-full overflow-y-auto bg-[#1a0f14] flex flex-col items-center justify-start text-center px-3 py-6">
      
      {/* طبقة صورة الخلفية المباشرة */}
      <div 
        className="absolute inset-0 z-0 bg-cover bg-center bg-no-repeat opacity-45 pointer-events-none"
        style={{ backgroundImage: `url('/images/sakura.png')` }}
      />

      {/* طبقة التدرج الداكن لتوضيح النصوص */}
      <div className="absolute inset-0 z-0 bg-gradient-to-b from-[#1a0f14]/85 via-[#1a0f14]/70 to-[#1a0f14]/95 pointer-events-none" />

      {/* بتلات الورد المتساقطة */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden z-0">
        {petals.map((_, i) => (
          <motion.div
            key={i}
            className="absolute bg-pink-300/30 rounded-full blur-[1px]"
            style={{
              width: `${10 + (i * 2) % 14}px`,
              height: `${6 + (i * 2) % 8}px`,
              left: `${(i * 7) % 100}%`,
              top: `-20px`,
            }}
            animate={{
              y: ["0vh", "105vh"],
              x: [0, (i % 2 === 0 ? 25 : -25), 0],
              rotate: [0, 360],
              opacity: [0.7, 0.2, 0],
            }}
            transition={{
              duration: 6 + (i % 5),
              repeat: Infinity,
              delay: i * 0.3,
              ease: "easeInOut",
            }}
          />
        ))}
      </div>

      <div className="relative z-20 flex flex-col items-center w-full max-w-md mx-auto space-y-3 py-2">
        {back && (
          <motion.button
            onClick={back}
            className="self-start px-4 py-1.5 rounded-full bg-pink-950/90 border border-pink-400/70 text-white cursor-pointer shadow-md"
          >
            <span className="text-xs font-bold" style={{ fontFamily: "'Amiri', serif" }}>العودة / Retour</span>
          </motion.button>
        )}

        {/* إطار التواصل */}
        <div className="relative p-4 md:p-6 rounded-3xl border-2 border-pink-400/80 bg-[#2d1522]/95 shadow-[0_20px_60px_rgba(0,0,0,0.95)] w-full text-center space-y-4">
          <div className="text-[#FFF0F3] text-lg tracking-widest font-bold" style={softGlow}>❖</div>

          <div>
            <h3 className="text-xl md:text-2xl font-bold tracking-wide" style={{ ...softGlow, fontFamily: "'Amiri', serif" }}>
              معلومات التواصل
            </h3>
            <p className="text-[10px] md:text-xs tracking-wider opacity-90 font-bold mt-0.5" style={{ ...softGlow, fontFamily: "'Amiri', serif" }}>
              Informations de contact
            </p>
          </div>

          <div className="w-12 h-[2px] bg-pink-400/80 mx-auto" />

          <div className="space-y-3 w-full">
            {/* زر واتساب */}
            <a
              href="https://wa.me/"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-pink-950/80 p-3 rounded-2xl border border-pink-400/40 flex items-center justify-between shadow-inner hover:bg-pink-900 transition-all duration-300 group"
            >
              <div className="flex items-center gap-3">
                <span className="text-xl text-green-400 bg-green-950/50 p-2 rounded-xl border border-green-500/30">
                  <FaWhatsapp />
                </span>
                <div className="text-right">
                  <p className="text-xs md:text-sm font-bold" style={{ ...softGlow, fontFamily: "'Amiri', serif" }}>واتساب</p>
                  <p className="text-[10px] opacity-80" style={{ ...softGlow, fontFamily: "'Amiri', serif" }}>WhatsApp</p>
                </div>
              </div>
              <span className="text-xs text-pink-300 opacity-80 group-hover:opacity-100">تواصل ←</span>
            </a>

            {/* زر إنستغرام */}
            <a
              href="https://instagram.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-pink-950/80 p-3 rounded-2xl border border-pink-400/40 flex items-center justify-between shadow-inner hover:bg-pink-900 transition-all duration-300 group"
            >
              <div className="flex items-center gap-3">
                <span className="text-xl text-pink-400 bg-pink-950/50 p-2 rounded-xl border border-pink-500/30">
                  <FaInstagram />
                </span>
                <div className="text-right">
                  <p className="text-xs md:text-sm font-bold" style={{ ...softGlow, fontFamily: "'Amiri', serif" }}>إنستغرام</p>
                  <p className="text-[10px] opacity-80" style={{ ...softGlow, fontFamily: "'Amiri', serif" }}>Instagram</p>
                </div>
              </div>
              <span className="text-xs text-pink-300 opacity-80 group-hover:opacity-100">تابعنا ←</span>
            </a>

            {/* زر الاتصال الهاتفي */}
            <a
              href="tel:+213557034985"
              className="bg-pink-950/80 p-3 rounded-2xl border border-pink-400/40 flex items-center justify-between shadow-inner hover:bg-pink-900 transition-all duration-300 group"
            >
              <div className="flex items-center gap-3">
                <span className="text-xl text-blue-400 bg-blue-950/50 p-2 rounded-xl border border-blue-500/30">
                  <FaPhone />
                </span>
                <div className="text-right">
                  <p className="text-xs md:text-sm font-bold" style={{ ...softGlow, fontFamily: "'Amiri', serif" }}>اتصال هاتفي</p>
                  <p className="text-[10px] opacity-80" style={{ ...softGlow, fontFamily: "'Amiri', serif" }}>Téléphone</p>
                </div>
              </div>
              <span className="text-xs text-pink-300 opacity-80 group-hover:opacity-100">اتصل ←</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
