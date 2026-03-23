# task-app (React + Vite)

Frontend for the Express task API. Calls `POST /add` and `GET /show`.

## Setup

```bash
npm install
npm run dev
```

Runs on http://localhost:5173

## Proxy

Vite is configured to proxy `/add` and `/show` to `http://localhost:3000`  
so your Express server just needs to be running on port 3000.

## Production

If deploying separately, set `BASE_URL` in `src/api/tasks.js` to your backend URL:

```js
const BASE_URL = 'https://your-api-domain.com'
```

## File structure

```
src/
├── api/
│   └── tasks.js        ← addTask() and fetchTasks() calls
├── App.jsx             ← main UI component
├── App.css             ← component styles
├── index.css           ← global reset + CSS variables
└── main.jsx            ← React entry point
```
