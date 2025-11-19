import styled from 'styled-components';

const ToggleWrapper = styled.label`
  position: relative;
  width: 50px;
  height: 26px;
  display: inline-block;
  cursor: ${({ disabled }) => (disabled ? 'not-allowed' : 'pointer')};
  opacity: ${({ disabled }) => (disabled ? 0.6 : 1)};
`;

const HiddenCheckbox = styled.input.attrs({ type: 'checkbox' })`
  opacity: 0;
  width: 0;
  height: 0;
`;

const Slider = styled.span`
  position: absolute;
  inset: 0;
  background-color: var(--color-grey-300);
  border-radius: 999px;
  transition: 0.3s;
  box-shadow: var(--shadow-sm);

  ${HiddenCheckbox}:checked + & {
    background-color: var(--color-brand-500);
  }

  &::before {
    content: '';
    position: absolute;
    height: 20px;
    width: 20px;
    left: 3px;
    bottom: 3px;
    background-color: var(--color-grey-0);
    border-radius: 50%;
    transition: 0.3s;
  }

  ${HiddenCheckbox}:checked + &::before {
    transform: translateX(24px);
  }
`;

export default function Toggle({ register, name, disabled = false }) {
  return (
    <ToggleWrapper disabled={disabled}>
      <HiddenCheckbox {...register(name)} disabled={disabled} />
      <Slider />
    </ToggleWrapper>
  );
}
