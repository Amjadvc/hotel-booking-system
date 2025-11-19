import { useNavigate } from 'react-router-dom';
import { useUser } from '../features/authentication/useUser';
import Spinner from './Spinner';
import { useEffect } from 'react';
import styled from 'styled-components';

const FullPage = styled.div`
  height: 100vh;
  background-color: var(--color-gray-50);
  display: flex;
  align-items: center;
  justify-content: center;
`;

function ProtactRoute({ children }) {
  const navigate = useNavigate();

  //1. Laod the authenticated user
  const { isLoading, isAuthenticated } = useUser();

  //2. If there is No authenticated user, redirect to the /login
  useEffect(
    function () {
      if (!isLoading && !isAuthenticated) {
        navigate('/login');
      }
    },
    [isLoading, isAuthenticated, navigate],
  );

  //3. While loading, show a spinner
  if (isLoading)
    return (
      <FullPage>
        <Spinner />;
      </FullPage>
    );

  //4. If there is a user, render the app
  if (isAuthenticated) return children;
}

export default ProtactRoute;
