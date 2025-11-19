import { customStyles } from '../../styles/CustomeStye';
import Select from 'react-select';
import { useNavigate } from 'react-router-dom';
import { useForm, Controller } from 'react-hook-form';
import { HiOutlineHomeModern } from 'react-icons/hi2';
import { MdCardTravel } from 'react-icons/md';

import { useCreateBooking } from './useCreateBooking';
import { usePersistedForm } from '../../hooks/usePersistedForm';
import { useBookingNewLoadState } from './useBookingNewLoadState';
import { normalizeBookingForm } from '../../utils/helpers';
import { BOOKING_FORM_RESET } from '../../utils/constants';
import { useSettings } from '../settings/useSettings';

import RenderGuestOption from './RenderGuestOption';
import RenderCabinOption from './RenderCabinOption';
import Form from '../../ui/Form';
import FormRow from '../../ui/FormRow';
import Input from '../../ui/Input';
import Textarea from '../../ui/Textarea';
import Button from '../../ui/Button';
import Toggle from '../../ui/CustomToggle';
import SpinnerMini from '../../ui/SpinnerMini';
import Spinner from '../../ui/Spinner';
import ButtonGroup from '../../ui/ButtonGroup';
import EmptyState from '../../ui/EmptyState';

import { useDarkMode } from '../../context/DarkModeContext';

function BookingForm() {
  const { isDarkMode } = useDarkMode();
  const navigate = useNavigate();
  const { createBooking, isCreating } = useCreateBooking();
  const { isLoading: isLoadingSettings, settings } = useSettings();
  const { control, handleSubmit, register, formState, watch, reset } =
    useForm();
  const { errors: formErrors } = formState;

  //handel perisited form by sessionStorage
  usePersistedForm(watch, reset, 'bookingForm');

  const { availableGuests, availableCabins, isLoading, hasError, hasData } =
    useBookingNewLoadState();

  // Early return for states
  if (isLoading || isLoadingSettings) return <Spinner />;
  if (hasError) return <EmptyState message="Error loading data" />;
  if (!hasData) {
    return (
      <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
        {!availableGuests?.length && (
          <EmptyState icon={<MdCardTravel />} message="No guests available" />
        )}
        {!availableCabins?.length && (
          <EmptyState
            icon={<HiOutlineHomeModern />}
            message="No cabins available"
          />
        )}
      </div>
    );
  }

  // prepare data for List
  const guestOptions = availableGuests?.map((g) => ({
    value: g.id,
    label: g.fullName,
    ...g,
  }));

  const cabinOptions = availableCabins?.map((c) => ({
    value: c.id,
    label: c.name,
    ...c,
  }));

  const selectedCabin = availableCabins?.find(
    (c) => c.id === watch('selectedCabin')?.value,
  );

  // console.log(' selectedCabin:', selectedCabin);
  // console.log(' availableCabins:', availableCabins);

  const todayStr = new Date().toISOString().split('T')[0];

  function handleFormReset() {
    reset(BOOKING_FORM_RESET);
    sessionStorage.removeItem('bookingForm');
  }

  const { breakfastPrice } = settings;
  // console.log('break:', breakfastPrice);

  async function onSubmit(data) {
    const {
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
    } = normalizeBookingForm(data, breakfastPrice);

    const newBooking = {
      cabinId,
      guestId,
      startDate: formattedStart,
      endDate: formattedEnd,
      numNights,
      cabinPrice,
      extrasPrice,
      totalPrice,
      observations,
      status: 'unconfirmed',
      isPaid: false,
      hasBreakfast: hasBreakfast === true ? true : false,
      numGuests,
    };

    createBooking(newBooking, {
      onSuccess: () => {
        handleFormReset();
        navigate('/bookings');
      },
    });
  }

  return (
    <Form onSubmit={handleSubmit(onSubmit)}>
      <FormRow
        label="Guest"
        error={formErrors?.selectedGuest?.message}
        type="bookingFormStyle"
      >
        <Controller
          name="selectedGuest"
          control={control}
          rules={{ required: 'Please select a guest' }}
          render={({ field }) => (
            <Select
              {...field}
              options={guestOptions}
              id="guestId"
              styles={customStyles}
              isSearchable
              isDisabled={isCreating}
              placeholder="Search guest..."
              formatOptionLabel={(option) => (
                <RenderGuestOption option={option} />
              )}
            />
          )}
        />
      </FormRow>

      <FormRow
        label="Cabin"
        error={formErrors?.selectedCabin?.message}
        type="bookingFormStyle"
      >
        <Controller
          name="selectedCabin"
          control={control}
          rules={{ required: 'Please select a cabin' }}
          render={({ field }) => (
            <Select
              {...field}
              options={cabinOptions}
              id="cabinId"
              isSearchable
              styles={customStyles}
              isDisabled={isCreating}
              placeholder="Select cabin..."
              formatOptionLabel={(option) => (
                <RenderCabinOption option={option} />
              )}
            />
          )}
        />
      </FormRow>

      <FormRow
        label="Start Date"
        error={formErrors?.startDate?.message}
        type="bookingFormStyle"
      >
        <Input
          disabled={isCreating}
          type="date"
          id="startDate"
          $isDarkMode={isDarkMode}
          min={todayStr} // prevents selecting past dates
          {...register('startDate', {
            required: 'This field is required',
            validate: (value) => {
              const today = new Date();
              const start = new Date(value);
              if (start < today.setHours(0, 0, 0, 0)) {
                return `Start date cannot be in the past`;
              }
              return true;
            },
          })}
        />
      </FormRow>

      <FormRow
        label="End Date"
        error={formErrors?.endDate?.message}
        type="bookingFormStyle"
      >
        <Input
          disabled={isCreating}
          type="date"
          id="endDate"
          $isDarkMode={isDarkMode}
          min={todayStr}
          {...register('endDate', {
            required: 'This field is required',
            validate: (value, formValues) => {
              const start = new Date(formValues.startDate);
              const end = new Date(value);
              if (end < start) {
                return 'End data cannot be before start date';
              }
              if (end.getTime() === start.getTime())
                return 'End date cannot be the same as start date';
              return true;
            },
          })}
        />
      </FormRow>

      <FormRow
        label="Number of Guests"
        error={formErrors?.numGuests?.message}
        type="bookingFormStyle"
      >
        <Input
          disabled={isCreating}
          type="number"
          id="numGuests"
          {...register('numGuests', {
            required: 'This field is required',
            min: { value: 1, message: 'At last 1 guest is required' },
            max: {
              value: selectedCabin?.maxCapacity || 10,
              message: `Cannot exceed cabin capacity`,
            },
          })}
        />
      </FormRow>

      <FormRow label="Include Breakfast?" type="bookingFormStyle" row="one">
        <Toggle register={register} name="hasBreakfast" disabled={isCreating} />
      </FormRow>

      <FormRow label="Observations" type="bookingFormStyle">
        <Textarea {...register('observations')} disabled={isCreating} />
      </FormRow>

      <FormRow>
        <ButtonGroup>
          <Button disabled={isCreating}>
            {isCreating ? <SpinnerMini /> : 'Create Booking'}
          </Button>

          <Button type="reset" disabled={isCreating} onClick={handleFormReset}>
            Reset
          </Button>
        </ButtonGroup>
      </FormRow>
    </Form>
  );
}

export default BookingForm;
