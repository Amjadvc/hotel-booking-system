import styled from 'styled-components';
import { HiTrash } from 'react-icons/hi2';
import Table from '../../ui/Table';
import Menus from '../../ui/Menus';
import Modal from '../../ui/Modal';
import ConfirmDelete from '../../ui/ConfirmDelete';
import { formatShortDate } from '../../utils/helpers';
import useDeleteGuest from './useDeleteGuest';

const Guest = styled.div`
  font-size: 1.6rem;
  font-weight: 600;
  color: var(--color-grey-600);
  font-family: 'Sono';
`;

const GuestSecondary = styled(Guest)`
  font-weight: 500;
  color: var(--color-grey-500);
  font-size: 1.4rem;
`;

const GuestWithFlag = styled.div`
  display: flex;
  align-items: center;
  gap: 0.8rem;
  font-size: 1.6rem;
  font-weight: 600;
  color: var(--color-grey-600);
  font-family: 'Sono';
`;

const Flag = styled.img`
  width: 24px;
  height: 16px;
  object-fit: cover;
  border-radius: 3px;
`;

function GuestRow({
  guest: { id: guestId, created_at, fullName, email, nationality, countryFlag },
}) {
  const { isDeleting, deleteGuest } = useDeleteGuest();

  return (
    <Table.Row>
      <Guest>{fullName}</Guest>
      <GuestSecondary>{email}</GuestSecondary>
      <GuestWithFlag>
        {countryFlag && <Flag src={countryFlag} alt={nationality} />}
        <span>{nationality}</span>
      </GuestWithFlag>

      <GuestSecondary>{formatShortDate(created_at)}</GuestSecondary>

      <Modal>
        <Menus.Menu>
          <Modal.Open opens="delete">
            <Menus.Button icon={<HiTrash />} $type="deleteGuest" />
          </Modal.Open>
        </Menus.Menu>

        <Modal.Window name="delete">
          <ConfirmDelete
            resourceName="guest"
            disabled={isDeleting}
            onConfirm={() => {
              deleteGuest(guestId);
            }}
          />
        </Modal.Window>
      </Modal>
    </Table.Row>
  );
}

export default GuestRow;
