import { useSearchParams } from 'react-router-dom';
import CabinRow from './CabinRow';
import { useCabins } from './useCabins';
import Menus from '../../ui/Menus';
import Table from '../../ui/Table';
import Empty from '../../ui/Empty';
import styled from 'styled-components';

const ScrollWrapper = styled.div`
  overflow-x: auto;
  width: 100%;
  position: relative;
  scroll-behavior: smooth;

  scrollbar-width: thin;
  scrollbar-color: var(--color-brand-600) var(--color-grey-100);
`;

function CabinTable() {
  const { cabins } = useCabins();
  const [searchParams] = useSearchParams();

  if (!cabins) return <Empty resourceName="cabins" />;

  //1)FILTER
  const filterValue = searchParams.get('discount') || 'all';

  let filteredCabin;

  if (filterValue === 'no-discount') {
    filteredCabin = cabins.filter((cabin) => cabin.discount === 0);
  } else if (filterValue === 'with-discount') {
    filteredCabin = cabins.filter((cabin) => cabin.discount > 0);
  } else {
    filteredCabin = cabins;
  }

  //2)Sort
  const sortBy = searchParams.get('sortBy') || 'startDate-asc';
  const [field, direction] = sortBy.split('-');

  const sortedCabins = [...filteredCabin].sort((a, b) =>
    compareValues(a, b, field, direction),
  );

  function compareValues(a, b, field, direction) {
    const modifier = direction === 'asc' ? 1 : -1;
    const aValue = a[field];
    const bValue = b[field];

    if (typeof aValue === 'string' && typeof bValue === 'string') {
      return (
        aValue.localeCompare(bValue, undefined, {
          numeric: true,
          sensitivity: 'base',
        }) * modifier
      );
    }

    if (typeof aValue === 'number' && typeof bValue === 'number') {
      return (aValue - bValue) * modifier;
    }

    return 0;
  }

  return (
    <Menus>
      <ScrollWrapper>
        <Table columns="0.6fr 1.8fr 2.2fr 1fr 1fr 1fr" minWidth="700px">
          <Table.Header>
            <div></div>
            <div>Cabin</div>
            <div>Capacity</div>
            <div>Price</div>
            <div>Discount</div>
            <div></div>
            <div></div>
          </Table.Header>

          <Table.Body
            data={sortedCabins}
            render={(cabin) => <CabinRow cabin={cabin} key={cabin.id} />}
          />
        </Table>
      </ScrollWrapper>
    </Menus>
  );
}

export default CabinTable;
