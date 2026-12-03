# Conversation Tone Analyzer

An AI-powered web application and n8n workflow that analyzes the communication style of audio conversations and generates a structured PDF report.

## Overview

Conversation Tone Analyzer converts an uploaded audio recording into a transcript, evaluates the conversation's communication style, and returns a professional report. The analysis focuses on tone and behavior, not on checking whether the statements are true or false.

The generated report includes:

- Conversation summary
- Overall and emotional tone
- Professionalism, friendliness, respect, clarity, politeness, cooperation, engagement, and confidence scores
- Positive and negative communication moments
- Possible misunderstandings
- Unprofessional or aggressive language
- Practical recommendations
- Full transcript

## How It Works

1. The frontend sends an audio file to the n8n webhook.
2. The workflow transcribes the audio with Google Gemini.
3. Gemini analyzes the transcript and returns structured JSON.
4. JavaScript generates an HTML communication report.
5. PDF.co converts the HTML report into a PDF file.
6. The PDF is returned to the user as a download.

## Technologies

- React and Next.js
- n8n
- Google Gemini
- PDF.co API
- JavaScript
- HTML and CSS
- Cloudflare Workers

## Project Structure

```text
app/                              Frontend pages and layout
src/                              Frontend styles and entry files
worker/                           Cloudflare Worker entry point
server/                           Local/server configuration
conversation-tone-analyzer-fixed.json  Importable n8n workflow
```

## Getting Started

### Requirements

- Node.js 22.13 or newer
- An n8n instance
- Google Gemini credentials
- PDF.co credentials

### Install and Run Locally

```bash
npm install
npm run dev
```

For a production build:

```bash
npm run build
npm run start
```

## Import the n8n Workflow

1. Open your n8n workspace.
2. Import `conversation-tone-analyzer-fixed.json`.
3. Configure the Google Gemini and PDF.co credentials.
4. Copy the webhook URL.
5. Add the webhook URL to the frontend configuration.
6. Activate the workflow and upload an audio file from the application.

## Test the Project

Add your deployed application or webhook URL here:

`YOUR_TEST_LINK_HERE`

## Notes

Do not commit API keys, credentials, webhook secrets, or private audio recordings. The workflow is intended to analyze communication style and should not be used as a definitive assessment of a person's character or intentions.

## License

Add the license that applies to this project.
