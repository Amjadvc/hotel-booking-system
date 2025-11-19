import styled from 'styled-components';
import HeaderMenu from './HeaderMenu';
import UserAvatar from '../features/authentication/UserAvatar';
import { TfiMenuAlt } from 'react-icons/tfi';

const StyledHeader = styled.header`
  background-color: var(--color-grey-0);
  padding: 1.2rem 4.8rem;
  border-bottom: 1px solid var(--color-gray-100);
  display: flex;
  align-items: center;
  justify-content: end;

  @media (max-width: 768px) {
    padding: 1.2rem 2rem;
    justify-content: space-between;
  }
`;

const MenuWrapper = styled.div`
  display: flex;
  gap: 2.4rem;
  align-items: center;
`;

const ToggleButton = styled.button`
  display: none;
  outline: none;
  background: none;
  border: none;
  cursor: pointer;
  padding: 0.6rem;
  & svg {
    width: 2.2rem;
    height: 2.2rem;
  }
  &:hover {
    background-color: var(--color-grey-100);
  }

  @media (max-width: 768px) {
    display: block;
  }
`;

function Header({ onToggleSidebar }) {
  return (
    <StyledHeader>
      <ToggleButton onClick={onToggleSidebar} aria-label="Toggle menu">
        <TfiMenuAlt color="var(--color-brand-600)" />
      </ToggleButton>

      <MenuWrapper>
        <UserAvatar />
        <HeaderMenu />
      </MenuWrapper>
    </StyledHeader>
  );
}

export default Header;
