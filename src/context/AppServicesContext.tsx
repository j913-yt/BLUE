import { createContext, useContext, type ReactNode } from 'react';
import type { AppServices } from '../services/appServices';

const AppServicesContext = createContext<AppServices | undefined>(undefined);

export function AppServicesProvider(props: {
  readonly services: AppServices;
  readonly children: ReactNode;
}) {
  return (
    <AppServicesContext.Provider value={props.services}>
      {props.children}
    </AppServicesContext.Provider>
  );
}

export function useAppServices(): AppServices {
  const services = useContext(AppServicesContext);
  if (services === undefined) {
    throw new Error('useAppServices must be used within an AppServicesProvider');
  }
  return services;
}
