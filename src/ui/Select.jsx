import styled from 'styled-components';
import { useDarkMode } from '../context/DarkModeContext';

const StyledSelect = styled.select`
  font-size: 1.4rem;
  @media (max-width: 480px) {
    font-size: 1.2rem;
  }
  padding: 0.8rem 1.2rem;

  border: 1px solid
    ${(props) =>
      props.$isDarkMode ? 'var(--color-grey-700)' : 'var(--color-grey-200)'};

  border-radius: var(--border-radius-sm);
  background-color: var(--color-grey-0);
  font-weight: 500;
  box-shadow: var(--shadow-sm);
`;

function Select({ options, value, onChange }) {
  const { isDarkMode } = useDarkMode();
  return (
    <StyledSelect value={value} onChange={onChange} $isDarkMode={isDarkMode}>
      {options.map((option) => (
        <option value={option.value} key={option.value}>
          {option.label}
        </option>
      ))}
    </StyledSelect>
  );
}

export default Select;
