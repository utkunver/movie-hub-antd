import React, {createContext, useContext, useState} from "react";

type MovieContextType = {
    selectedMovieId: string | null;
    setSelectedMovieId: React.Dispatch<React.SetStateAction<string | null>>;
};

const SelectedMovieContext = createContext<MovieContextType | undefined>(undefined)

export const SelectedMovieProvider: React.FC<React.PropsWithChildren<object>> = ({children}) => {
    const [selectedMovieId, setSelectedMovieId] = useState<string | null>(null);
    const contextValue: MovieContextType = {
        selectedMovieId,
        setSelectedMovieId
    }
    return (
        <SelectedMovieContext.Provider value={contextValue}>
            {children}
        </SelectedMovieContext.Provider>
    )
}

// eslint-disable-next-line react-refresh/only-export-components
export const useSelectedMovieContext = () => {
    const context = useContext(SelectedMovieContext);
    if (!context) {
        throw new Error("useMovie must be used within Movie.");
    }
    return context;
}