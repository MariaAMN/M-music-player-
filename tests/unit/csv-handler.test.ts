import { describe, it, expect, beforeEach, afterEach } from 'vitest';
import { exportTracksToCSV, importTracksFromCSV } from '../../src/tracks/track.csv.js';
import type { Track } from '../../src/tracks/track.model.js';
import * as fs from 'node:fs';
import * as path from 'node:path';
describe('H5.3 - Importar y Exportar CSV', () => {
    const testCsvPath = path.join(process.cwd(), 'test-tracks.csv');
    const sampleTracks: Track[] = [
        {
            id: 1,
            album_id: 10,
            title: 'Bohemian Rhapsody',
            duration_seconds: 354,
            track_number: 1,
            audio_url: 'https://example.com/audio1.mp3',
        },
        {
            id: 2,
            album_id: 10,
            title: 'Hotel California',
            duration_seconds: 391,
            track_number: 2,
            audio_url: 'https://example.com/audio2.mp3',
        },
    ];
    beforeEach(() => {
        if (fs.existsSync(testCsvPath)) {
            fs.unlinkSync(testCsvPath);
        }
    });
    afterEach(() => {
        if (fs.existsSync(testCsvPath)) {
            fs.unlinkSync(testCsvPath);
        }
    });
    it('exporta una lista de canciones a un archivo CSV válido', async () => {
        await exportTracksToCSV(testCsvPath, sampleTracks);
        expect(fs.existsSync(testCsvPath)).toBe(true);
        const content = fs.readFileSync(testCsvPath, 'utf-8');
        expect(content).toContain('id,album_id,title,duration_seconds,track_number,audio_url');
        expect(content).toContain('Bohemian Rhapsody');
    });
    it('importa correctamente un archivo CSV y convierte los tipos de datos', async () => {
        await exportTracksToCSV(testCsvPath, sampleTracks);
        const importedTracks = await importTracksFromCSV(testCsvPath);
        expect(importedTracks.length).toBe(2);
        expect(importedTracks[0].id).toBe(1);
        expect(importedTracks[0].title).toBe('Bohemian Rhapsody');
        expect(importedTracks[0].duration_seconds).toBe(354);
        expect(typeof importedTracks[0].duration_seconds).toBe('number');
    });
});