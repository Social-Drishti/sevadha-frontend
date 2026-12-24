import {
  createContext,
  ReactNode,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from 'react';
import { fetchPage } from '../api/pages';
import type {
  BookingOptions,
  CareProgram,
  CareProgramsData,
  CoverageData,
  SectionRecord,
  ServiceZone,
} from '../data/types';

interface BookingContextValue {
  isOpen: boolean;
  initialProgram: string;
  options: BookingOptions;
  optionsLoading: boolean;
  openBooking: (programId?: string) => void;
  closeBooking: () => void;
}

const BookingContext = createContext<BookingContextValue | null>(null);

function mergeById<T extends { id: string }>(current: T[], incoming: T[]): T[] {
  const map = new Map(current.map((item) => [item.id, item]));
  for (const item of incoming) {
    if (item && item.id) map.set(item.id, item);
  }
  return Array.from(map.values());
}

function collectOptions(sections: SectionRecord[]): BookingOptions {
  let programs: CareProgram[] = [];
  let zones: ServiceZone[] = [];

  for (const section of sections) {
    if (section.type === 'care-programs') {
      const data = section.data as CareProgramsData;
      if (Array.isArray(data.programs)) {
        programs = mergeById(programs, data.programs.filter((p) => p && p.id));
      }
    }
    if (section.type === 'coverage-map') {
      const data = section.data as CoverageData;
      if (Array.isArray(data.zones)) {
        zones = mergeById(zones, data.zones.filter((z) => z && z.id));
      }
    }
  }

  return { programs, zones };
}

export function BookingProvider({ children }: { children: ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);
  const [initialProgram, setInitialProgram] = useState('');
  const [options, setOptions] = useState<BookingOptions>({ programs: [], zones: [] });
  const [optionsLoading, setOptionsLoading] = useState(true);

  useEffect(() => {
    const controller = new AbortController();
    Promise.allSettled([fetchPage('home', controller.signal), fetchPage('services', controller.signal)])
      .then((results) => {
        if (controller.signal.aborted) return;
        const sections = results.flatMap((result) =>
          result.status === 'fulfilled' ? result.value.sections || [] : []
        );
        setOptions(collectOptions(sections));
      })
      .finally(() => {
        if (!controller.signal.aborted) setOptionsLoading(false);
      });
    return () => controller.abort();
  }, []);

  const openBooking = useCallback((programId?: string) => {
    setInitialProgram(programId || '');
    setIsOpen(true);
  }, []);

  const closeBooking = useCallback(() => setIsOpen(false), []);

  const value = useMemo(
    () => ({
      isOpen,
      initialProgram,
      options,
      optionsLoading,
      openBooking,
      closeBooking,
    }),
    [isOpen, initialProgram, options, optionsLoading, openBooking, closeBooking]
  );

  return <BookingContext.Provider value={value}>{children}</BookingContext.Provider>;
}

export function useBooking() {
  const context = useContext(BookingContext);
  if (!context) throw new Error('useBooking must be used inside BookingProvider');
  return context;
}
