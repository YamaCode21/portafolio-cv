import { useEffect, useState } from "react";
import fotoPerfil from "../../assets/perfil_portafolio.jpg";
import "../../assets/styles/background.css"

interface LoadingScreenProps {
  onFinish?: () => void;
}

export default function LoadingScreen({ onFinish }: LoadingScreenProps) {
  const [progress, setProgress] = useState(0);

  const messages = [
    "Cargando sistema...",
    "Iniciando módulos...",
    "Preparando interfaz...",
    "Casi listo...",
    "Finalizando...",
  ];

  const [message, setMessage] = useState(messages[0]);

  useEffect(() => {
    let current = 0;
    let timeoutId: any;

    const simulateLoading = () => {
      // Incrementa progresivamente sin retroceder
      const increment = Math.random() * 5; // entre 0 y 5%
      current = Math.min(current + increment, 100);
      setProgress(current);

      const index = Math.floor((current / 100) * (messages.length - 1));
      setMessage(messages[index]);

      if (current < 100) {
        const delay = Math.random() * 100 + 100; // entre 100 y 400ms
        timeoutId = setTimeout(simulateLoading, delay);
      } else {
        // Espera un poco antes de terminar
        timeoutId = setTimeout(() => {
          if (onFinish) onFinish();
        }, 800);
      }
    };

    simulateLoading();

    // Limpieza correcta: sin retorno de valor
    return () => {
      clearTimeout(timeoutId);
      current = 100;
    };
  }, [onFinish]);

  return (
    <div className="flex flex-col items-center justify-center h-screen background1 text-white font-mono">
      <div className="flex flex-row items-center gap-10">
        <img
          src={fotoPerfil}
          alt="Foto de perfil"
          className="w-32 h-32 md:w-48 md:h-48 rounded-full object-cover border-2 border-violet-600 p-3"
        />
        <div className="flex flex-col items-center">
          <h1 className="text-2xl md:text-4xl font-bold mb-8 animate-pulse">
            @Bradt_Chancan
          </h1>
          <p className="mb-6 font-bold">{"<Desarollador Web/>"}</p>
          <div className="w-64 md:w-96 h-4 bg-gray-800 rounded-full overflow-hidden">
            <div
              className="h-full bg-violet-600 transition-all duration-300"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>
      </div>
      <p className="mt-4 text-white text-md">
        {Math.floor(progress)}% — {message}
      </p>
      <div className="absolute bottom-6 flex gap-6 text-md text-white">
        <a
          href="https://github.com/faus21"
          target="_blank"
          className="hover:text-gray-300"
        >
          GitHub
        </a>
        <a
          href="https://linkedin.com/in/faus21"
          target="_blank"
          className="hover:text-gray-300"
        >
          LinkedIn
        </a>
        <a
          href="https://instagram.com/faus21"
          target="_blank"
          className="hover:text-gray-300"
        >
          Instagram
        </a>
      </div>
    </div>
  );
}
