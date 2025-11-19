import { useMutation, useQueryClient } from '@tanstack/react-query';
import { createGuest as createGuestAPI } from '../../services/apiGuests';
import toast from 'react-hot-toast';

export function useCreateGuest() {
  const queryClient = useQueryClient();

  const { mutate: createGuest, isPending: isCreating } = useMutation({
    mutationFn: createGuestAPI,
    onSuccess: () => {
      toast.success('New guest successfully created');
      queryClient.invalidateQueries({ queryKey: ['guests'] });
    },
  });

  return { createGuest, isCreating };
}
