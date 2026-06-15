import { useVirtualizer } from '@tanstack/react-virtual';
import { memo, useLayoutEffect, useMemo, useRef } from 'react';
import type { Country } from '../../types';
import { createYearDataMap, getPopulationForYear } from '../../utils/data-transformers';
import { CountryCard } from '../country-card/country-card';

import styles from './country-list.module.css';

type CountryListProps = {
  countries: Country[];
  searchQuery: string;
  selectedColumns: string[];
  selectedRegion: string;
  selectedYear: number;
  sortField: 'name' | 'population';
  sortOrder: 'asc' | 'desc';
  onYearChange: (year: number) => void;
};

const LIST_GAP = 16;
const CARD_BASE_HEIGHT = 120;
const TABLE_ROW_HEIGHT = 37;

export const CountryList = memo(function CountryList({
  countries,
  searchQuery,
  selectedColumns,
  selectedRegion,
  selectedYear,
  sortField,
  sortOrder,
}: CountryListProps) {
  const parentRef = useRef<HTMLDivElement>(null);

  const filteredCountries = useMemo(() => {
    const normalizedQuery = searchQuery.toLowerCase();

    return countries
      .filter((country) => {
        const matchesSearch = country.id.toLowerCase().includes(normalizedQuery);
        const matchesRegion =
          !selectedRegion || country.data.some((entry) => entry.region === selectedRegion);
        return matchesSearch && matchesRegion;
      })
      .sort((a, b) => {
        if (sortField === 'name') {
          return sortOrder === 'asc' ? a.id.localeCompare(b.id) : b.id.localeCompare(a.id);
        }

        const popA = getPopulationForYear(createYearDataMap(a.data), selectedYear) || 0;
        const popB = getPopulationForYear(createYearDataMap(b.data), selectedYear) || 0;
        return sortOrder === 'asc' ? popA - popB : popB - popA;
      });
  }, [countries, searchQuery, selectedRegion, selectedYear, sortField, sortOrder]);

  const estimatedRowHeight = CARD_BASE_HEIGHT + selectedColumns.length * TABLE_ROW_HEIGHT;

  const rowVirtualizer = useVirtualizer({
    count: filteredCountries.length,
    getScrollElement: () => parentRef.current,
    estimateSize: () => estimatedRowHeight,
    overscan: 5,
    gap: LIST_GAP,
    getItemKey: (index) => filteredCountries[index].id,
  });

  useLayoutEffect(() => {
    rowVirtualizer.measure();
  }, [selectedColumns]); // remeasure rows when visible columns change

  const virtualItems = rowVirtualizer.getVirtualItems();

  return (
    <div ref={parentRef} className={styles.countryList}>
      <div
        className={styles.virtualList}
        style={{ height: `${rowVirtualizer.getTotalSize()}px` }}
      >
        {virtualItems.map((virtualRow) => {
          const country = filteredCountries[virtualRow.index];

          return (
            <div
              key={country.id}
              data-index={virtualRow.index}
              ref={rowVirtualizer.measureElement}
              className={styles.virtualRow}
              style={{ transform: `translateY(${virtualRow.start}px)` }}
            >
              <CountryCard
                country={country}
                selectedYear={selectedYear}
                selectedColumns={selectedColumns}
              />
            </div>
          );
        })}
      </div>
    </div>
  );
});
