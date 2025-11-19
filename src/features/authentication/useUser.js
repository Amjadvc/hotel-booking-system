import { useQuery } from '@tanstack/react-query';
import { getCurrentUser as getUserApi } from '../../services/apiAuth';

export function useUser() {
  const {
    data: user,
    isFetching,
    isLoading,
    isPending,
  } = useQuery({
    queryKey: ['user'],
    queryFn: getUserApi,
  });

  return {
    user,
    isFetching,
    isLoading,
    isPending,
    isAuthenticated: user?.role === 'authenticated',
  };
}
