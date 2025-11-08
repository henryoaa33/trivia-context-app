'use client';

import { useContext } from 'react';
import { useRouter } from 'next/navigation';
import { TriviaContext } from '@/context/TriviaContext';

export default function ResultsPage() {
  const { estado, dispatch } = useContext(TriviaContext);
  const router = useRouter();

  const manejarReinicio = () => {
    dispatch({ type: 'REINICIAR_JUEGO' });
    router.push('/');
  };

  return (
    <div className="flex flex-col items-center justify-center p-8">
      <div className="w-full max-w-md text-center bg-slate-800 p-8 rounded-lg shadow-xl border border-slate-700">
        <h1 className="text-4xl font-bold text-sky-400 mb-4">¡Juego Terminado!</h1>
        <p className="text-2xl text-white mb-2">Tu puntaje final es:</p>
        <p className="text-6xl font-bold text-yellow-400 mb-8">{estado.puntaje}</p>
        <button
          onClick={manejarReinicio}
          className="bg-green-600 text-white font-bold px-6 py-3 rounded-md hover:bg-green-700 text-lg"
        >
          Reiniciar Trivia
        </button>
      </div>
    </div>
  );
}