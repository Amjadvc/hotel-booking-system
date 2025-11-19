import { customStyles } from '../../styles/CustomeStye';
import { Controller, useForm } from 'react-hook-form';
import FormRow from '../../ui/FormRow';
import Input from '../../ui/Input';
import Form from '../../ui/Form';
import Select from 'react-select';
import { useCountry } from '../../hooks/useCountry';
import Button from '../../ui/Button';
import { useCreateGuest } from './useCreateGuest';
import SpinnerMini from '../../ui/SpinnerMini';

function CreateGuestForm({ onCloseModal }) {
  const { register, control, handleSubmit, formState, reset } = useForm();
  const { countries } = useCountry();
  const { createGuest, isCreating } = useCreateGuest();

  const { errors } = formState;

  function onSubmit(data) {
    createGuest(data, {
      onSuccess: () => {
        reset();
        onCloseModal?.();
      },
    });
  }

  return (
    <Form onSubmit={handleSubmit(onSubmit)}>
      <FormRow
        label="Full Name"
        error={errors?.fullName?.message}
        type="createGuestFormStyel"
      >
        <Input
          type="text"
          id="fullName"
          disabled={isCreating}
          {...register('fullName', { required: 'This field is required' })}
        />
      </FormRow>

      <FormRow
        label="Email"
        error={errors?.email?.message}
        type="createGuestFormStyel"
      >
        <Input
          type="text"
          id="email"
          disabled={isCreating}
          {...register('email', {
            required: 'This field is required',
            pattern: {
              value: /\S+@\S+\.\S+/,
              message: 'Please provide a valid email address',
            },
          })}
        />
      </FormRow>

      <FormRow
        label="Nationality"
        error={errors?.nationality?.message}
        type="createGuestFormStyel"
      >
        <Controller
          name="nationality"
          control={control}
          rules={{ required: 'Please select a nationality' }}
          render={({ field }) => (
            <Select
              {...field}
              options={countries}
              id="nationality"
              isSearchable
              styles={customStyles}
              isDisabled={isCreating}
              placeholder="Select a nationality..."
              formatOptionLabel={(option) => (
                <div
                  style={{ display: 'flex', alignItems: 'center', gap: '8px' }}
                >
                  <img
                    src={option.flag}
                    alt={`${option?.label} Flag`}
                    width="20"
                    height="15"
                    style={{ borderRadius: '3px', objectFit: 'cover' }}
                  />
                  <span>{option.label}</span>
                </div>
              )}
            />
          )}
        />
      </FormRow>

      <FormRow
        label="National ID"
        error={errors?.nationalID?.message}
        type="createGuestFormStyel"
      >
        <Input
          type="text"
          inputMode="numeric"
          placeholder="Enter your National ID"
          id="nationalID"
          disabled={isCreating}
          {...register('nationalID', {
            required: 'This field is required',
            pattern: {
              value: /^[12]\d{9}$/,
              message: 'ID should be 10 digits, starting with 1 or 2',
            },
          })}
        />
      </FormRow>

      <FormRow>
        <Button
          $variations="secondary"
          type="reset"
          onClick={() => onCloseModal?.()}
          disabled={isCreating}
        >
          Cancel
        </Button>
        <Button $variations="primary" disabled={isCreating}>
          {isCreating ? <SpinnerMini /> : 'Create new guest'}
        </Button>
      </FormRow>
    </Form>
  );
}

export default CreateGuestForm;
