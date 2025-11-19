import CabinTable from '../features/cabins/CabinTable';
import Heading from '../ui/Heading';
import Row from '../ui/Row';

import AddCabin from '../features/cabins/AddCabin';
import CabinTableOperations from '../features/cabins/CabinTableOperations';
import { useCabins } from '../features/cabins/useCabins';
import Spinner from '../ui/Spinner';
import Empty from '../ui/Empty';

function Cabins() {
  const { cabins, isLoading } = useCabins();
  return (
    <>
      <Row $type="horizontal" $columnBreakpoint="1200px">
        <Heading as="h1">All cabins</Heading>
        <CabinTableOperations />
      </Row>
      <Row>
        {isLoading ? (
          <Spinner />
        ) : !cabins ? (
          <Empty resourceName="cabins" />
        ) : (
          <>
            <CabinTable />
            <AddCabin />
          </>
        )}
      </Row>
    </>
  );
}

export default Cabins;
