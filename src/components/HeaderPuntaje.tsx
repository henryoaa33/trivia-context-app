'use client';
import { useContext } from 'react';
import { TriviaContext } from '@/context/TriviaContext';

export default function HeaderPuntaje() {
const { estado } = useContext(TriviaContext);

return (
<header className="bg-slate-800 p-4 border-b border-slate-700">
<div className="max-w-4xl mx-auto flex justify-between items-center">
<h1 className="text-xl font-bold text-white">Trivia App</h1>
<div className="text-lg text-sky-400 font-semibold">
Puntaje: {estado.puntaje}
</div>
</div>
</header>
  );
}