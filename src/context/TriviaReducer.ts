export interface TriviaState {
  puntaje: number;
  preguntasRespondidas: number;
}

type TriviaAction =
  | { type: 'INCREMENTAR_PUNTAJE'; payload: number }
  | { type: 'INCREMENTAR_RESPONDIDAS' }
  | { type: 'REINICIAR_JUEGO' };

export const triviaReducer = (state: TriviaState, action: TriviaAction): TriviaState => {
  switch (action.type) {
    case 'INCREMENTAR_PUNTAJE':
      return {
        ...state,
        puntaje: state.puntaje + action.payload,
      };
    case 'INCREMENTAR_RESPONDIDAS':
      return {
        ...state,
        preguntasRespondidas: state.preguntasRespondidas + 1,
      };
    case 'REINICIAR_JUEGO':
      return {
        puntaje: 0,
        preguntasRespondidas: 0,
      };
    default:
      return state;
  }
};