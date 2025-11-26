import React, {createContext, useContext, useState, useMemo, type ReactNode} from 'react';
import type {FilterSortContextType, FilterSortState} from "../types/movie.ts";

// Başlangıç Değerleri
const INITIAL_STATE: FilterSortState = {
    filter: 'all', // Varsayılan olarak hepsini göster
    sort: 'date',  // Varsayılan olarak tarihe göre (en yeni önce) sırala
};

const FilterSortContext = createContext<FilterSortContextType | undefined>(undefined);

interface FilterSortProviderProps {
    children: ReactNode;
}

export const FilterSortProvider: React.FC<FilterSortProviderProps> = ({children}) => {
    const [filterSortState, setFilterSortState] = useState<FilterSortState>(INITIAL_STATE);

    // Güncelleme fonksiyonu
    const setFilterSort = (values: FilterSortState) => {
        // Önceki state ile yeni gelen değerleri birleştir (eğer sadece bir değer değişirse)
        setFilterSortState(prev => ({...prev, ...values}));
    };

    const contextValue = useMemo(() => ({
        ...filterSortState,
        setFilterSort,
    }), [filterSortState]);

    return (
        <FilterSortContext.Provider value={contextValue}>
            {children}
        </FilterSortContext.Provider>
    );
};

export const useFilterSort = () => {
    const context = useContext(FilterSortContext);
    if (context === undefined) {
        throw new Error('useFilterSort, FilterSortProvider içinde kullanılmalıdır.');
    }
    return context;
};