Project: WINET – 3-Day Web Design + AI Tutor Registration
Type: React + Vite frontend module

Overview

This project is a standalone registration module built with React and Vite.
It is designed to be embedded or deployed alongside an existing website.

Option A: Deploy as a separate page

Upload the contents of the dist/ folder to the server

Point a subpath or subdomain to it
Example:

/register

register.yoursite.com

Option B: Embed inside existing website

The registration page can be embedded via:

iframe

reverse proxy

static route integration

Development Setup
npm install
npm run dev

Production Build
npm run build


Output folder:

dist/