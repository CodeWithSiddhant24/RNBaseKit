import { useCallback, useEffect } from 'react';
import { useAgendaStore } from '../store/agenda.store';
import { getAgendaDataUseCase } from '../../domain/agenda.usecases';

/**
 * Agenda Hook
 * Business UI logic that combines use cases and store
 * 
 * @example
 * ```tsx
 * const { agendaData, isLoading, error, refresh } = useAgenda();
 * 
 * if (isLoading) {
 *   return <Loader />;
 * }
 * 
 * return <Text>{agendaData?.welcomeMessage}</Text>;
 * ```
 */
export const useAgenda = () => {
  const {
    agendaData,
    isLoading,
    error,
    lastFetched,
    setAgendaData,
    setLoading,
    setError,
  } = useAgendaStore();

  /**
   * Fetch Agenda Data
   * Loads agenda screen data
   */
  const fetchAgendaData = useCallback(async (): Promise<void> => {
    try {
      setLoading(true);
      setError(null);
      const data = await getAgendaDataUseCase();
      setAgendaData(data);
    } catch (err) {
      const errorMessage =
        err instanceof Error ? err.message : 'Failed to load agenda data';
      setError(errorMessage);
    } finally {
      setLoading(false);
    }
  }, [setAgendaData, setLoading, setError]);

  /**
   * Refresh Agenda Data
   * Reloads agenda screen data
   */
  const refresh = useCallback(async (): Promise<void> => {
    await fetchAgendaData();
  }, [fetchAgendaData]);

  /**
   * Auto-fetch on mount if data is stale or missing
   */
  useEffect(() => {
    const shouldFetch =
      !agendaData ||
      !lastFetched ||
      Date.now() - lastFetched.getTime() > 5 * 60 * 1000; // 5 minutes

    if (shouldFetch && !isLoading) {
      fetchAgendaData();
    }
  }, []); // Only run on mount

  return {
    // State
    agendaData,
    isLoading,
    error,
    lastFetched,

    // Actions
    fetchAgendaData,
    refresh,
  };
};

