import styled from 'styled-components';

const TableOperations = styled.div`
  display: flex;
  align-items: center;
  gap: 1.6rem;

  @media (max-width: 1200px) {
    flex-direction: column;
    gap: 2rem;
  }
`;

export default TableOperations;
