"use client";

import { useState } from "react";
import { motion } from "framer-motion";

import Scene1 from "./Scene1";
import Scene2 from "./Scene2";

const scenes = [Scene1, Scene2];

export default function SceneManager() {
  const [scene, setScene] = useState(0);

  return (
    <div className="relative w-screen h-screen overflow-hidden bg-[#FAF6F0]">
      {scenes.map((SceneComponent, i) => {
        const isActive = scene === i;
        return (
          <motion.div
            key={i}
            initial={{ y: `${i * 100}%` }}
            animate={{
              y: `${(i - scene) * 100}%`,
            }}
            transition={{
              duration: 1.2,
              ease: [0.76, 0, 0.24, 1],
            }}
            className={`absolute inset-0 ${
              isActive ? "z-20 pointer-events-auto" : "z-10 pointer-events-none"
            }`}
          >
            <SceneComponent 
              next={() => setScene((prev) => Math.min(prev + 1, scenes.length - 1))} 
              back={() => setScene((prev) => Math.max(prev - 1, 0))}
            />
          </motion.div>
        );
      })}
    </div>
  );
}
