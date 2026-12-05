import { Router, type Request, type Response } from 'express';
import pg from 'pg';
import { TrackRepository } from './track.repository.ts';
import { TrackSchema } from './track.model.ts';

export function createTrackRouter(pool: pg.Pool): Router {
    const router = Router();
    const repo = new TrackRepository(pool);

    router.get('/', async (req, res) => {
        try {
            const limit = Number(req.query.limit) || 50;
            const offset = Number(req.query.offset) || 0;
            const tracks = await repo.findAll(limit, offset);
            res.json(tracks);
        }
        catch (error) {
            res.status(500).json({ error: (error as Error).message });
        }
    });

    router.get('/:id', async (req, res) => {
        try {
            const track = await repo.findById(Number(req.params.id));
            if (!track) return res.status(404).json({ error: 'Canción no encontrada' });
            res.json(track);
        }
        catch (error) {
            res.status(500).json({ error: (error as Error).message });
        }
    });
    router.post('/', async (req, res) => {
        try {
            const parse = TrackSchema.safeParse(req.body);
            if (!parse.success) return res.status(400).json({ error: parse.error.format() });
            const newTrack = await repo.create(parse.data);
            res.status(201).json(newTrack);
        } catch (error) {
            res.status(500).json({ error: (error as Error).message });
        }
    });
    router.put('/:id', async (req, res) => {
        try {
            const updated = await repo.update(Number(req.params.id), req.body);
            if (!updated) return res.status(404).json({ error: 'Canción no encontrada' });
            res.json(updated);
        } catch (error) {
            res.status(500).json({ error: (error as Error).message });
        }
    });
    router.delete('/:id', async (req, res) => {
        try {
            const deleted = await repo.delete(Number(req.params.id));
            if (!deleted) return res.status(404).json({ error: 'Canción no encontrada' });
            res.status(204).send();
        } catch (error) {
            res.status(500).json({ error: (error as Error).message });
        }
    }); return router;
}