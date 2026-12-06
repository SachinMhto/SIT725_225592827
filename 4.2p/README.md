# SIT725 4.2P — Movie Collection Manager

Sachin Mahato · s225592827

Express serves a static Materialize page and handles JSON API requests in `server.js`. The JavaScript in `public/js/script.js` fetches MongoDB records and updates the movie cards. MongoDB stores the title, genre, release year and rating of each movie in the existing `movieCollectionDB` database.

## Run locally

Start MongoDB on port 27017. From the repository root:

```cmd
cd 4.2p
npm ci
npm start
```

Open http://localhost:3000. Use the form to add a movie and the Delete button on its card to remove it. If another app is using port 3000, stop it or run `set PORT=3002` in Command Prompt before `npm start`.

Optional environment variables are `PORT` and `MONGODB_URI`. Materialize is installed through npm and served locally. The app adds four sample records when it starts with an empty collection.

## API

- `GET /api/movies` lists stored movies.
- `POST /api/movies` adds a movie from JSON with `title`, `genre`, `releaseYear` and `rating`.
- `DELETE /api/movies/:id` deletes the selected movie.
