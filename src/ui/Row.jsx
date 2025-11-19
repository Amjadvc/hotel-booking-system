import styled, { css } from 'styled-components';

const Row = styled.div`
  display: flex;

  @media (max-width: ${(props) => props.$columnBreakpoint || '768px'}) {
    flex-direction: column;
    gap: 2rem;
  }

  ${(props) =>
    props.$type === 'horizontal' &&
    css`
      justify-content: space-between;
      align-items: center;
    `}
  ${(props) =>
    props.$type === 'virtical' &&
    css`
      flex-direction: column;
      gap: 1.6rem;
    `}
`;

Row.defaultProps = {
  $type: 'virtical',
  $columnBreakpoint: '768px',
};
export default Row;
