import { useQuery } from '@tanstack/react-query';
import { getBooking } from '../../services/apiBookings';
import { useParams } from 'react-router-dom';

export function useBookings() {
  const { id } = useParams();
  const {
    data: booking,
    isLoading,
    error,
  } = useQuery({
    queryKey: ['bookings', id],
    queryFn: () => getBooking(id),
  });

  return { booking, isLoading, error };
}
