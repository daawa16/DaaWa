"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

const cinematicPhrases = [
  {
    part1: "لم يكن اللقاء صدفة...",
    part2: "بل كان وعدًا كتبه الله قبل أن نلتقي.",
  },
  {
    part1: "ومع كل دعاء...",
    part2: "كان القدر يقترب بنا خطوة.",
  },
  {
    part1: "حتى جاء اليوم...",
    part2: "الذي أصبحت فيه أنتِ قدري.",
  },
  {
    part1: "واليوم...",
    part2: "ندعوكم لتشهدوا بداية فصلٍ جديد من حكايتنا.",
  },
];

interface Petal {
  id: number;
  startX: number;
  delay: number;
  duration: number;
  size: number;
  rotate: number;
}

export default function Scene2({ 
  next, 
  back,
  initialShowCard = false, 
}: { 
  next?: () => void; 
  back?: () => void;
  initialShowCard?: boolean;
}) {
  // إذا كانت initialShowCard صحيحة (عند العودة من المشهد 3)، نبدأ مباشرة بعرض البطاقة (الخطوة الأخيرة + 1)
  const [currentStep, setCurrentStep] = useState(initialShowCard ? cinematicPhrases.length : 0);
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

  useEffect(() => {
    // يعمل فقط إذا لم نكن قد تخطينا القصيدة مسبقاً
    if (!initialShowCard && currentStep < cinematicPhrases.length) {
      const timer = setTimeout(() => {
        setCurrentStep((prev) => prev + 1);
      }, 5000); // تم تقليص الوقت قليلاً لتصبح الحركة أسرع وأكثر سلاسة
      return () => clearTimeout(timer);
    }
  }, [currentStep, initialShowCard]);

  return (
    <div className="relative h-screen overflow-hidden bg-[#1a0f14] flex flex-col items-center justify-center text-center px-6">
      
      {/* استيراد الخطوط */}
      <style jsx global>{`
        @import url('https://fonts.googleapis.com/css2?family=Cinzel:wght@500;700&family=Amiri:wght@400;700&display=swap');
      `}</style>

      {/* 🖼️ خلفية الساكورا */}
      <img 
        src="/images/sakura.png" 
        alt="" 
        className="absolute inset-0 w-full h-full object-cover z-0 pointer-events-none opacity-90"
      />

      {/* 🌸 بتلات الساكورا المتحركة */}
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

      {/* تدرج الألوان المتناسق */}
      <div
        className="absolute inset-0 pointer-events-none z-10"
        style={{
          background: `
            linear-gradient(
              180deg,
              rgba(50, 20, 35, 0.4) 0%,
              rgba(20, 10, 15, 0.3) 40%,
              rgba(50, 20, 35, 0.5) 100%
            )
          `,
        }}
      />

      {/* Cinematic Poem Sequence & Final Card */}
      <div className="relative z-20 flex items-center justify-center w-full max-w-4xl h-[450px]">
        <AnimatePresence mode="wait">
          {currentStep < cinematicPhrases.length && (
            <motion.div
              key={currentStep}
              initial={{ opacity: 0, filter: "blur(8px)", y: 10 }}
              animate={{ opacity: 1, filter: "blur(0px)", y: 0 }}
              exit={{ opacity: 0, filter: "blur(8px)", y: -10 }}
              transition={{
                duration: 1.2,
                ease: [0.25, 1, 0.5, 1],
              }}
              className="absolute inset-0 flex flex-col items-center justify-center text-center px-4"
            >
              <p
                className="text-3xl md:text-5xl font-extrabold leading-[2.2] text-[#FFFFFF]"
                style={{
                  fontFamily: "'Amiri', serif",
                  textShadow: "0 3px 20px rgba(0,0,0,0.9), 0 0 30px rgba(255, 182, 193, 0.7)",
                }}
              >
                <span>{cinematicPhrases[currentStep].part1}</span>
                <br />
                <span className="text-[#FFD1DC] block mt-4" style={{ textShadow: "0 3px 20px rgba(0,0,0,0.9), 0 0 35px rgba(255, 105, 180, 0.8)" }}>
                  {cinematicPhrases[currentStep].part2}
                </span>
              </p>

              {/* زر لتخطي الشعر والذهاب للبطاقة مباشرة إذا رغب المستخدم */}
              <button
                onClick={() => setCurrentStep(cinematicPhrases.length)}
                className="mt-8 text-xs text-pink-200/80 hover:text-white underline cursor-pointer tracking-wider"
                style={{ fontFamily: "'Amiri', serif" }}
              >
                تخطي المقدمة / Passer l'introduction
              </button>
            </motion.div>
          )}

          {/* Final Wedding Card */}
          {currentStep >= cinematicPhrases.length && (
            <motion.div
              key="wedding-card"
              initial={{ opacity: 0, scale: 0.98, filter: "blur(5px)" }}
              animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
              transition={{ duration: 1, ease: "easeOut" }}
              className="absolute inset-0 flex flex-col items-center justify-center text-center px-4"
            >
              <div className="relative w-full max-w-lg mx-auto flex flex-col items-center">
                
                {/* زر العودة */}
                {back && (
                  <motion.button
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3, duration: 0.5 }}
                    onClick={back}
                    className="mb-4 px-5 py-2 rounded-full bg-pink-900/90 border border-pink-300 text-[#FFFFFF] shadow-[0_4px_20px_rgba(255,105,180,0.5)] flex items-center gap-2 cursor-pointer transition-all duration-300 hover:scale-105 active:scale-95"
                  >
                    <span className="text-lg font-bold">↑</span>
                    <span className="text-xs tracking-widest font-bold" style={{ fontFamily: "'Amiri', serif" }}>
                      العودة / Retour
                    </span>
                  </motion.button>
                )}

                {/* بطاقة الدعوة */}
                <div 
                  className="relative p-8 md:p-10 rounded-3xl border-2 border-pink-300/80 bg-[#2d1522]/95 shadow-[0_20px_60px_rgba(0,0,0,0.95)] w-full"
                >
                  <div className="text-[#FFD1DC] text-2xl mb-2 tracking-widest font-bold">❖</div>

                  <h3 className="text-3xl md:text-4xl text-[#FFFFFF] font-bold tracking-wide mb-1" style={{ fontFamily: "'Amiri', serif", textShadow: "0 2px 10px rgba(0,0,0,0.9), 0 0 25px rgba(255, 182, 193, 0.7)" }}>
                    دعوة الزفاف
                  </h3>
                  <p className="text-[#FFD1DC] text-xs md:text-sm tracking-widest opacity-90 mb-4 uppercase font-bold" style={{ fontFamily: "'Cinzel', serif" }}>
                    Invitation de Mariage
                  </p>

                  <div className="w-16 h-[2px] bg-pink-300 mx-auto mb-4" />

                  <p className="text-[#FFFFFF] text-base md:text-lg leading-relaxed mb-5 font-bold" style={{ fontFamily: "'Amiri', serif", textShadow: "0 1px 8px rgba(0,0,0,0.8)" }}>
                    يسعدنا ويشرفنا أن تشاركوا معنا أطهر لحظات العمر، لنحتفل معا ببدء رحلتنا الأبدية في أجواء يغمرها الحب والسرور.
                  </p>

                  <div className="text-[#FFD1DC] text-sm md:text-base tracking-wide mb-6 italic font-bold" style={{ fontFamily: "'Amiri', serif", textShadow: "0 1px 8px rgba(0,0,0,0.8)" }}>
                    بحضوركم تكتمل فرحتنا وتشرق أنوار ليلتنا
                  </div>

                  {/* زر الانتقال إلى المشهد الثالث */}
                  {next && (
                    <button
                      onClick={next}
                      className="cursor-pointer px-7 py-3 rounded-full border border-pink-300 text-[#FFFFFF] bg-pink-600 hover:bg-pink-500 transition-all duration-300 text-sm md:text-base tracking-wider font-bold shadow-[0_0_25px_rgba(255,105,180,0.7)]"
                      style={{ fontFamily: "'Amiri', serif" }}
                    >
                      اكتشف تفاصيل الحفل / Discover More
                    </button>
                  )}
                </div>

              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

    </div>
  );
}
