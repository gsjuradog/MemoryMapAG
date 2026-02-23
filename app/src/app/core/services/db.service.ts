import { Injectable } from '@angular/core';
import Dexie, { Table } from 'dexie';
import { v4 as uuidv4 } from 'uuid';

export interface MapData {
    id?: string;
    name: string;
    imageAssetUrl: string;
    createdAt: number;
    updatedAt: number;
    tags: string[];
}

export interface PinData {
    id?: string;
    mapId: string;
    name: string;
    iconId: string;
    x: number;
    y: number;
    createdAt: number;
    updatedAt: number;
}

export interface NoteData {
    id?: string;
    pinId: string;
    title: string;
    content: string;
    createdAt: number;
    updatedAt: number;
}

export class AppDB extends Dexie {
    maps!: Table<MapData, string>;
    pins!: Table<PinData, string>;
    notes!: Table<NoteData, string>;

    constructor() {
        super('MemoryPlaceDB');
        this.version(1).stores({
            maps: '++id, name, createdAt',
            pins: '++id, mapId, name',
            notes: '++id, pinId, title'
        });

        // Auto-generate UUIDs for primary keys during creation if omitted
        this.maps.hook('creating', function (primKey, obj, trans) {
            if (!obj.id) obj.id = uuidv4();
            if (!obj.createdAt) obj.createdAt = Date.now();
            obj.updatedAt = Date.now();
        });

        this.pins.hook('creating', function (primKey, obj, trans) {
            if (!obj.id) obj.id = uuidv4();
            if (!obj.createdAt) obj.createdAt = Date.now();
            obj.updatedAt = Date.now();
        });

        this.notes.hook('creating', function (primKey, obj, trans) {
            if (!obj.id) obj.id = uuidv4();
            if (!obj.createdAt) obj.createdAt = Date.now();
            obj.updatedAt = Date.now();
        });
    }
}

@Injectable({
    providedIn: 'root'
})
export class DbService {
    db: AppDB;

    constructor() {
        this.db = new AppDB();
        this.initializeDefaultData();
    }

    // Pre-populate some mockup data on first load for preview purposes
    private async initializeDefaultData() {
        const mapCount = await this.db.maps.count();
        if (mapCount === 0) {
            const defaultMapId = uuidv4();
            await this.db.maps.add({
                id: defaultMapId,
                name: 'Pirate Waters',
                imageAssetUrl: '/assets/maps/pirate.jpg',
                createdAt: Date.now(),
                updatedAt: Date.now(),
                tags: ['Fantasy']
            });

            await this.db.pins.add({
                id: uuidv4(),
                mapId: defaultMapId,
                name: 'Buried Treasure',
                iconId: 'chest',
                x: 150,
                y: 300,
                createdAt: Date.now(),
                updatedAt: Date.now()
            });
        }
    }
}
