<div align="center">
<img width="1200" height="475" alt="GHBanner" src="https://github.com/user-attachments/assets/0aa67016-6eaf-458a-adb2-6e31a0763ed6" />
</div>

# Run and deploy your data analyst portfolio app

This contains everything you need to run your app locally.

## Run Locally

**Prerequisites:**  Node.js


1. Install dependencies:
   `npm install`
2. Install backend dependencies:
   `cd backend && npm install && cd ..`
3. Run the backend API:
   `npm run backend`
4. In another terminal, run the app:
   `npm run dev`

Portfolio edits and contact messages are stored in MongoDB through the backend API. The MongoDB connection string lives in `backend/.env`, which is ignored by git.
