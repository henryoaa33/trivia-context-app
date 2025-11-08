'use client';
import { useState, useEffect, useContext } from 'react';
import { useRouter } from 'next/navigation';
import { Pregunta } from '@/models/Pregunta';
import { bancoDePreguntas } from '@/data/preguntas';
import { TriviaContext } from '@/context/TriviaContext';

export default function TriviaPage() {
  const [preguntas, setPreguntas] = useState<Pregunta[]>([]);
  const [indiceActual, setIndiceActual] = useState(0);
  const [seleccion, setSeleccion] = useState<boolean | null>(null);
  const [feedback, setFeedback] = useState('');
  const { dispatch } = useContext(TriviaContext);
  const router = useRouter();

  useEffect(() => {
    // Simula la carga de preguntas
    setPreguntas(bancoDePreguntas);
  }, []);

  const manejarSeleccion = (opcion: boolean) => {
    if (seleccion !== null) return; // Evita cambiar la respuesta
    setSeleccion(opcion);
    const preguntaActual = preguntas[indiceActual];
    
    if (opcion === preguntaActual.respuestaCorrecta) {
      setFeedback('¡Correcto!');
      dispatch({ type: 'INCREMENTAR_PUNTAJE', payload: preguntaActual.puntajePregunta });
    } else {
      setFeedback('Incorrecto.');
    }
    dispatch({ type: 'INCREMENTAR_RESPONDIDAS' });
  };

  const manejarSiguiente = () => {
    setFeedback('');
    setSeleccion(null);

    if (indiceActual < preguntas.length - 1) {
      setIndiceActual(indiceActual + 1);
    } else {
      router.push('/results'); // Navega a la página de resultados
    }
  };

  
  if (preguntas.length === 0) {
    return <div>Cargando preguntas...</div>;
  }

  const pregunta = preguntas[indiceActual];

  return (
    <div className="flex flex-col items-center justify-center p-8">
      <div className="w-full max-w-2xl bg-slate-800 p-8 rounded-lg shadow-xl border border-slate-700">
        <h2 className="text-2xl font-semibold text-white mb-6">
          Pregunta {indiceActual + 1}: {pregunta.descripcionPregunta}
        </h2>

        <div className="flex justify-center gap-4 mb-6">
          <button
            onClick={() => manejarSeleccion(pregunta.opcionRespuesta1)}
            disabled={seleccion !== null}
            className={`px-6 py-3 text-lg font-bold rounded-md transition-colors ${
              seleccion === pregunta.opcionRespuesta1 ? (pregunta.opcionRespuesta1 === pregunta.respuestaCorrecta ? 'bg-green-600' : 'bg-red-600') : 'bg-sky-600 hover:bg-sky-700'
            }`}
          >
            Verdadero
          </button>
          <button
            onClick={() => manejarSeleccion(pregunta.opcionRespuesta2)}
            disabled={seleccion !== null}
            className={`px-6 py-3 text-lg font-bold rounded-md transition-colors ${
              seleccion === pregunta.opcionRespuesta2 ? (pregunta.opcionRespuesta2 === pregunta.respuestaCorrecta ? 'bg-green-600' : 'bg-red-600') : 'bg-sky-600 hover:bg-sky-700'
            }`}
          >
            Falso
          </button>
        </div>

        {feedback && (
          <div className="text-center">
            <p className="text-xl font-bold text-yellow-400 mb-4">{feedback}</p>
            <button onClick={manejarSiguiente} className="bg-gray-600 px-4 py-2 rounded-md hover:bg-gray-700">
              Siguiente
            </button>
          </div>
        )}
      </div>
    </div>
  );
}