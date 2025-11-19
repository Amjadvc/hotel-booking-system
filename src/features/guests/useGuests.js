import { useQuery, useQueryClient } from '@tanstack/react-query';
import { getGuests } from '../../services/apiGuests';
import { useSearchParams } from 'react-router-dom';
import { PAGE_SIZE } from '../../utils/constants';

export function useGuests() {
  const [searchParams] = useSearchParams();
  const queryClint = useQueryClient();

  //Search
  const search = searchParams.get('search') || '';

  //Sort
  const sortByRaw = searchParams.get('sortBy') || 'fullName-asc';
  const [field, direction] = sortByRaw.split('-');
  const sortBy = { field, direction };

  //PAGINATION
  const page = !searchParams.get('page') ? 1 : Number(searchParams.get('page'));

  //QUERY
  const {
    isLoading,
    data: { data: guests, count } = {},
    error,
  } = useQuery({
    queryKey: ['guests', sortBy, page, search],
    queryFn: () => getGuests({ sortBy, page, search }),
  });

  //PRE-FeTCHINIG
  const pageCount = Math.ceil(count / PAGE_SIZE);

  if (page < pageCount) {
    queryClint.prefetchQuery({
      queryKey: ['guests', sortBy, page + 1, search],
      queryFn: () => getGuests({ search, sortBy, page: page + 1 }),
    });
  }

  if (page > 1) {
    queryClint.prefetchQuery({
      queryKey: ['guests', sortBy, page - 1, search],
      queryFn: () => getGuests({ search, sortBy, page: page - 1 }),
    });
  }

  return { guests, isLoading, error, count };
}
