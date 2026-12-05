import { z } from 'zod';
export const TrackSchema = z.object({
    id: z.number().optional(),
    album_id: z.number(),
    title: z.string().min(1, 'El título no puede estar vacío'),
    duration_seconds: z.number().positive('La duración debe ser mayor a 0'),
    track_number: z.number().positive('El número de pista debe ser positivo'),
    audio_url: z.string().url('Debe ser una URL válida de audio'),
    created_at: z.date().optional()
});

export type Track = z.infer<typeof TrackSchema>;