import { useQuery } from '@tanstack/react-query';
import { subDays } from 'date-fns';
import { useSearchParams } from 'react-router-dom';
import { getStaysAfterDate } from '../../services/apiBookings';

export function useRecentStys() {
  const [searchParams] = useSearchParams();
  const numStyes = !searchParams.get('last') ? 7 : searchParams.get('last');
  const queryDate = subDays(new Date(), numStyes).toISOString();

  const { isLoading: isLoadingStayes, data: stays } = useQuery({
    queryFn: () => getStaysAfterDate(queryDate),
    queryKey: ['stays', `last-${numStyes}`],
  });

  const confirmedStays = stays?.filter(
    (stay) => stay.status === 'checked-in' || stay.status === 'checked-out',
  );
  return { isLoadingStayes, stays, confirmedStays };
}
