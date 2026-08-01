"use client";

import { motion } from "framer-motion";
import { useEffect, useState } from "react";

interface Petal {
  id: number;
  startX: number;
  delay: number;
  duration: number;
  size: number;
  rotate: number;
}

export default function Scene1({
  next,
}: {
  next: () => void;
  back?: () => void;
}) {
  const [petals, setPetals] = useState<Petal[]>([]);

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
  }, []);

  return (
    <div className="relative h-screen w-full overflow-hidden flex flex-col items-center justify-center text-center px-6 bg-[#1a0f14]">
      
      {/* استيراد الخطوط */}
      <style jsx global>{`
        @import url('https://fonts.googleapis.com/css2?family=Cinzel:wght@500;700&family=Amiri:wght@400;700&display=swap');
      `}</style>

      {/* 🖼️ صورة الخلفية */}
      <img 
        src="/images/sakura.png" 
        alt="" 
        className="absolute inset-0 w-full h-full object-cover z-0 pointer-events-none opacity-90"
      />

      {/* 🌸 حركة تساقط وتطاير بتلات الساكورا */}
      <div className="absolute inset-0 z-15 pointer-events-none overflow-hidden">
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

      {/* تدرج هادئ */}
      <div
        className="absolute inset-0 pointer-events-none z-10"
        style={{
          background: `
            linear-gradient(
              180deg,
              rgba(50, 20, 35, 0.35) 0%,
              rgba(20, 10, 15, 0.2) 40%,
              rgba(50, 20, 35, 0.45) 100%
            )
          `,
        }}
      />

      {/* Basmala */}
      <motion.div
        initial={{ opacity: 0, filter: "blur(8px)" }}
        animate={{ 
          opacity: [0, 1, 1, 0], 
          filter: ["blur(8px)", "blur(0px)", "blur(0px)", "blur(8px)"] 
        }}
        transition={{
          delay: 0.8,
          duration: 2.5,
          times: [0, 0.2, 0.8, 1],
          ease: "easeInOut",
        }}
        className="absolute inset-0 z-20 flex items-center justify-center pointer-events-none"
      >
        <h2
          className="text-center text-3xl md:text-5xl text-[#FFFFFF]"
          style={{
            fontFamily: "'Amiri', serif",
            lineHeight: 2,
            textShadow: "0 2px 15px rgba(0,0,0,0.6), 0 0 25px rgba(255, 192, 203, 0.6)",
          }}
        >
          ﷽
          <br />
          بسم الله الرحمن الرحيم
        </h2>
      </motion.div>

      {/* Hamdallah */}
      <div className="absolute top-8 md:top-12 left-1/2 -translate-x-1/2 w-[90%] text-center z-20 pointer-events-none">
        <h3
          className="text-center text-xl md:text-3xl font-bold text-[#FFFFFF]"
          style={{
            fontFamily: "'Amiri', serif",
            lineHeight: 1.8,
            textShadow: "0 2px 10px rgba(0,0,0,0.8), 0 0 20px rgba(255, 182, 193, 0.5)",
          }}
        >
          الحمد لله الذي بنعمته تتم الصالحات
        </h3>
      </div>

      {/* Quote */}
      <motion.div
        initial={{ opacity: 0, filter: "blur(8px)" }}
        animate={{ 
          opacity: [0, 1, 1, 0], 
          filter: ["blur(8px)", "blur(0px)", "blur(0px)", "blur(8px)"] 
        }}
        transition={{
          delay: 3.8,
          duration: 4.8,
          times: [0, 0.15, 0.85, 1],
          ease: "easeInOut",
        }}
        className="absolute inset-0 z-20 flex items-center justify-center pointer-events-none"
      >
        <p
          className="text-[#FFFFFF] text-2xl md:text-4xl text-center leading-relaxed px-4 font-normal"
          style={{
            fontFamily: "'Amiri', serif",
            textShadow: "0 2px 15px rgba(0,0,0,0.8), 0 0 20px rgba(255, 182, 193, 0.4)",
          }}
        >
          وفي يومٍ كُتب لنا أن نكون معًا، 
          <br />
          بدأ أجمل فصلٍ في حياتنا.
        </p>
      </motion.div>

      {/* Couple Names */}
      <div className="absolute inset-0 z-30 flex flex-col items-center justify-center pointer-events-none">
        <div
          className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[380px] h-[380px] rounded-full blur-3xl opacity-30"
          style={{
            background: "radial-gradient(circle, rgba(255, 182, 193, 0.6) 0%, rgba(255, 105, 180, 0) 70%)",
          }}
        />

        <motion.h1
          initial={{ opacity: 0, scale: 0.95, filter: "blur(10px)" }}
          animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
          transition={{ delay: 9.2, duration: 2.2, ease: "easeOut" }}
          className="text-4xl md:text-6xl font-bold tracking-[0.2em] text-[#FFFFFF]"
          style={{
            fontFamily: "'Cinzel', serif",
            textShadow: "0 2px 15px rgba(0,0,0,0.8), 0 0 30px rgba(255, 182, 193, 0.6)",
          }}
        >
          MOHAMED
        </motion.h1>

        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 10.2, duration: 1.0 }}
          className="text-2xl md:text-4xl font-light tracking-widest my-2 text-[#FFD1DC]"
          style={{
            fontFamily: "'Cinzel', serif",
            textShadow: "0 2px 10px rgba(0,0,0,0.8)",
          }}
        >
          &
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, scale: 0.95, filter: "blur(10px)" }}
          animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
          transition={{ delay: 11.0, duration: 2.2, ease: "easeOut" }}
          className="text-5xl md:text-7xl font-bold tracking-[0.2em] text-[#FFFFFF]"
          style={{
            fontFamily: "'Cinzel', serif",
            textShadow: "0 2px 15px rgba(0,0,0,0.8), 0 0 30px rgba(255, 182, 193, 0.6)",
          }}
        >
          LINA 
        </motion.h1>
      </div>

      {/* Fixed Button Frame */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 12.2, duration: 1.2 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 z-40 text-center pointer-events-auto"
      >
    <button
  onClick={next}
  className="inline-flex flex-col items-center px-7 py-2.5 rounded-full cursor-pointer transition-all duration-300 hover:scale-105 active:scale-95 bg-pink-900/80 backdrop-blur-md border border-pink-300/80 shadow-[0_0_25px_rgba(255,105,180,0.5)] hover:shadow-[0_0_35px_rgba(255,105,180,0.8)]"
>
  <span className="text-sm md:text-base tracking-wider text-[#FFFFFF] font-medium" style={{ textShadow: "0 1px 6px rgba(0,0,0,0.8)" }}>
    اكتشف الدعوة
  </span>
  <span className="text-[10px] tracking-widest text-pink-100 uppercase font-semibold mt-0.5" style={{ textShadow: "0 1px 4px rgba(0,0,0,0.8)", fontFamily: "'Cinzel', serif" }}>
    Découvrez l'invitation
  </span>
</button>
   </motion.div>
    </div>
  );
}

