"use client";

import { motion } from "framer-motion";

export default function Scene4({ next, back }: { next?: () => void; back?: () => void }) {
  const softGlow = {
    color: "#FFFFFF",
    textShadow: "0 0 4px rgba(255, 255, 255, 0.5), 0 1px 3px rgba(0,0,0,0.8)",
  };

  const rules = [
    { icon: "⏰", ar: "الالتزام بالمواعيد (نرجو عدم الحضور قبل الوقت المحدّد)", fr: "Respect des horaires" },
    { icon: "🚸", ar: "توصية لعدم إحضار الأطفال", fr: "Recommandation de ne pas amener d'enfants" },
    { icon: "📵", ar: "يمنع التصوير منعاً باتاً لخصوصية الحفل", fr: "Interdiction de photos" },
  ];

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

        {/* إطار التنبيهات الأساسي */}
        <div className="relative p-4 md:p-6 rounded-3xl border-2 border-pink-400/80 bg-[#2d1522]/95 shadow-[0_20px_60px_rgba(0,0,0,0.95)] w-full text-center space-y-3">
          <div className="text-[#FFF0F3] text-lg tracking-widest font-bold" style={softGlow}>❖</div>

          <div>
            <h3 className="text-xl md:text-2xl font-bold tracking-wide" style={{ ...softGlow, fontFamily: "'Amiri', serif" }}>
              تنبيهات ورجاء خاص
            </h3>
            <p className="text-[10px] md:text-xs tracking-wider opacity-90 font-bold mt-0.5" style={{ ...softGlow, fontFamily: "'Amiri', serif" }}>
              Consignes et recommandations importantes
            </p>
          </div>

          <div className="w-12 h-[2px] bg-pink-400/80 mx-auto" />

          <div className="space-y-2.5">
            {rules.map((rule, idx) => (
              <div
                key={idx}
                className="bg-pink-950/80 p-2.5 rounded-2xl border border-pink-400/40 flex flex-col items-center shadow-inner"
              >
                <span className="text-xl mb-0.5">{rule.icon}</span>
                <p className="text-xs md:text-sm font-bold" style={{ ...softGlow, fontFamily: "'Amiri', serif" }}>
                  {rule.ar}
                </p>
                <p className="text-[10px] opacity-80" style={{ ...softGlow, fontFamily: "'Amiri', serif" }}>
                  {rule.fr}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* زر الانتقال */}
        {next && (
          <motion.button
            onClick={next}
            whileTap={{ scale: 0.98 }}
            className="w-full py-3 px-4 rounded-2xl bg-[#2d1522]/95 border border-pink-400/70 text-center cursor-pointer shadow-lg hover:bg-pink-950 transition-all duration-300 flex items-center justify-center gap-2"
          >
            <span className="text-xs md:text-sm font-bold" style={{ ...softGlow, fontFamily: "'Amiri', serif" }}>
              للتواصل معنا أو لأي استفسار حول خدمتنا ✨
            </span>
          </motion.button>
        )}
      </div>
    </div>
  );
}
