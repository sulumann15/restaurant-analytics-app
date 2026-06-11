import type { DataState, DataAction } from '../types/restaurant'

export const initialDataState: DataState = {
  rows: [],
  isLoading: false,
  error: null,
}

export function dataReducer(state: DataState, action: DataAction): DataState {
  switch (action.type) {
    case 'ADD_ROWS':
      return { ...state, rows: [...state.rows, ...action.payload], error: null, isLoading: false }
    case 'ADD_ROW':
      return { ...state, rows: [...state.rows, action.payload], error: null }
    case 'CLEAR_DATA':
      return { ...initialDataState }
    case 'SET_ERROR':
      return { ...state, error: action.payload, isLoading: false }
    case 'SET_LOADING':
      return { ...state, isLoading: action.payload }
  }
}
