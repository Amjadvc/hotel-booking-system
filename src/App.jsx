import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';

import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { ReactQueryDevtools } from '@tanstack/react-query-devtools';
import { Toaster } from 'react-hot-toast';

import Dashboard from './pages/Dashboard';
import Bookings from './pages/Bookings';
import Booking from './features/bookings/Booking';
import Cabins from './pages/Cabins';
import Login from './pages/Login';
import PageNotFound from './pages/PageNotFound';
import Settings from './pages/Settings';
import Users from './pages/Users';
import Account from './pages/Account';
import GlobalStyles from './styles/GlobalStyles';
import AppLayout from './ui/AppLayout';
import Checkin from './pages/CheckIn';
import ProtactRoute from './ui/ProtactRoute';
import { DarkModeProvider } from './context/DarkModeContext';
import Guests from './pages/Guests';
import CreateBooking from './pages/CreateBooking';
import { AvatarUploadingProvider } from './context/AvatarUploadingContext';

//1- Create a client
const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 0,
    },
  },
});

function App() {
  return (
    //2- Provide the client to your App
    <DarkModeProvider>
      <AvatarUploadingProvider>
        <QueryClientProvider client={queryClient}>
          <ReactQueryDevtools initialIsOpen={false} />
          <GlobalStyles />
          <BrowserRouter>
            <Routes>
              <Route
                element={
                  <ProtactRoute>
                    <AppLayout />
                  </ProtactRoute>
                }
              >
                <Route index element={<Navigate replace to="dashboard" />} />
                <Route path="dashboard" element={<Dashboard />} />
                <Route path="create-booking" element={<CreateBooking />} />
                <Route path="bookings" element={<Bookings />} />
                <Route path="bookings/:id" element={<Booking />} />
                <Route path="checkin/:id" element={<Checkin />} />
                <Route path="cabins" element={<Cabins />} />
                <Route path="guests" element={<Guests />} />
                <Route path="users" element={<Users />} />
                <Route path="settings" element={<Settings />} />
                <Route path="account" element={<Account />} />
              </Route>
              <Route path="login" element={<Login />} />
              <Route path="*" element={<PageNotFound />} />
            </Routes>
          </BrowserRouter>
          <Toaster
            position="top-center"
            gutter={8}
            containerStyle={{ margin: '8px' }}
            toastOptions={{
              success: {
                duration: 3000,
              },
              error: {
                duration: 3000,
              },

              style: {
                fontSize: '16px',
                maxWidth: '500px',
                padding: '16px 24px',
                backgroundColor: 'var(--color-grey-0)',
                color: 'var(--color-grey-700)',
              },
            }}
          />
        </QueryClientProvider>
      </AvatarUploadingProvider>
    </DarkModeProvider>
  );
}

export default App;
