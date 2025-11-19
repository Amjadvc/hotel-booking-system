import { useQuery } from '@tanstack/react-query';
import { getAvailableFromView } from '../../services/apiBookings';

export function useAvailableGuests() {
  const {
    data: availableGuests,
    error,
    isLoading,
  } = useQuery({
    queryKey: ['available-guests'],
    queryFn: () => getAvailableFromView('available_guests'),
  });

  return { availableGuests, error, isLoading };
}
