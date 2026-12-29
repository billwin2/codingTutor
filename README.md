# codingTutor

**Live app:** https://ai-codingtutor.vercel.app

codingTutor is an AI-assisted web app that helps people improve their programming. Users can ask technical questions, debug code, and get feedback on code quality in 10 languages.

![Coding Tutor answering a question about Python](docs/screenshot.jpg)

## Features

- Ask general coding questions
- Debug code, with a corrected version and an explanation
- Review code for readability and best practices
- Answers formatted with headings, lists and code blocks

## Tech stack

- **Frontend:** React, TypeScript, Vite, Tailwind CSS
- **Backend:** Python, FastAPI, OpenAI API
- **Hosting:** Vercel, with the frontend and backend as separate projects
- **Local setup:** Docker Compose

## How it works

1. The React frontend sends the question or code, and the chosen language, to the backend.
2. The FastAPI backend adds instructions for the task (`/ask`, `/debug` or `/review`) and calls the OpenAI API.
3. The answer goes back to the frontend, which displays it as formatted text.

The OpenAI key is stored only on the backend, so it is never sent to the browser.

## Run it locally

You need [Docker Desktop](https://www.docker.com/products/docker-desktop/) running and an [OpenAI API key](https://platform.openai.com/api-keys) with credit.

1. Clone the repository:

   ```bash
   git clone https://github.com/billwin2/codingTutor.git
   cd codingTutor
   ```

2. Create a file called `backend/.env` containing your key:

   ```
   OPENAI_API_KEY=your-api-key-here
   ```

3. Build and start the app:

   ```bash
   docker compose up --build
   ```

4. Open the app at http://localhost:3000. The API docs are at http://localhost:8000/docs.

## Deployment settings

| Project | Variable | Value |
|---|---|---|
| Backend | `OPENAI_API_KEY` | Your OpenAI API key |
| Frontend | `VITE_API_URL` | The backend's public address |

The frontend reads `VITE_API_URL` when it is built, so redeploy after changing it. If it is not set, the frontend uses `http://localhost:8000`. The backend only accepts browser requests from the addresses in `allow_origins` in `backend/main.py`.

## Project structure

```
codingTutor/
├── backend/
│   ├── Dockerfile
│   ├── main.py
│   └── requirements.txt
├── docs/
├── frontend/
│   ├── Dockerfile
│   ├── public/
│   └── src/
├── docker-compose.yml
└── README.md
```

## Planned improvements

- Syntax highlighting in answers
- Saved chat or code history
- User authentication (optional)

## Author

Created by [@billwin2](https://github.com/billwin2) as part of an independent software development portfolio.
