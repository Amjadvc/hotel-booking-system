import styled from 'styled-components';
import Menus from '../../ui/Menus';
import Table from '../../ui/Table';
import Pagination from '../../ui/Pagination';
import { useGuests } from './useGuests';
import GuestRow from './GuestRow';
import Empty from '../../ui/Empty';

const ScrollWrapper = styled.div`
  overflow-x: auto;
  width: 100%;
  position: relative;
  scroll-behavior: smooth;

  scrollbar-width: thin;
  scrollbar-color: var(--color-brand-600) var(--color-grey-100);
`;

function GuestsTable() {
  const { guests, count } = useGuests();
  // console.log(guests);

  if (!guests) return <Empty resourceName="guests" />;

  return (
    <Menus>
      <ScrollWrapper>
        <Table columns="1fr 1fr 1fr 1fr 3.2rem">
          <Table.Header>
            <div>Full name</div>
            <div>Email</div>
            <div>Nationality</div>
            <div>Registered on</div>
          </Table.Header>
          <Table.Body
            data={guests}
            render={(guest) => <GuestRow key={guest.id} guest={guest} />}
          />
          <Table.Footer>
            <Pagination count={count} />
          </Table.Footer>
        </Table>
      </ScrollWrapper>
    </Menus>
  );
}

export default GuestsTable;
