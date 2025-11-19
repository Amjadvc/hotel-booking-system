import styled from 'styled-components';
import Logo from './Logo';
import MainNav from './MainNav';
import Uploader from '../data/Uploader';
import { useDarkMode } from '../context/DarkModeContext';
import { useCanvasCircles } from '../hooks/useCanvasCircles';
import { MdMenuOpen } from 'react-icons/md';

const StyledSidebar = styled.aside`
  position: relative;
  background-color: var(--color-grey-0);
  padding: 3.2rem 2.4rem;
  border-right: 1px solid var(--color-grey-100);
  grid-row: 1 / -1;
  display: flex;
  flex-direction: column;
  gap: 3.2rem;
  overflow: hidden;
  //add
  transition: all 0.3s ease;

  @media (max-width: 768px) {
    position: fixed;
    top: 0;
    left: 0;
    width: 25rem;
    height: 100%;
    z-index: 1000;

    transform: translateX(${(props) => (props.$isOpen ? '0' : '-100%')});
    background-color: var(--color-grey-0);
    box-shadow: 2px 0 10px rgba(0, 0, 0, 0.1);
  }
`;

// Make the canvas fill the sidebar
const Canvas = styled.canvas`
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  pointer-events: none; /* so clicks go through the canvas */
`;

const ToggleButton = styled.button`
  display: none;
  outline: none;

  &:hover {
    background-color: var(--color-grey-100);
  }

  @media (max-width: 768px) {
    border: none;
    display: flex;
    position: absolute;
    top: 1.5rem;
    right: 0.5rem;
    background: var(--color-grey-0);
    padding: 0.6rem;
    align-items: center;
    justify-content: center;

    & svg {
      width: 2.6rem;
      height: 2.6rem;
    }

    cursor: pointer;
    z-index: 1100;
  }
`;

function Sidebar({ isOpen, handleToggleSidebar }) {
  const { isDarkMode } = useDarkMode();
  const canvasRef = useCanvasCircles(isDarkMode, 5);

  return (
    <StyledSidebar $isOpen={isOpen}>
      <Canvas ref={canvasRef} />
      <Logo />
      <MainNav />
      {/* <Uploader /> */}

      <ToggleButton onClick={handleToggleSidebar}>
        <MdMenuOpen size={40} color="var(--color-brand-600)" />
      </ToggleButton>
    </StyledSidebar>
  );
}

export default Sidebar;
