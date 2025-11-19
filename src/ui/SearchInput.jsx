import styled from 'styled-components';
import { HiMagnifyingGlass } from 'react-icons/hi2';
import { useSearchParams } from 'react-router-dom';
import { useDarkMode } from '../context/DarkModeContext';

const SearchWrapper = styled.div`
  display: flex;
  align-items: center;
  gap: 0.8rem;
  padding: 0.8rem 1.2rem;
  border: 1px solid
    ${(props) =>
      props.$isDarkMode ? 'var(--color-grey-700)' : 'var(--color-grey-200)'};
  border-radius: var(--border-radius-sm);
  background-color: var(--color-grey-0);
  box-shadow: var(--shadow-sm);
  transition: all 0.2s;
  min-width: 300px;

  &:focus-within {
    border-color: var(--color-brand-600);
  }
`;

const Input = styled.input`
  border: none;
  outline: none;
  background: none;
  font-size: 1.4rem;
  width: 100%;
  color: var(--color-grey-700);

  @media (max-width: 480px) {
    font-size: 1.2rem;
  }
  &:focus {
    outline: none !important;
  }

  &::placeholder {
    color: ${(props) =>
      props.$isDarkMode ? 'var(--color-grey-400)' : 'var(--color-grey-400)'};
  }
`;

const Icon = styled(HiMagnifyingGlass)`
  font-size: 1.8rem;
  /* color: var(--color-grey-500); */

  ${SearchWrapper}:focus-within & {
    color: var(--color-brand-600);
  }

  color: ${(props) =>
    props.$isDarkMode ? 'var(--color-grey-300)' : 'var(--color-grey-500)'};
`;

function SearchInput({ placeholder = 'Search...' }) {
  const { isDarkMode } = useDarkMode();
  const [searchParams, setSearchParams] = useSearchParams();
  const searchTerm = searchParams.get('search') || '';

  function handleChange(e) {
    const value = e.target.value;
    if (value) searchParams.set('search', value);
    else searchParams.delete('search');
    searchParams.set('page', 1);
    setSearchParams(searchParams);
  }

  return (
    <SearchWrapper $isDarkMode={isDarkMode}>
      <Icon $isDarkMode={isDarkMode} />
      <Input
        $isDarkMode={isDarkMode}
        type="text"
        name="guestQuery"
        placeholder={placeholder}
        value={searchTerm}
        onChange={handleChange}
      />
    </SearchWrapper>
  );
}

export default SearchInput;
