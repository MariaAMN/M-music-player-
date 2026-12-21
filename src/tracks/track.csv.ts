import { readFile, writeFile } from 'node:fs/promises';
import type { Track } from './track.model.js';

export async function exportTracksToCSV(filePath: string, tracks: Track[]): Promise<void> {
    const header = 'id,album_id,title,duration_seconds,track_number,audio_url\n';
    const rows = tracks.map((track) => {
        const idVal = track.id ?? '';
        const albumIdVal = track.album_id ?? 0;
        const titleVal = track.title ?? '';
        const durationVal = track.duration_seconds ?? 0;
        const trackNumVal = track.track_number ?? 0;
        const audioUrlVal = track.audio_url ?? '';
        return `${idVal},${albumIdVal},"${titleVal}",${durationVal},${trackNumVal},"${audioUrlVal}"`;
    });
    const csvContent = header + rows.join('\n');
    await writeFile(filePath, csvContent, 'utf-8');
}

export async function importTracksFromCSV(filePath: string): Promise<Track[]> {
    const fileContent = await readFile(filePath, 'utf-8');
    const lines = fileContent
        .trim()
        .split(/\r?\n/)
        .map((line) => line.trim()).filter((line) => line.length > 0);
    if (lines.length <= 1) {
        return [];
    }
    const dataLines = lines.slice(1);
    const tracks: Track[] = dataLines.map((line) => {
        const values = line.split(/,(?=(?:(?:[^"]*"){2})*[^"]*$)/).map((val) => {
            return val.replace(/^"|"$/g, '').trim();
        });
        const [idStr, albumIdStr, title, durationStr, trackNumStr, audioUrl] = values;
        return {
            id: idStr ? Number(idStr) : undefined,
            album_id: Number(albumIdStr) || 0,
            title: title || '',
            duration_seconds: Number(durationStr) || 0,
            track_number: Number(trackNumStr) || 0,
            audio_url: audioUrl || '',
        };
    }); return tracks;
}