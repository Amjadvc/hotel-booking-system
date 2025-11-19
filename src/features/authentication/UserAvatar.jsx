import styled from 'styled-components';
import { useUser } from './useUser';
import Modal from '../../ui/Modal';
import SpinnerMini from '../../ui/SpinnerMini';
import { useAvatarUpload } from '../../context/AvatarUploadingContext';
const StyledUserAvatar = styled.div`
  display: flex;
  gap: 1.2rem;
  align-items: center;
  font-weight: 500;
  font-size: 1.4rem;
  color: var(--color-grey-600);
  cursor: ${({ disabled }) => (disabled ? 'not-allowed' : 'pointer')};
  pointer-events: ${({ disabled }) => (disabled ? 'none' : 'auto')};
`;

const Avatar = styled.img`
  display: block;
  width: 4rem;
  width: 3.6rem;
  aspect-ratio: 1;
  object-fit: cover;
  object-position: center;
  border-radius: 50%;
  outline: 2px solid var(--color-grey-100);
`;

const AvatarPreview = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  padding-top: 15px;
  max-width: 350px;
  width: 100%;

  @media (max-width: 560px) {
    width: 240px;
  }

  & img {
    width: 100%;
    max-width: 100%;
    max-height: 100%;
    height: auto;
    border-radius: 10px;
  }
`;

function AvatarPreviewWithClose({ avatar }) {
  return (
    <AvatarPreview>
      <img src={avatar || 'default-user.jpg'} alt="User avatar preview" />
    </AvatarPreview>
  );
}

function UserAvatar() {
  const { user } = useUser();
  const { fullName, avatar } = user?.user_metadata || {};
  const { isUploading } = useAvatarUpload();

  const disabled = isUploading;
  return (
    <Modal>
      <StyledUserAvatar disabled={disabled}>
        <Modal.Open opens="avatar">
          {disabled ? (
            <SpinnerMini />
          ) : (
            <Avatar
              src={avatar || 'default-user.jpg'}
              alt={`Avatar of ${fullName}`}
            />
          )}
        </Modal.Open>
        <span>{fullName}</span>
      </StyledUserAvatar>

      <Modal.Window name="avatar">
        <AvatarPreviewWithClose avatar={avatar} />
      </Modal.Window>
    </Modal>
  );
}

export default UserAvatar;
