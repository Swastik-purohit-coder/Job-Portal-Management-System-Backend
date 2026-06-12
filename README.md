# Job Portal Management System

## Features

- Create Job
- Get All Jobs
- Search Job
- Update Job
- Delete Job
- Apply For Job
- View Applications
- Withdraw Application
- Prevent Duplicate Applications

## Tech Stack

- Node.js
- Express.js
- MongoDB
- Mongoose

## Installation

npm install

## Run Project

npm run dev

## API Endpoints

POST /api/jobs
GET /api/jobs
GET /api/jobs/search?title=
GET /api/jobs/:id
PUT /api/jobs/:id
DELETE /api/jobs/:id

POST /api/applications
GET /api/applications
GET /api/applications/job/:jobId
DELETE /api/applications/:id