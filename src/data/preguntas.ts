import { Pregunta } from '@/models/Pregunta';

export const bancoDePreguntas: Pregunta[] = [
  {
    idPregunta: 1,
    descripcionPregunta: 'React es un framework de JavaScript.',
    opcionRespuesta1: true,
    opcionRespuesta2: false,
    respuestaCorrecta: false, // Es una librería
    puntajePregunta: 10,
  },
  {
    idPregunta: 2,
    descripcionPregunta: '`useState` es un hook para manejar estado local.',
    opcionRespuesta1: true,
    opcionRespuesta2: false,
    respuestaCorrecta: true,
    puntajePregunta: 10,
  },
  {
    idPregunta: 3,
    descripcionPregunta: 'Next.js permite renderizado del lado del servidor.',
    opcionRespuesta1: true,
    opcionRespuesta2: false,
    respuestaCorrecta: true,
    puntajePregunta: 10,
  },
  {
    idPregunta: 4,
    descripcionPregunta: 'CSS es un lenguaje de programación.',
    opcionRespuesta1: true,
    opcionRespuesta2: false,
    respuestaCorrecta: false, // Es un lenguaje de estilos
    puntajePregunta: 10,
  },
  {
    idPregunta: 5,
    descripcionPregunta: '`useEffect` con `[]` se ejecuta en cada render.',
    opcionRespuesta1: true,
    opcionRespuesta2: false,
    respuestaCorrecta: false, // Se ejecuta solo una vez
    puntajePregunta: 10,
  },
];