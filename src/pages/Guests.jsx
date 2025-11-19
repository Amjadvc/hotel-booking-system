import AddGuest from '../features/guests/AddGuest';
import GuestsTable from '../features/guests/GuestsTable';
import GuestsTableOperations from '../features/guests/GuestsTableOperations';
import { useGuests } from '../features/guests/useGuests';
import Empty from '../ui/Empty';
import Heading from '../ui/Heading';
import Row from '../ui/Row';
import Spinner from '../ui/Spinner';

function Guests() {
  const { guests, isLoading } = useGuests();
  return (
    <>
      <Row $type="horizontal" $columnBreakpoint="1200px">
        <Heading as="h1">All Guests</Heading>
        <GuestsTableOperations />
      </Row>
      <Row>
        {isLoading ? (
          <Spinner />
        ) : !guests ? (
          <Empty resourceName="guests" />
        ) : (
          <>
            <GuestsTable />
            <AddGuest />
          </>
        )}
      </Row>
    </>
  );
}

export default Guests;
