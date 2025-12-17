import { create } from 'zustand';
import type { AgendaEntity } from '../../domain/agenda.entities';

/**
 * Agenda Store State
 */
export interface AgendaStoreState {
  agendaData: AgendaEntity | null;
  isLoading: boolean;
  error: string | null;
  lastFetched: Date | null;
}

/**
 * Agenda Store Actions
 */
export interface AgendaStoreActions {
  setAgendaData: (data: AgendaEntity | null) => void;
  setLoading: (isLoading: boolean) => void;
  setError: (error: string | null) => void;
  reset: () => void;
}

/**
 * Agenda Store
 * Combines state and actions
 */
export interface AgendaStore extends AgendaStoreState, AgendaStoreActions {}

/**
 * Initial State
 */
const initialState: AgendaStoreState = {
  agendaData: null,
  isLoading: false,
  error: null,
  lastFetched: null,
};

/**
 * Agenda Zustand Store
 * Manages agenda screen state
 */
export const useAgendaStore = create<AgendaStore>((set) => ({
  ...initialState,

  setAgendaData: (data) => {
    set({
      agendaData: data,
      lastFetched: new Date(),
      error: null,
    });
  },

  setLoading: (isLoading) => {
    set({ isLoading });
  },

  setError: (error) => {
    set({ error });
  },

  reset: () => {
    set(initialState);
  },
}));

