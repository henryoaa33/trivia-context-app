'use client';
import { createContext, useReducer, ReactNode } from 'react';
import { triviaReducer, TriviaState } from './TriviaReducer';

interface TriviaContextProps {
  estado: TriviaState;
  dispatch: React.Dispatch<any>;
}

export const TriviaContext = createContext<TriviaContextProps>({} as TriviaContextProps);
export const TriviaProvider = ({ children }: { children: ReactNode }) => {
  
const estadoInicial: TriviaState = {
    puntaje: 0,
    preguntasRespondidas: 0,
  };

const [estado, dispatch] = useReducer(triviaReducer, estadoInicial);
return (
<TriviaContext.Provider value={{ estado, dispatch }}>
{children}
</TriviaContext.Provider>
  );
};