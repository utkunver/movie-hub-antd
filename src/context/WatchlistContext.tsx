import React, {createContext, useContext} from 'react';
import type {Movie, WatchlistItem, WatchlistContextType} from '../types/movie';
import {db} from '../db'; // Veritabanımızı import ettik
import {useLiveQuery} from 'dexie-react-hooks'; // React entegrasyonu

const WatchlistContext = createContext<WatchlistContextType | undefined>(undefined);

export const WatchlistProvider: React.FC<React.PropsWithChildren<object>> = ({children}) => {

    // SİHİR BURADA: useLiveQuery
    // useLiveQuery, veritabanındaki değişiklikleri dinler ve watchlist'i otomatik günceller.
    // useEffect veya useState kullanmanıza gerek kalmaz!
    const watchlist = useLiveQuery(
        () => db.watchlist.toArray(), // Tüm listeyi dizi olarak getir
        [] // Bağımlılıklar (boş dizi = sadece db değiştiğinde çalış)
    ) ?? []; // Veri yüklenene kadar boş dizi döndür


    // --- Eylemler (Actions) ---
    // Artık işlemler Asenkron (Promise) olduğu için 'async' kullanabiliriz ama
    // UI güncellemeleri useLiveQuery sayesinde otomatik olacak.

    const addMovie = async (movie: Movie) => {
        // Film zaten var mı kontrol et (Dexie ile)
        console.log(movie.id)
        const exists = await db.watchlist.get(movie.id);
        if (exists) {
            // Antd message veya alert kullanabilirsiniz
            alert(`${movie.title} zaten listede.`);
            return;
        }

        const newItem: WatchlistItem = {
            ...movie,
            isWatched: false,
            addedAt: Date.now(),
        };

        // Veritabanına ekle
        await db.watchlist.add(newItem);
    };

    const removeMovie = async (id: number) => {
        // Veritabanından sil
        await db.watchlist.delete(id);
    };

    const toggleWatched = async (id: number) => {
        // Önce mevcut öğeyi bul
        const item = await db.watchlist.get(id);
        if (item) {
            // Güncelle
            await db.watchlist.update(id, {isWatched: !item.isWatched});
        }
    };

    return (
        <WatchlistContext.Provider value={{watchlist, addMovie, removeMovie, toggleWatched}}>
            {children}
        </WatchlistContext.Provider>
    );
};

export const useWatchlist = () => {
    const context = useContext(WatchlistContext);
    if (context === undefined) {
        throw new Error('useWatchlist, WatchlistProvider içinde kullanılmalıdır.');
    }
    return context;
};