import type { ReactNode } from 'react';
import { AppServicesContext } from './appServicesContextValue';
import type { AppServices } from '../services/appServices';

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
