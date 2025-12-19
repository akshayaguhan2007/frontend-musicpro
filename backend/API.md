# Music Pro Backend API

This file shows example requests for common operations: uploading audio, creating tracks, fetching tracks, updating and deleting.

Authentication: Use `Authorization: Bearer <token>` header for protected routes.

1) Upload audio and save track (multipart/form-data)

curl example:

```bash
curl -X POST "http://localhost:5000/api/upload/audio" \
  -H "Authorization: Bearer <TOKEN>" \
  -F "audio=@/path/to/song.mp3" \
  -F "title=My Song" \
  -F "artist=Artist Name" \
  -F "duration=210" \
  -F "album=Album Name" \
  -F "genre=Pop"
```

Response (201) will include the created `track` object.

2) Upload file only (no metadata)

```bash
curl -X POST "http://localhost:5000/api/upload/audio" \
  -H "Authorization: Bearer <TOKEN>" \
  -F "audio=@/path/to/song.mp3"
```

Response contains `audioUrl` and `filename`. Client can later create a Track sending `fileUrl`.

3) Create track directly (JSON)

```bash
curl -X POST "http://localhost:5000/api/tracks" \
  -H "Authorization: Bearer <TOKEN>" \
  -H "Content-Type: application/json" \
  -d '{"title":"My Song","artist":"Artist Name","duration":210,"fileUrl":"/uploads/audio/song.mp3"}'
```

4) Get public tracks (no auth required)

```bash
curl "http://localhost:5000/api/tracks"
```

This returns only tracks with `isPublic: true`.

5) Get my tracks (requires auth)

```bash
curl -H "Authorization: Bearer <TOKEN>" "http://localhost:5000/api/tracks/mine"
```

6) Get track by id

```bash
curl "http://localhost:5000/api/tracks/<trackId>"
```

7) Update track (must be owner)

```bash
curl -X PUT "http://localhost:5000/api/tracks/<trackId>" \
  -H "Authorization: Bearer <TOKEN>" \
  -H "Content-Type: application/json" \
  -d '{"title":"Updated Title"}'
```

8) Delete track (must be owner)

```bash
curl -X DELETE "http://localhost:5000/api/tracks/<trackId>" \
  -H "Authorization: Bearer <TOKEN>"
```

9) Serve static uploaded files

Uploaded audio files are served at: `http://localhost:5000/uploads/audio/<filename>` (server uses `express.static('uploads')`).

Notes:
- Required metadata when persisting: `title`, `artist`, `duration`.
- `duration` must be a positive number (seconds).
- For quick testing in development, ensure JWT auth token is valid; otherwise use the upload endpoint without metadata to only store files on disk.
