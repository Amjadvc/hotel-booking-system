import { HiOutlineBriefcase, HiOutlineChartBar } from 'react-icons/hi';
import Stat from './Stat';
import { HiOutlineBanknotes, HiOutlineCalendarDays } from 'react-icons/hi2';
import { formatCurrency } from '../../utils/helpers';
import styled from 'styled-components';

const StyledStats = styled.div`
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 2rem;

  @media (max-width: 1400px) {
    grid-template-columns: repeat(2, 1fr);
  }

  @media (max-width: 992px) {
    grid-template-columns: 1fr;
  }
`;

function Stats({ bookings, confirmedStays, cabinsNum, numDays }) {
  //1
  const bookingNum = bookings.length;

  //2
  const sales = bookings.reduce((acc, cur) => (acc += cur.totalPrice), 0);

  //3
  const checkIn = confirmedStays?.length;

  //4
  //num checked in nights  / all available nights
  // all available night=num days * num cabins
  const checkedInNights = confirmedStays.reduce(
    (acc, cur) => (acc += cur.numNights),
    0,
  );
  const allAvailableNights = cabinsNum * numDays;
  const occupancy = (checkedInNights / allAvailableNights) * 100;

  return (
    <StyledStats>
      <Stat
        title="Booking"
        color="blue"
        value={bookingNum}
        icon={<HiOutlineBriefcase />}
      />
      <Stat
        title="Sales"
        color="green"
        value={formatCurrency(sales)}
        icon={<HiOutlineBanknotes />}
      />
      <Stat
        title="Check ins"
        color="indigo"
        value={checkIn}
        icon={<HiOutlineCalendarDays />}
      />

      <Stat
        title="Occupancy rate"
        color="yellow"
        value={`${Math.round(occupancy)}%`}
        icon={<HiOutlineChartBar />}
      />
    </StyledStats>
  );
}

export default Stats;
