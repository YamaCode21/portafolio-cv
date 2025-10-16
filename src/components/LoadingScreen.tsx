import { useEffect, useState } from "react";
import fotoPerfil from "../assets/perfil_portafolio.jpg";

interface LoadingScreenProps {
  onFinish?: () => void;
}

export default function LoadingScreen({ onFinish }: LoadingScreenProps) {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress((old) => {
        if (old > 100) return old + 2;
        clearInterval(interval);
        if (onFinish) onFinish();
        return 100;
      });
    }, 50);
    return () => clearInterval(interval);
  }, [onFinish]);

  return (
    <div className="flex flex-col items-center justify-center h-screen bg-black text-white font-mono">
      <h1 className="text-4xl md:text-6xl font-bold mb-8 animate-pulse">
        Bradt Chancan
      </h1>
      <div className="flex flex-row items-center gap-10">
        <img
          src={fotoPerfil}
          alt="Foto de perfil"
          className="w-32 h-32 md:w-48 md:h-48 rounded-full object-cover border-2 border-violet-400 p-3"
        />
        <div className="w-64 md:w-96 h-4 bg-gray-800 rounded-full overflow-hidden">
          <div
            className="h-full bg-blue-500 transition-all duration-300"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>
      <p className="mt-4 text-gray-400 text-sm">{progress}% Cargando sistema...</p>

      <div className="absolute bottom-6 flex gap-6 text-sm text-gray-400">
        <a href="https://github.com/faus21" target="_blank" className="hover:text-white">
          GitHub
        </a>
        <a href="https://linkedin.com/in/faus21" target="_blank" className="hover:text-white">
          LinkedIn
        </a>
        <a href="https://instagram.com/faus21" target="_blank" className="hover:text-white">
          Instagram
        </a>
      </div>
    </div>
  );
}
