import SearchInput from '../../ui/SearchInput';
import SortBy from '../../ui/SortBy';
import TableOperations from '../../ui/TableOperations';

function GuestsTableOperations() {
  return (
    <TableOperations>
      <SearchInput placeholder="Search guests..." />
      <SortBy
        options={[
          {
            value: 'fullName-asc',
            label: 'Sort by fullName (A-Z)',
          },
          { value: 'fullName-desc', label: 'Sort by fullName (Z-A)' },
        ]}
      />
    </TableOperations>
  );
}

export default GuestsTableOperations;
