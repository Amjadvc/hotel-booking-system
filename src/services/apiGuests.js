  //get all guests

  import { PAGE_SIZE } from '../utils/constants';
  import supabase from './supabase';

  export async function getGuests({ sortBy, page, search }) {
    let query = supabase.from('guests').select('*', { count: 'exact' });

    //SEARSH
    if (search) {
      query = query.ilike('fullName', `%${search}%`);
    }

    //SORT
    if (sortBy) {
      query = query.order(sortBy.field, {
        ascending: sortBy.direction === 'asc',
      });
    }

    //PAGIN
    if (page) {
      const from = (page - 1) * PAGE_SIZE;
      const to = from + PAGE_SIZE - 1;
      query = query.range(from, to);
    }

    const { data, error, count } = await query;

    if (error) {
      console.error(error);
      throw new Error('Guests could not be loaded');
    }

    return { data, count };
  }

  export async function createGuest(newGuest) {
    const { data, error } = await supabase
      .from('guests')
      .insert([
        {
          email: newGuest.email,
          fullName: newGuest.fullName,
          nationalID: newGuest.nationalID,
          nationality: newGuest.nationality?.label,
          countryFlag: newGuest.nationality?.flag,
        },
      ])
      .select();

    if (error) {
      console.error(error);
      throw new Error('guest could not be created');
    }

    return data;
  }

  export async function deleteGuest(id) {
    const { error } = await supabase.from('guests').delete().eq('id', id);

    if (error) {
      console.error(error);
      throw new Error('guest could not deleted');
    }
  }
