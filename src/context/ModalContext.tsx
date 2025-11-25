import React, {createContext, useContext, useState, useMemo, type ReactNode} from 'react';
import type {ModalContextType, ModalState} from "../types/movie.ts";

// 1. Context'i Oluşturun
const ModalContext = createContext<ModalContextType | undefined>(undefined);

// Başlangıç State'i
const INITIAL_STATE: ModalState = {
    isOpen: false,
    selectedMovieId: null,
};

interface ModalProviderProps {
    children: ReactNode;
}

export const ModalProvider: React.FC<ModalProviderProps> = ({children}) => {
    const [modalState, setModalState] = useState<ModalState>(INITIAL_STATE);

    // 2. Eylem Fonksiyonları

    // Modal'ı açar ve ID'yi kaydeder
    const openModal = (id: string) => {
        setModalState({
            isOpen: true,
            selectedMovieId: id,
        });
    };

    // Modal'ı kapatır
    const closeModal = () => {
        setModalState({
            isOpen: false,
            selectedMovieId: null, // Güvenlik için ID'yi de sıfırla
        });
    };

    // 3. Context Değerini Oluşturun (Performans için useMemo kullanıldı)
    const contextValue = useMemo(() => ({
        ...modalState,
        openModal,
        closeModal,
    }), [modalState]);

    return (
        <ModalContext.Provider value={contextValue}>
            {children}
        </ModalContext.Provider>
    );
};

// 4. Hook Oluşturun (Bileşenlerde kolay kullanım için)
export const useDetailModal = () => {
    const context = useContext(ModalContext);
    if (context === undefined) {
        throw new Error('useDetailModal, ModalProvider içinde kullanılmalıdır.');
    }
    return context;
};