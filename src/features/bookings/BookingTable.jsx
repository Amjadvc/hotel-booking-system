import BookingRow from './BookingRow';
import Table from '../../ui/Table';
import Menus from '../../ui/Menus';
import Spinner from '../../ui/Spinner';
import Empty from '../../ui/Empty';
import { useBooking } from './useBooking';
import Pagination from '../../ui/Pagination';
import styled from 'styled-components';

const ScrollWrapper = styled.div`
  overflow-x: auto;
  width: 100%;
  position: relative;
  scroll-behavior: smooth;

  scrollbar-width: thin;
  scrollbar-color: var(--color-brand-600) var(--color-grey-100);
`;

function BookingTable() {
  const { bookings, isLoading, count } = useBooking();

  if (isLoading) {
    return <Spinner />;
  }

  if (!bookings.length) return <Empty resourceName="bookings" />;

  return (
    <Menus>
      <ScrollWrapper>
        <Table columns="0.6fr 2fr 2.4fr 1.4fr 1fr 3.2rem">
          <Table.Header>
            <div>Cabin</div>
            <div>Guest</div>
            <div>Dates</div>
            <div>Status</div>
            <div>Amount</div>
            <div></div>
          </Table.Header>

          <Table.Body
            data={bookings}
            render={(booking) => (
              <BookingRow key={booking.id} booking={booking} />
            )}
          />
          <Table.Footer>
            <Pagination count={count} />
          </Table.Footer>
        </Table>
      </ScrollWrapper>
    </Menus>
  );
}

export default BookingTable;
