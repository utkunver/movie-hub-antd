import React, {createContext, useContext, useState} from "react";
import type {SearchTermContextType} from "../types/movie.ts";

// 2. Context'i Oluşturma
// TypeScript'te, createContext'e başlangıç değeri verirken tipini de belirtmeliyiz.
// Eğer başlangıçta null olacaksa, tip olarak MovieContextType | null kullanılır.
const SearchTermContext = createContext<SearchTermContextType | null>(null);

export const SearchTermProvider: React.FC<React.PropsWithChildren<object>> = ({children}) => {
    // State'i burada tanımlıyoruz
    const [searchTerm, setSearchTerm] = useState<string>('');

    // Context'e sağlanacak değer objesi
    const contextValue: SearchTermContextType =
        {
            searchTerm,
            setSearchTerm,
        }
    return (
        <SearchTermContext.Provider value={contextValue}>
            {children}
        </SearchTermContext.Provider>
    )
};

// eslint-disable-next-line react-refresh/only-export-components
export const useSearchTermContext = () => {
    const context = useContext(SearchTermContext);
    if (!context) {
        throw new Error("useSearchTerm must be used within the context");
    }
    return context;
}