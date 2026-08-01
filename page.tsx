"use client";

import { useState } from "react";
import Scene1 from "./components/Scene1";
import Scene2 from "./components/Scene2";
import Scene3 from "./components/Scene3";
import Scene4 from "./components/Scene4";
import Scene5 from "./components/Scene5";

export default function Home() {
  const [currentScene, setCurrentScene] = useState(1);

  return (
    <main className="w-full min-h-screen bg-[#1a0f14] overflow-x-hidden">
      {currentScene === 1 && (
        <Scene1 next={() => setCurrentScene(2)} />
      )}
      {currentScene === 2 && (
        <Scene2 
          next={() => setCurrentScene(3)} 
          back={() => setCurrentScene(1)} 
        />
      )}
      {currentScene === 3 && (
        <Scene3 
          next={() => setCurrentScene(4)} 
          back={() => setCurrentScene(2)} 
        />
      )}
      {currentScene === 4 && (
        <Scene4 
          next={() => setCurrentScene(5)} 
          back={() => setCurrentScene(3)} 
        />
      )}
      {currentScene === 5 && (
        <Scene5 
          back={() => setCurrentScene(4)} 
        />
      )}
    </main>
  );
}
