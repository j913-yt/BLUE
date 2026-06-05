import { useContext } from 'react';
import { AppServicesContext } from './appServicesContextValue';
import type { AppServices } from '../services/appServices';

export function useAppServices(): AppServices {
  const services = useContext(AppServicesContext);
  if (services === undefined) {
    throw new Error('useAppServices must be used within an AppServicesProvider');
  }
  return services;
}
