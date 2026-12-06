# SIT725 Task 5.2C — Books Catalogue

Sachin Mahato · s225592827

This task extends the 5.2P Books MVC app. MongoDB stores the five existing book records and their AUD prices. The browser uses vanilla HTML, CSS and JavaScript.

## Run locally

1. Start a local MongoDB server on port 27017.
2. Extract the ZIP so that `5.2c` sits alongside `5.2p` in your repository. Open Command Prompt and run the following from the repository root:

   ```sh
   cd 5.2c
   npm ci
   npm run seed
   npm start
   ```

3. Open http://localhost:3000. Click **Get all books**, then click a title to display its details.

The seed script uses the hardcoded `mongodb://localhost:27017/sit725Books52c` connection in `server.js`. Rerunning it updates the same five book IDs. If 5.2P is already using port 3000, stop it with Ctrl+C. To run both apps, run `set PORT=3001` in Command Prompt (or `$env:PORT = 3001` in PowerShell) before `npm start`, then open http://localhost:3001.

## API and MVC

| Request | Behaviour |
| --- | --- |
| `GET /api/books` | Returns the catalogue ordered by book ID. |
| `GET /api/books/b1` | Returns the matching book. An unknown ID returns 404. |

`routes/books.routes.js` attaches URL paths to controller actions. The controller handles HTTP responses, the service queries MongoDB through the Book model, and the client renders the responses. Book prices are BSON Decimal128 in MongoDB and decimal strings in JSON to preserve exact currency values. The seed data lives in `data/books.json`.
