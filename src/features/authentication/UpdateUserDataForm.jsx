import { useState } from 'react';
import imageCompression from 'browser-image-compression';
import Button from '../../ui/Button';
import FileInput from '../../ui/FileInput';
import Form from '../../ui/Form';
import FormRow from '../../ui/FormRow';
import Input from '../../ui/Input';

import { useUser } from './useUser';
import { useUpdateUser } from './useUpdateUser';
import { useAvatarUpload } from '../../context/AvatarUploadingContext';

function UpdateUserDataForm() {
  const {
    user: {
      email,
      user_metadata: { fullName: currentFullName },
    },
  } = useUser();

  const { updateUser, isUpdating } = useUpdateUser();

  const [fullName, setFullName] = useState(currentFullName);
  const [avatar, setAvatar] = useState(null);
  const { setIsUploading } = useAvatarUpload();

  async function handleSubmit(e) {
    e.preventDefault();
    if (!fullName) return;
    setIsUploading(true);

    let compressedAvatar = avatar;
    if (avatar) {
      try {
        const options = {
          maxSizeMB: 0.3,
          maxWidthOrHeight: 600,
          useWebWorker: true,
        };
        compressedAvatar = await imageCompression(avatar, options);
      } catch (error) {
        console.error('Image compression failed:', error);
      }
    }

    // console.log(
    //   `Before: ${(avatar.size / 1024 / 1024).toFixed(2)} MB, After: ${(compressedAvatar.size / 1024 / 1024).toFixed(2)} MB`,
    // );

    updateUser(
      { fullName, avatar: compressedAvatar },
      {
        onSuccess: () => {
          setAvatar(null);
          e.target.reset();
          setIsUploading(false);
        },
        onError: () => {
          setIsUploading(false);
        },
      },
    );
  }

  function handleCancel() {
    setFullName(currentFullName);
    setAvatar(null);
  }

  return (
    <Form onSubmit={handleSubmit}>
      <FormRow label="Email address">
        <Input value={email} disabled />
      </FormRow>
      <FormRow label="Full name">
        <Input
          type="text"
          value={fullName}
          disabled={isUpdating}
          onChange={(e) => setFullName(e.target.value)}
          id="fullName"
        />
      </FormRow>
      <FormRow label="Avatar image">
        <FileInput
          id="avatar"
          disabled={isUpdating}
          accept="image/*"
          onChange={(e) => setAvatar(e.target.files[0])}
        />
      </FormRow>
      <FormRow>
        <Button
          type="reset"
          $variation="secondary"
          disabled={isUpdating}
          onClick={handleCancel}
        >
          Cancel
        </Button>
        <Button disabled={isUpdating}>Update account</Button>
      </FormRow>
    </Form>
  );
}

export default UpdateUserDataForm;
