import styled from 'styled-components';

const Wrapper = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 1rem;
  padding: 2rem 1rem;
  background-color: var(--color-grey-0);
  border: 1px solid var(--color-grey-200);
  border-radius: 12px;
  text-align: center;
  margin-top: 2rem;

  @media (max-width: 600px) {
    padding: 2rem 1.5rem;
  }
`;

const IconBox = styled.div`
  font-size: 3rem;
  color: var(--color-brand-600);
  display: flex;
  justify-content: center;
  align-items: center;
`;

const Message = styled.p`
  font-size: 1.8rem;
  font-weight: 500;
  color: var(--color-grey-700);

  @media (max-width: 600px) {
    font-size: 1.6rem;
  }
`;

function EmptyState({ icon, message }) {
  return (
    <Wrapper>
      <IconBox>{icon}</IconBox>
      <Message>{message}</Message>
    </Wrapper>
  );
}

export default EmptyState;
