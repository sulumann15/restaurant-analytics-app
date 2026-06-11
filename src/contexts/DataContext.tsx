import { createContext, useContext, useReducer, type ReactNode } from 'react'
import type { DataState, DataAction } from '../types/restaurant'
import { dataReducer, initialDataState } from '../reducers/dataReducer'

interface DataContextValue {
  state: DataState
  dispatch: React.Dispatch<DataAction>
}

const DataContext = createContext<DataContextValue | null>(null)

export function DataProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(dataReducer, initialDataState)
  return <DataContext.Provider value={{ state, dispatch }}>{children}</DataContext.Provider>
}

// eslint-disable-next-line react-refresh/only-export-components
export function useData(): DataContextValue {
  const ctx = useContext(DataContext)
  if (!ctx) throw new Error('useData must be used inside DataProvider')
  return ctx
}
