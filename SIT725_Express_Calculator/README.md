# SIT725 Express Calculator

A simple Node.js and Express project. Express serves a webpage from `public` and adds two numbers on the server through a GET endpoint.

## Requirements

Install Node.js with npm before starting.

## Run on Windows

1. Extract this project folder.
2. Open the folder in VS Code and open Terminal > New Terminal.
3. Install dependencies:

   ```bash
   npm install
   ```

4. Start the server:

   ```bash
   npm start
   ```

5. Open http://localhost:3000 in your browser. Keep the terminal running.
6. Press Ctrl+C in the terminal to stop the server.

If port 3000 is occupied, stop the other server or set the PORT environment variable before starting.

## Endpoints

| Method | URL | Expected response |
| --- | --- | --- |
| GET | `/` | Calculator webpage |
| GET | `/api/hello` | `{"message":"Hello from Express!"}` |
| GET | `/add?num1=5&num2=3` | `{"num1":5,"num2":3,"result":8}` |
| GET | `/add?num1=-2&num2=1.5` | `{"num1":-2,"num2":1.5,"result":-0.5}` |
| GET | `/add?num1=abc&num2=3` | HTTP 400 with an error message |
| GET | `/add?num1=5` | HTTP 400 with an error message |

Open http://localhost:3000/add?num1=5&num2=3 to test addition directly. GET query parameters are read by Express, validated, converted to numbers and passed to `addNumbers`. The browser form also calls this endpoint; addition happens on the server.

## Files

- `server.js`: Express server, static files and GET endpoints.
- `public/index.html`: calculator webpage.
- `public/styles.css`: webpage styles.
- `public/scripts.js`: sends inputs to the server and displays its response.
- `package.json`: dependencies and start command.
- `.gitignore`: excludes installed dependencies and local configuration.

`npm install` creates `package-lock.json`. Commit that file with your code for repeatable dependency installation. Do not commit `node_modules`.

## Submission evidence

Run and review the project yourself. Capture the calculator showing `5 + 3 = 8`, the browser address and JSON result at `/add?num1=5&num2=3`, and the terminal showing the running server. Put the actual GitHub repository link and your screenshots in the submission PDF. Follow Task 1.3P's repository guidelines; the project has not been pushed to GitHub.

Copy this folder into your existing SIT725 repository under the correct task number. Then, from the repository root, use `git add`, `git commit` and `git push` for that folder. Verify by cloning into a separate folder, running `npm install` and `npm start`, and checking the endpoints above.
