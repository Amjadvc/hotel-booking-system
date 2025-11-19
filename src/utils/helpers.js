import { format, formatDistance, parseISO } from 'date-fns';
import { differenceInDays } from 'date-fns';

// We want to make this function work for both Date objects and strings (which come from Supabase)
export const subtractDates = (dateStr1, dateStr2) =>
  differenceInDays(parseISO(String(dateStr1)), parseISO(String(dateStr2)));

export const formatDistanceFromNow = (dateStr) =>
  formatDistance(parseISO(dateStr), new Date(), {
    addSuffix: true,
  })
    .replace('about ', '')
    .replace('in', 'In');

// Supabase needs an ISO date string. However, that string will be different on every render because the MS or SEC have changed, which isn't good. So we use this trick to remove any time
export const getToday = function (options = {}) {
  const today = new Date();

  // This is necessary to compare with created_at from Supabase, because it it not at 0.0.0.0, so we need to set the date to be END of the day when we compare it with earlier dates
  if (options?.end)
    // Set to the last second of the day
    today.setUTCHours(23, 59, 59, 999);
  else today.setUTCHours(0, 0, 0, 0);
  return today.toISOString();
};

export const formatCurrency = (value) =>
  new Intl.NumberFormat('en', { style: 'currency', currency: 'USD' }).format(
    value,
  );

export const formatShortDate = (dateStr) => {
  return format(parseISO(dateStr), 'MMM d, yyyy');
};

export function toISOWithoutZ(dateString) {
  const date = new Date(dateString);
  return date.toISOString().slice(0, -1);
}

export function normalizeBookingForm(data, breakfastPrice) {
  const {
    hasBreakfast,
    numGuests,
    observations,
    startDate,
    endDate,
    selectedCabin,
  } = data;

  // NOTE: React-Select returns option objects where `value` is the ONLY guaranteed ID field.
  // Even though we spread cabin/guest data into the option, React-Select may clone or modify
  // the object, so relying on `selectedCabin.id` or `selectedGuest.id` is unsafe.
  const cabinId = data.selectedCabin.value;
  const guestId = data.selectedGuest.value;

  const formattedStart = toISOWithoutZ(startDate);
  const formattedEnd = toISOWithoutZ(endDate);

  const numNights = differenceInDays(new Date(endDate), new Date(startDate));
  const cabinPrice =
    numNights * (selectedCabin.regularPrice - selectedCabin.discount);
  const extrasPrice = hasBreakfast
    ? numNights * (breakfastPrice || 15) * numGuests
    : 0;
  const totalPrice = cabinPrice + extrasPrice;

  return {
    cabinId,
    guestId,
    formattedStart,
    formattedEnd,
    numNights,
    cabinPrice,
    extrasPrice,
    totalPrice,
    observations,
    hasBreakfast,
    numGuests,
  };
}
