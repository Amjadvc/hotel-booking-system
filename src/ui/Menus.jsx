import { createContext, useContext, useState } from 'react';
import { HiEllipsisVertical } from 'react-icons/hi2';
import styled, { css } from 'styled-components';
import { useOutsideClick } from '../hooks/useOutsideClick';

const Menu = styled.div`
  position: relative;
  display: flex;
  align-items: center;
  justify-content: flex-end;
`;

const StyledToggle = styled.button`
  background: none;
  border: none;
  padding: 0.4rem;
  border-radius: var(--border-radius-sm);
  transform: translateX(0.8rem);
  transition: all 0.2s;

  &:hover {
    background-color: var(--color-grey-100);
  }

  & svg {
    width: 2.4rem;
    height: 2.4rem;
    color: var(--color-grey-700);
  }
`;

const StyledList = styled.ul`
  position: absolute;
  z-index: 10;
  background-color: var(--color-grey-0);
  box-shadow: var(--shadow-md);
  border-radius: var(--border-radius-md);
  right: 0;
  top: 40px;
  /* reset browser default ul styles */
  margin: 0;
  padding: 0;
  list-style: none;

  /* make sure no bullets or extra spacing appear on li children */
`;

const StyledButton = styled.button`
  width: 100%;
  min-width: 187px;
  text-align: left;
  background: none;
  border: none;
  padding: 1.2rem 2.4rem;
  font-size: 1.4rem;
  transition: all 0.2s;

  display: flex;
  align-items: center;
  gap: 1.6rem;

  &:hover {
    background-color: var(--color-grey-50);
  }

  & svg {
    width: 1.6rem;
    height: 1.6rem;
    color: var(--color-grey-400);
    transition: all 0.3s;
  }

  ${(props) =>
    props.$type === 'deleteGuest' &&
    css`
      /* justify-content: flex-end; */
      min-width: unset;
      display: flex;
      justify-content: center;
      align-items: center;
    `}
`;

const MenuesContext = createContext();

function Menus({ children }) {
  const [openId, setOpenID] = useState(null);

  const close = () => setOpenID(null);
  const open = (id) => setOpenID(id);

  return (
    <MenuesContext.Provider value={{ openId, open, close }}>
      {children}
    </MenuesContext.Provider>
  );
}

function Toggle({ id }) {
  const { openId, open, close } = useContext(MenuesContext);

  function handleClick(e) {
    e.stopPropagation();
    openId === '' || openId !== id ? open(id) : close();
  }

  return (
    <StyledToggle onClick={handleClick}>
      <HiEllipsisVertical />
    </StyledToggle>
  );
}

function List({ id, children }) {
  const { openId, position, close } = useContext(MenuesContext);
  const ref = useOutsideClick(close, false);

  if (openId !== id) return null;

  return (
    <StyledList position={position} ref={ref}>
      {children}
    </StyledList>
  );
}

function Button({ children, icon, onClick, $type }) {
  const { close } = useContext(MenuesContext);

  function handleClicks() {
    onClick?.();
    close();
  }

  if ($type)
    return (
      <StyledButton onClick={handleClicks} $type={$type}>
        <span> {icon}</span>
        {children && <span>{children}</span>}
      </StyledButton>
    );

  return (
    <li>
      <StyledButton onClick={handleClicks} $type={$type}>
        <span> {icon}</span>
        {children && <span>{children}</span>}
      </StyledButton>
    </li>
  );
}

Menus.Menu = Menu;
Menus.Toggle = Toggle;
Menus.List = List;
Menus.Button = Button;

export default Menus;
