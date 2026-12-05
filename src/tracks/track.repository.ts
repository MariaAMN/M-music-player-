import pg from 'pg';
import type { Track } from './track.model.ts';
export class TrackRepository {
    private pool: pg.Pool;
    constructor(pool: pg.Pool) {
        this.pool = pool;
    }
    async findAll(limit = 50, offset = 0): Promise<Track[]> {
        const res = await this.pool.query(
            'SELECT * FROM tracks ORDER BY id ASC LIMIT $1 OFFSET $2', [limit, offset]
        );
        return res.rows;
    }

    async findById(id: number): Promise<Track | null> {
        const res = await this.pool.query('SELECT * FROM tracks WHERE id = $1', [id]);
        return res.rows[0] || null;
    }

    async create(track: Omit<Track, 'id' | 'created_at'>): Promise<Track> {
        const res = await this.pool.query(
            `INSERT INTO tracks (album_id, title, duration_seconds, track_number, audio_url) 
            VALUES ($1, $2, $3, $4, $5) RETURNING`,
            [track.album_id, track.title, track.duration_seconds, track.track_number, track.audio_url]
        );
        return res.rows[0];
    }

    async update(id: number, track: Partial<Track>): Promise<Track | null> {
        const res = await this.pool.query(
            `UPDATE tracks 
            SET title = COALESCE($1, title), 
            duration_seconds = COALESCE($2, duration_seconds), 
            track_number = COALESCE($3, track_number), audio_url = COALESCE($4, audio_url) 
            WHERE id = $5 RETURNING`, [track.title, track.duration_seconds, track.track_number, track.audio_url, id]
        );
        return res.rows[0] || null;
    }
    async delete(id: number): Promise<boolean> {
        const res = await this.pool.query('DELETE FROM tracks WHERE id = $1', [id]
        ); return (res.rowCount ?? 0) > 0;
    }
}
