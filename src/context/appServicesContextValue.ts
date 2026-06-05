import { createContext } from 'react';
import type { AppServices } from '../services/appServices';

export const AppServicesContext = createContext<AppServices | undefined>(undefined);
