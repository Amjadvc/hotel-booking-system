import { createContext, useContext, useState } from 'react';

const AvatarUploadingContext = createContext();

function AvatarUploadingProvider({ children }) {
  const [isUploading, setIsUploading] = useState(false);
  return (
    <AvatarUploadingContext.Provider value={{ isUploading, setIsUploading }}>
      {children}
    </AvatarUploadingContext.Provider>
  );
}

function useAvatarUpload() {
  const context = useContext(AvatarUploadingContext);
  if (context === undefined)
    throw new Error(
      'AvatarUploadingContext was used outside of DarkModeProvider',
    );

  return context;
}

export { useAvatarUpload, AvatarUploadingProvider };
