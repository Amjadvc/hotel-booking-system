import styled from 'styled-components';
import { useRecentBookings } from './useRecentBookings';
import Spinner from '../../ui/Spinner';
import { useRecentStys } from './useRecentStys';
import Stats from './Stats';
import { useCabins } from '../cabins/useCabins';
import SalesChart from './SalesChart';
import DurationChart from './DurationChart';
import TodayActivity from '../check-in-out/TodayActivity';

const StyledDashboardLayout = styled.div`
  display: flex;
  flex-direction: column;
  gap: 2.4rem;
`;

const StyledTodayDuration = styled.div`
  display: flex;
  gap: 2.4rem;

  @media (max-width: 1400px) {
    flex-direction: column;
  }
`;

function DashboardLayout() {
  const { isLoading, bookings, numDays } = useRecentBookings();
  const { isLoadingStayes, confirmedStays } = useRecentStys();
  const { cabins, isLoading2 } = useCabins();

  if (isLoading || isLoadingStayes || isLoading2) return <Spinner />;

  return (
    <StyledDashboardLayout>
      <Stats
        bookings={bookings}
        confirmedStays={confirmedStays}
        cabinsNum={cabins?.length}
        numDays={numDays}
      />
      <StyledTodayDuration>
        <TodayActivity />
        <DurationChart confirmedStays={confirmedStays} />
      </StyledTodayDuration>
      <SalesChart bookings={bookings} numDays={numDays} />
    </StyledDashboardLayout>
  );
}

export default DashboardLayout;
