import React, {createContext, useContext} from 'react';
import type {Movie, WatchlistItem, WatchlistContextType} from '../types/movie';
import {db} from '../db'; // Veritabanımızı import ettik
import {useLiveQuery} from 'dexie-react-hooks'; // React entegrasyonu
import {message} from 'antd'; // 🔥 Ant Design message'ı import ettik

const WatchlistContext = createContext<WatchlistContextType | undefined>(undefined);

export const WatchlistProvider: React.FC<React.PropsWithChildren<object>> = ({children}) => {

    // useLiveQuery, veritabanındaki değişiklikleri dinler ve watchlist'i otomatik günceller.
    // useEffect veya useState kullanmanıza gerek kalmaz!
    const watchlist = useLiveQuery(
        () => db.watchlist.toArray(), // Tüm listeyi dizi olarak getir
        [] // Bağımlılıklar (boş dizi = sadece db değiştiğinde çalış)
    ) ?? []; // Veri yüklenene kadar boş dizi döndür


    // --- Eylemler (Actions) ---
    // Artık işlemler Asenkron (Promise) olduğu için 'async' kullanabiliriz ama
    // UI güncellemeleri useLiveQuery sayesinde otomatik olacak.

    // Ekleme mantığı ve mesaj burada.
    const addMovie = async (movie: Movie) => {
        // Film zaten var mı kontrol et
        const exists = await db.watchlist.get(movie.id);
        if (exists) {
            message.warning(`${movie.title} zaten listenizde.`); // Mesaj eklendi
            return;
        }

        // WatchlistItem objesini oluşturma (Duplication'ı önler)
        const newItem: WatchlistItem = {
            id: movie.id,
            title: movie.title,
            poster_path: movie.poster_path,
            release_date: movie.release_date,
            vote_average: movie.vote_average,
            overview: movie.overview,
            isWatched: false,
            addedAt: Date.now(), // Timestamp olarak kaydet
        };

        // Veritabanına ekle
        await db.watchlist.add(newItem);
        message.success(`${movie.title} listeye eklendi!`); // Mesaj eklendi
    };

    // Çıkarma mantığı ve mesaj burada.
    const removeMovie = async (id: number) => {
        // Silmeden önce filmin başlığını al (mesaj göstermek için)
        const item = await db.watchlist.get(id);
        if (item) {
            await db.watchlist.delete(id);
            message.info(`${item.title} listeden çıkarıldı.`); // Mesaj eklendi
        }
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