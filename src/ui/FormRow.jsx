import styled from 'styled-components';

const StyledFormRow = styled.div`
  display: grid;
  align-items: center;
  grid-template-columns: 21rem 22rem 16rem;
  gap: 2.4rem;

  padding: 1.2rem 0;

  @media (max-width: 992px) {
    grid-template-rows: 2rem 2.5rem 2rem;
    grid-template-columns: 1fr;
    gap: 1rem;
  }

  ${({ type }) =>
    type === 'bookingFormStyle' &&
    `
    grid-template-columns: 19rem 36rem 1fr;

  @media (max-width: 1200px) and (min-width:993px) {
   grid-template-columns: 15rem 23rem 1fr;
  }

      `}
  ${({ type }) =>
    type === 'createGuestFormStyel' &&
    `


    grid-template-columns: 12rem 30rem 20rem;

  @media (max-width: 1200px) and (min-width:993px) {
   grid-template-columns: 11rem 27rem 19rem;
  }

      `}

  ${({ row }) =>
    row === 'one' &&
    `
 @media (max-width: 992px) {
     grid-template-rows: 1fr;
    grid-template-columns: 15rem 1fr;
  }
      `}

  &:first-child {
    padding-top: 0;
  }

  &:last-child {
    padding-bottom: 0;
  }

  &:not(:last-child) {
    border-bottom: 1px solid var(--color-grey-100);
  }

  &:has(button) {
    display: flex;
    justify-content: flex-end;
    gap: 1.2rem;
  }

  &:has(textarea) {
    @media (max-width: 992px) {
      grid-template-rows: 2rem 4.5rem 2rem;
    }
  }
`;

const Label = styled.label`
  font-weight: 500;
`;

const Error = styled.span`
  font-size: 1.4rem;
  color: var(--color-red-700);
`;

function FormRow({ children, label, error, type, row }) {
  return (
    <StyledFormRow type={type} row={row}>
      {label && <Label htmlFor={children.props.id}>{label}</Label>}
      {children}
      {error && <Error>{error}</Error>}
    </StyledFormRow>
  );
}

export default FormRow;
