'use client';

import { createContext, useContext, useState, ReactNode } from 'react';

interface ApplicationContextType {
  isOpen: boolean;
  openModal: () => void;
  closeModal: () => void;
}

const ApplicationContext = createContext<ApplicationContextType>({
  isOpen: false,
  openModal: () => {},
  closeModal: () => {},
});

export function ApplicationProvider({ children }: { children: ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <ApplicationContext.Provider
      value={{
        isOpen,
        openModal: () => setIsOpen(true),
        closeModal: () => setIsOpen(false),
      }}
    >
      {children}
    </ApplicationContext.Provider>
  );
}

export function useApplication() {
  return useContext(ApplicationContext);
}
