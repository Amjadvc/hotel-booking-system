// hooks/useBookingFormData.js
import { useAvailableGuests } from './useAvailableGuests';
import { useAvailableCabins } from './useAvailableCabins';

export function useBookingNewLoadState() {
  const {
    availableGuests,
    isLoading: guestsLoading,
    error: guestsError,
  } = useAvailableGuests();

  const {
    availableCabins,
    isLoading: cabinsLoading,
    error: cabinsError,
  } = useAvailableCabins();

  const isLoading = guestsLoading || cabinsLoading;
  const hasError = guestsError || cabinsError;
  const hasData = availableGuests?.length > 0 && availableCabins?.length > 0;

  return {
    availableGuests,
    availableCabins,
    isLoading,
    hasError,
    hasData,
    errors: { guests: guestsError, cabins: cabinsError },
  };
}
