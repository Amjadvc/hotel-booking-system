import styled from 'styled-components';
import { NavLink } from 'react-router-dom';
import {
  HiChevronRight,
  HiOutlineCalendarDays,
  HiOutlineCog6Tooth,
  HiOutlineHome,
  HiOutlineHomeModern,
  HiOutlineUsers,
} from 'react-icons/hi2';

import { MdCardTravel } from 'react-icons/md';
import { useState } from 'react';
import { VscDash } from 'react-icons/vsc';

const NavList = styled.ul`
  display: flex;
  flex-direction: column;
  gap: 0.8rem;
`;

const StyledNavLink = styled(NavLink)`
  width: 100%;
  &:link,
  &:visited {
    display: flex;
    align-items: center;
    gap: 1.2rem;

    color: var(--color-grey-600);
    font-size: 1.6rem;
    font-weight: 500;
    padding: 1.2rem 2.4rem;
    transition: all 0.3s;
  }

  /* This works because react-router places the active class on the active NavLink */
  &:hover,
  &:active,
  &.active:link,
  &.active:visited {
    color: var(--color-grey-800);
    background-color: var(--color-grey-50);
    border-radius: var(--border-radius-sm);
  }

  & svg {
    width: 2.4rem;
    height: 2.4rem;
    color: var(--color-grey-400);
    transition: all 0.3s;
  }

  &:hover svg,
  &:active svg,
  &.active:link svg,
  &.active:visited svg {
    color: var(--color-brand-600);
  }
`;

const StyledInnerNavLink = styled(NavLink)`
  display: flex;
  align-items: center;
  gap: 1rem;
  color: var(--color-grey-600);
  font-size: 1.5rem;
  font-weight: 500;
  padding: 0.5rem 2.4rem;
  transition: all 0.3s;
  justify-content: left;

  & svg.icon {
    width: 2.4rem;
    height: 2.4rem;
    color: var(--color-grey-400);
    transition: all 0.3s;
  }

  &:hover svg.icon,
  &.active svg.icon {
    color: var(--color-brand-600);
  }
`;

const DropdownButton = styled.button`
  display: flex;
  align-items: center;
  width: 100%;
  background: none;
  border: none;
  cursor: pointer;

  & svg {
    transition: transform 0.3s ease;
  }
`;

const SubMenu = styled.ul`
  display: flex;
  flex-direction: column;
  justify-content: center;
  gap: 1rem;
  overflow: hidden;
  padding: 14px 0 2px;
  padding: ${(props) => (props.open ? '14px 0 2px' : '0')};
  max-height: 200px;
  max-height: ${(props) => (props.open ? '200px' : '0')};
  transition: all 0.3s ease;
`;

function MainNav() {
  const [openMenu, setOpenMenu] = useState(null);

  function closeAllMenus() {
    setOpenMenu(null);
  }

  return (
    <nav>
      <NavList>
        <li>
          <StyledNavLink to="/dashboard" onClick={closeAllMenus}>
            <HiOutlineHome />
            <span>Home</span>
          </StyledNavLink>
        </li>

        <li>
          <DropdownButton
            onClick={() =>
              setOpenMenu(openMenu === 'bookings' ? null : 'bookings')
            }
          >
            <StyledNavLink to="/bookings">
              <span
                style={{ display: 'flex', alignItems: 'center', gap: '1.2rem' }}
              >
                <HiOutlineCalendarDays className="icon" />
                Bookings
                <HiChevronRight
                  style={{
                    transform:
                      openMenu === 'bookings'
                        ? 'rotate(90deg)'
                        : 'rotate(0deg)',
                    width: '1.5rem',
                  }}
                />
              </span>
            </StyledNavLink>
          </DropdownButton>

          <SubMenu open={openMenu === 'bookings'}>
            <li>
              <StyledInnerNavLink to="/bookings">
                <VscDash className="icon" />
                <span>All bookings</span>
              </StyledInnerNavLink>
            </li>
            <li>
              <StyledInnerNavLink to="/create-booking">
                <VscDash className="icon" />
                <span>Create booking</span>
              </StyledInnerNavLink>
            </li>
          </SubMenu>
        </li>
        <li>
          <StyledNavLink to="/cabins" onClick={closeAllMenus}>
            <HiOutlineHomeModern />
            <span>Cabins</span>
          </StyledNavLink>
        </li>
        <li>
          <StyledNavLink to="/guests" onClick={closeAllMenus}>
            <MdCardTravel />
            <span>Guests</span>
          </StyledNavLink>
        </li>
        <li>
          <StyledNavLink to="/users" onClick={closeAllMenus}>
            <HiOutlineUsers />
            <span>Users</span>
          </StyledNavLink>
        </li>
        <li>
          <StyledNavLink to="/settings" onClick={closeAllMenus}>
            <HiOutlineCog6Tooth />
            <span>Settings</span>
          </StyledNavLink>
        </li>
      </NavList>
    </nav>
  );
}

export default MainNav;
