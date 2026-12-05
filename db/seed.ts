import pg from 'pg';
const url = process.env.DATABASE_URL;
if (!url) {
  console.error('Falta DATABASE\_URL. Copia .env.example a .env.');
  process.exit(1);
}
const TOTAL = 10_000;
const client = new pg.Client({ connectionString: url });
await client.connect();

try {
  await client.query('BEGIN');
  await client.query(
    `INSERT INTO users (username, email, password_hash) 
    SELECT 'user_' || n, 
    'user' || n || '@example.com', 
    'hash_pass_' || n 
    FROM generate_series(1, 500) AS n `
  );

  await client.query(
    ` INSERT INTO artists (name, bio, image_url) 
  SELECT 'Artista ' || n, 
  'Biografía detallada del artista ' || n, 
  '[suspicious link removed]' || n || '/300/300' 
  FROM generate_series(1, 500) AS n `
  );

  await client.query(
    ` INSERT INTO albums (artist_id, title, release_year, cover_url) 
    SELECT ((n - 1) % 500) + 1, 
    'Álbum ' || n, 1990 + (n % 34), 
    'https://picsum.photos/seed/album' || n || '/300/300' 
    FROM generate_series(1, 1000) AS n`
  );

  await client.query(
    `INSERT INTO tracks (album_id, title, duration_seconds, track_number, audio_url) 
    SELECT ((n - 1) % 1000) + 1, 
    'Canción ' || n, 120 + (n % 180), 
    ((n - 1) % 12) + 1, '[suspicious link removed]_' || n || '.mp3' 
    FROM generate_series(1, 4000) AS n `
  );

  await client.query(
    `INSERT INTO playlists (user_id, name, description, is_public) 
    SELECT ((n - 1) % 500) + 1, 
    'Mi Lista ' || n, 
    'Lista de reproducción personalizada Nro ' || n, 
    true 
    FROM generate_series(1, 1000) AS n`
  );

  await client.query(
    `INSERT INTO playlist_tracks (playlist_id, track_id, position) 
  SELECT ((n - 1) % 1000) + 1, 
  ((n - 1) % 4000) + 1, 
  ((n - 1) / 1000) + 1 
  FROM generate_series(1, 3500) AS n 
  ON CONFLICT DO NOTHING`
  );

  await client.query('COMMIT');
  console.log(\`✅ ¡Listo! Se insertaron más de ${TOTAL.toLocaleString('es-VE')} registros de prueba para M-Music Player.`);
}
catch (error) {
  await client.query('ROLLBACK');
  console.error('❌ No se pudieron cargar los datos:', (error as Error).message);
  process.exit(1);
}
finally {
  await client.end();
}