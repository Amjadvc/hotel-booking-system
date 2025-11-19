import { useMutation, useQueryClient } from '@tanstack/react-query';
import { createBooking as createBookingApi } from '../../services/apiBookings';
import toast from 'react-hot-toast';

export function useCreateBooking() {
  const queryClient = useQueryClient();
  const {
    mutate: createBooking,
    isLoading: isCreating,
    error,
  } = useMutation({
    mutationFn: createBookingApi,
    onSuccess: () => {
      toast.success('New Booking successfully created');
      queryClient.invalidateQueries({ queryKey: ['bookings'] });
      queryClient.invalidateQueries({ queryKey: ['available-cabins'] });
      queryClient.invalidateQueries({ queryKey: ['available_guests'] });
    },
    onError: (err) => toast.error(err.message),
  });

  return { createBooking, isCreating, error };
}
