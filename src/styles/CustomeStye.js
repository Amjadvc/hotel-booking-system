export const customStyles = {
  control: (base, state) => ({
    ...base,
    border: '1px solid var(--color-grey-300)',
    backgroundColor: state.isDisabled
      ? 'var(--color-grey-200)'
      : 'var(--color-grey-0)',
    borderRadius: 'var(--border-radius-sm)',
    padding: '0.2rem 0.4rem',
    boxShadow: 'var(--shadow-sm)',
    fontSize: '1.4rem',
    color: state.isDisabled ? 'var(--color-grey-500)' : 'var(--color-grey-800)',
    minHeight: '40px',
    cursor: state.isDisabled ? 'not-allowed' : 'pointer',
    '&:hover': {
      borderColor: state.isDisabled
        ? 'var(--color-grey-300)'
        : 'var(--color-grey-400)',
    },
    ...(state.isFocused &&
      !state.isDisabled && {
        outline: '2px solid var(--color-brand-600)',
        outlineOffset: '-1px',
      }),
  }),

  valueContainer: (base) => ({
    ...base,
    padding: '0 1.2rem',
  }),

  indicatorsContainer: (base) => ({
    ...base,
    paddingRight: '0.6rem',
  }),

  dropdownIndicator: (base, state) => ({
    ...base,
    color: state.isDisabled ? 'var(--color-grey-500)' : 'var(--color-grey-600)',
    '&:hover': {
      color: state.isDisabled
        ? 'var(--color-grey-500)'
        : 'var(--color-grey-800)',
    },
  }),

  menu: (base) => ({
    ...base,
    backgroundColor: 'var(--color-grey-0)',
    color: 'var(--color-grey-800)',
    boxShadow: 'var(--shadow-md)',
    borderRadius: 'var(--border-radius-sm)',
    marginTop: '0.4rem',
  }),

  singleValue: (base, state) => ({
    ...base,
    color: state.isDisabled ? 'var(--color-grey-500)' : 'var(--color-grey-800)',
  }),

  option: (base, { isFocused, isSelected }) => ({
    ...base,
    backgroundColor: isSelected
      ? 'var(--color-brand-600)'
      : isFocused
        ? 'var(--color-grey-100)'
        : 'var(--color-grey-0)',
    color: isSelected ? 'white' : 'var(--color-grey-800)',
    cursor: 'pointer',
  }),

  input: (base, state) => ({
    ...base,
    color: state.isDisabled ? 'var(--color-grey-500)' : 'var(--color-grey-800)',
  }),

  placeholder: (base, state) => ({
    ...base,
    color: state.isDisabled ? 'var(--color-grey-500)' : 'var(--color-grey-500)',
  }),
};
