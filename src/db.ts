// src/db.ts
import Dexie, {type Table} from 'dexie';
import type {WatchlistItem} from './types/movie';

export class MovieHubDatabase extends Dexie {
    // Buradaki 'watchlist!' tanımı önemlidir.
    watchlist!: Table<WatchlistItem, number>;

    constructor() {
        super('MovieHubDB');

        // Burası KRİTİK: Tablonun tanımı burada yapılmalı.
        this.version(1).stores({
            watchlist: 'id, title, isWatched, addedAt' // Indexlenen alanları listeledik
        });
    }
}

export const db = new MovieHubDatabase();