"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";

interface Petal {
  id: number;
  startX: number;
  delay: number;
  duration: number;
  size: number;
  rotate: number;
}

export default function Scene3({ 
  next,
  back 
}: { 
  next?: () => void; 
  back?: () => void; 
}) {
  const [petals, setPetals] = useState<Petal[]>([]);
  const [timeLeft, setTimeLeft] = useState({
    months: 0,
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
  });

  useEffect(() => {
    const PETALS_COUNT = 15;
    const generatedPetals = Array.from({ length: PETALS_COUNT }).map((_, i) => ({
      id: i,
      startX: Math.random() * 100,
      delay: Math.random() * 5,
      duration: 6 + Math.random() * 6,
      size: 12 + Math.random() * 14,
      rotate: Math.random() * 360,
    }));
    setPetals(generatedPetals);

    const targetTime = new Date("2026-09-01T16:00:00").getTime();

    const updateCountdown = () => {
      const now = new Date().getTime();
      const difference = targetTime - now;

      if (difference > 0) {
        const seconds = Math.floor((difference / 1000) % 60);
        const minutes = Math.floor((difference / 1000 / 60) % 60);
        const hours = Math.floor((difference / (1000 * 60 * 60)) % 24);
        const daysTotal = Math.floor(difference / (1000 * 60 * 60 * 24));
        
        const months = Math.floor(daysTotal / 30);
        const days = daysTotal % 30;

        setTimeLeft({ months, days, hours, minutes, seconds });
      }
    };

    updateCountdown();
    const interval = setInterval(updateCountdown, 1000);
    return () => clearInterval(interval);
  }, []);

  const lunarGlow = {
    color: "#FFFFFF",
    textShadow: "0 0 10px rgba(255, 255, 255, 0.9), 0 0 20px rgba(255, 255, 255, 0.6), 0 2px 8px rgba(0,0,0,0.9)",
  };

  return (
    <div className="relative min-h-screen overflow-y-auto bg-[#1a0f14] flex flex-col items-center justify-start text-center px-3 py-4">
      
      <style jsx global>{`
        @import url('https://fonts.googleapis.com/css2?family=Amiri:wght@400;700&display=swap');
      `}</style>

      <img 
        src="/images/sakura.png" 
        alt="" 
        className="absolute inset-0 w-full h-full object-cover z-0 pointer-events-none opacity-90 fixed"
      />

      <div className="absolute inset-0 z-15 pointer-events-none overflow-hidden fixed">
        {petals.map((petal) => (
          <motion.div
            key={petal.id}
            initial={{
              top: "-5%",
              left: `${petal.startX}%`,
              opacity: 0,
              rotate: petal.rotate,
            }}
            animate={{
              top: "105%",
              left: `${petal.startX + (Math.sin(petal.id) * 15)}%`,
              opacity: [0, 0.8, 0.8, 0],
              rotate: petal.rotate + 360,
            }}
            transition={{
              duration: petal.duration,
              repeat: Infinity,
              delay: petal.delay,
              ease: "linear",
            }}
            style={{
              position: "absolute",
              width: `${petal.size}px`,
              height: `${petal.size * 1.2}px`,
              backgroundColor: "#FFB7C5",
              borderRadius: "50% 0% 50% 50%",
              boxShadow: "0 0 10px rgba(255, 183, 197, 0.6)",
              filter: "blur(0.5px)",
            }}
          />
        ))}
      </div>

      <div
        className="absolute inset-0 pointer-events-none z-10 fixed"
        style={{
          background: `
            linear-gradient(
              180deg,
              rgba(50, 20, 35, 0.5) 0%,
              rgba(20, 10, 15, 0.4) 40%,
              rgba(50, 20, 35, 0.6) 100%
            )
          `,
        }}
      />

      <div className="relative z-20 flex flex-col items-center w-full max-w-md mx-auto space-y-2 py-2">
        
        {back && (
          <motion.button
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.5 }}
            onClick={back}
            className="self-start px-4 py-1.5 rounded-full bg-pink-950/90 border border-pink-400 text-[#FFFFFF] shadow-[0_4px_20px_rgba(255,105,180,0.5)] flex items-center gap-2 cursor-pointer transition-all duration-300 hover:scale-105 active:scale-95"
          >
            <span className="text-base font-bold" style={lunarGlow}>↑</span>
            <span className="text-xs tracking-widest font-bold" style={{ ...lunarGlow, fontFamily: "'Amiri', serif" }}>
              العودة / Retour
            </span>
          </motion.button>
        )}

        <motion.div
          initial={{ opacity: 0, scale: 0.95, filter: "blur(10px)" }}
          animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
          transition={{ duration: 1.2, ease: "easeOut" }}
          className="relative p-4 md:p-6 rounded-3xl border-2 border-pink-400/80 bg-[#2d1522]/95 shadow-[0_20px_60px_rgba(0,0,0,0.95)] w-full text-center space-y-3"
        >
          <div className="text-[#FFF0F3] text-lg tracking-widest font-bold" style={lunarGlow}>❖</div>

          <div>
            <h3 className="text-xl md:text-2xl font-bold tracking-wide" style={{ ...lunarGlow, fontFamily: "'Amiri', serif" }}>
              تفاصيل الحفل / Détails de la Cérémonie
            </h3>
          </div>

          <div className="w-12 h-[2px] bg-pink-400 mx-auto" />

          <div className="bg-pink-950/80 p-2.5 rounded-2xl border border-pink-400/60 shadow-inner">
            <p className="text-[11px] md:text-xs mb-1 tracking-wider font-bold" style={{ ...lunarGlow, fontFamily: "'Amiri', serif" }}>
              الوقت المتبقي حتى 1 سبتمبر / Temps restant jusqu'au 1 septembre
            </p>
            <div dir="ltr" className="flex justify-center items-center gap-1.5 text-xs md:text-sm font-bold" style={{ ...lunarGlow, fontFamily: "'Amiri', serif" }}>
              <span>{timeLeft.months} mois .</span>
              <span>{timeLeft.days} jr .</span>
              <span>{timeLeft.hours} h .</span>
              <span>{timeLeft.minutes} min .</span>
              <span>{timeLeft.seconds} s</span>
            </div>
          </div>

          <div className="space-y-0.5">
            <p className="text-sm md:text-base font-bold" style={{ ...lunarGlow, fontFamily: "'Amiri', serif" }}>
              الثلاثاء، 1 سبتمبر 2026 — 16h.00
            </p>
            <p className="text-[11px] md:text-xs tracking-wider font-bold" style={{ ...lunarGlow, fontFamily: "'Amiri', serif" }}>
              Mardi, 1 Septembre 2026 à 16h.00
            </p>
          </div>

          <div className="space-y-0.5 bg-pink-950/60 p-2.5 rounded-2xl border border-pink-400/50 shadow-inner">
            <p className="text-xs md:text-sm font-bold" style={{ ...lunarGlow, fontFamily: "'Amiri', serif" }}>
              قاعة الحفلات "الأميرة" / Salle des Fêtes "L'Amira"
            </p>
            <p className="text-[11px] font-bold" style={{ ...lunarGlow, fontFamily: "'Amiri', serif" }}>
              الجزائر العاصمة / Alger
            </p>
          </div>

          <a
            href="https://maps.google.com"
            target="_blank"
            rel="noopener noreferrer"
            className="w-full p-2.5 rounded-2xl bg-pink-950/80 hover:bg-pink-900 border border-pink-400/70 text-center block transition-all duration-300 shadow-inner cursor-pointer"
            style={{ ...lunarGlow, fontFamily: "'Amiri', serif" }}
          >
            <p className="text-xs md:text-sm font-bold">
              📍 فتح الموقع على الخريطة / Ouvrir sur Google Maps
            </p>
          </a>

          {next && (
            <button
              onClick={next}
              className="w-full p-2.5 rounded-2xl bg-pink-950/90 hover:bg-pink-900 border border-pink-400 text-center cursor-pointer transition-all duration-300 shadow-inner"
              style={{ ...lunarGlow, fontFamily: "'Amiri', serif" }}
            >
              <p className="text-xs md:text-sm font-bold tracking-wider">
                من فضلكم يرجى قراءة القواعد المذكورة <br />
                <span className="text-[10px] opacity-90 font-normal">Veuillez lire les règles mentionnées ↓</span>
              </p>
            </button>
          )}

        </motion.div>

      </div>

    </div>
  );
}
