MY SUDOKU — free personal PWA
1. Extract this ZIP. At github.com/new create a public repository named my-sudoku (GitHub Free supports Pages for public repos).
2. Upload all files inside this folder directly to the root of that repository, and commit them to main.
3. Settings > Pages > Build and deployment > Deploy from a branch > main > /(root) > Save.
4. Once GitHub shows the deployed URL, open it in Safari on iPhone. Share > Add to Home Screen > Open as Web App (if shown) > Add.
5. Launch from the icon while online once, then try airplane mode and reopen to check the offline cache. No server account is used by the game. GitHub hosts the public code; game progress remains in local browser storage (which can be cleared by iOS). No ads or analytics are included.
Difficulty is based on number of starting clues, not advanced solving-technique rating. Unique solutions are checked during generation. Hints reveal a cell rather than explain solving techniques.
To preview on a Mac: open Terminal in the extracted folder and run python3 -m http.server 8000, then open http://localhost:8000 in a browser. Offline service workers require HTTPS or localhost.
