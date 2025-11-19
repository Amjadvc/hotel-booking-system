import styled from 'styled-components';
import { useDarkMode } from '../context/DarkModeContext';
import { useState } from 'react';

const Wrapper = styled.div`
  position: relative;
`;

const StyledSelect = styled.div`
  border: 1px solid
    ${(props) =>
      props.$isDarkMode ? 'var(--color-grey-700)' : 'var(--color-grey-200)'};
  background-color: var(--color-grey-0);
  border-radius: var(--border-radius-sm);
  box-shadow: var(--shadow-sm);
  font-size: 1.4rem;
  padding: 0.8rem 1.2rem;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: space-between;
`;

const Dropdown = styled.ul`
  position: absolute;
  top: 105%;
  left: 0;
  width: 100%;
  background-color: var(--color-grey-0);
  border: 1px solid var(--color-grey-200);
  border-radius: var(--border-radius-sm);
  box-shadow: var(--shadow-lg);
  list-style: none;
  margin: 0;
  padding: 0;
  max-height: 250px;
  overflow-y: auto;
  z-index: 10;
`;

const Option = styled.li`
  display: flex;
  align-items: center;
  gap: 0.8rem;
  padding: 0.8rem 1.2rem;
  cursor: pointer;
  &:hover {
    background-color: var(--color-grey-100);
  }
`;

const Flag = styled.img`
  width: 20px;
  height: 14px;
  object-fit: cover;
  border-radius: 2px;
`;

function CustomeSelect({ options, value, onChange }) {
  const { isDarkMode } = useDarkMode();
  const [isOpen, setIsOpen] = useState(false);
  const selected = options.find((opt) => opt.value === value);

  return (
    <Wrapper>
      <StyledSelect $isDarkMode={isDarkMode} onClick={() => setIsOpen(!isOpen)}>
        {selected ? (
          <span
            style={{ display: 'flex', alignItems: 'center', gap: '0.8rem' }}
          >
            <Flag src={selected.flag} alt={selected.label} />
            {selected.label}
          </span>
        ) : (
          <span>Select a country...</span>
        )}
        <span>▾</span>
      </StyledSelect>

      {isOpen && (
        <Dropdown>
          {options.map((option) => (
            <Option
              key={option.value}
              onClick={() => {
                onChange(option.value);
                setIsOpen(false);
              }}
            >
              <Flag src={option.flag} alt={option.label} />
              {option.label}
            </Option>
          ))}
        </Dropdown>
      )}
    </Wrapper>
  );
}

export default CustomeSelect;
