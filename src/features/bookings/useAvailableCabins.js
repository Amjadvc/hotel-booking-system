import { useQuery } from '@tanstack/react-query';
import { getAvailableFromView } from '../../services/apiBookings';

export function useAvailableCabins() {
  const {
    data: availableCabins,
    error,
    isLoading,
  } = useQuery({
    queryKey: ['available-cabins'],
    queryFn: () => getAvailableFromView('available_cabins'),
  });

  // console.log(availableCabins);
  return { availableCabins, error, isLoading };
}
