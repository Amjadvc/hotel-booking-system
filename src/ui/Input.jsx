import styled from 'styled-components';

const Input = styled.input`
  border: 1px solid var(--color-grey-300);
  background-color: var(--color-grey-0);
  border-radius: var(--border-radius-sm);
  padding: 0.8rem 1.2rem;
  box-shadow: var(--shadow-sm);

  &[type='date'] {
    background: ${(props) =>
      props.$isDarkMode
        ? 'url(/date-input-dark.svg)'
        : 'url(/date-input-light.svg)'};
    background-size: 20px;
    background-repeat: no-repeat;
    background-position: 96%;
  }

  &[type='date']::-webkit-calendar-picker-indicator {
    opacity: 0;
    cursor: pointer;
  }
`;

export default Input;
