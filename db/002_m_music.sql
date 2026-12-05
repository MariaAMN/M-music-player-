Migration 002: Esquema Relacional de M-Music Player (H10.2) 
Definición de 5 tablas principales + 1 tabla intermedia (N:M) 
CREATE TABLE IF NOT EXISTS users (
     id SERIAL PRIMARY KEY, 
     username VARCHAR(50) UNIQUE NOT NULL, 
     email VARCHAR(255) UNIQUE NOT NULL, 
     password_hash VARCHAR(255) NOT NULL, 
     created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP 
     ); 
     
CREATE TABLE IF NOT EXISTS artists (
     id SERIAL PRIMARY KEY, 
     name VARCHAR(100) NOT NULL, 
     bio TEXT, 
     image_url VARCHAR(500), 
     created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP 
     ); 
     
CREATE TABLE IF NOT EXISTS albums (
     id SERIAL PRIMARY KEY, 
     artist_id INT NOT NULL REFERENCES artists(id) ON DELETE CASCADE, 
     title VARCHAR(150) NOT NULL, 
     release_year INT CHECK (release_year >= 1900), 
     cover_url VARCHAR(500), 
     created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP 
     ); 
     
CREATE TABLE IF NOT EXISTS tracks ( 
    id SERIAL PRIMARY KEY, 
    album_id INT NOT NULL REFERENCES albums(id) ON DELETE CASCADE, 
    title VARCHAR(150) NOT NULL, 
    duration_seconds INT CHECK (duration_seconds > 0), 
    track_number INT CHECK (track_number > 0), 
    audio_url VARCHAR(500) NOT NULL, created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP 
    ); 
    
CREATE TABLE IF NOT EXISTS playlists ( 
    id SERIAL PRIMARY KEY, 
    user_id INT NOT NULL REFERENCES users(id) ON DELETE CASCADE, 
    name VARCHAR(100) NOT NULL, description TEXT, 
    is_public BOOLEAN DEFAULT true, 
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP 
    ); 
    
CREATE TABLE IF NOT EXISTS playlist_tracks (
     playlist_id INT NOT NULL REFERENCES playlists(id) ON DELETE CASCADE, 
     track_id INT NOT NULL REFERENCES tracks(id) ON DELETE CASCADE, 
     position INT NOT NULL CHECK (position > 0), 
     added_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP, 
     PRIMARY KEY (playlist_id, track_id) 
     );