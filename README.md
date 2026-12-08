# notes-api

A web application built with **Node.js**.

The application allows users to manage notes.

## Live demo:
https://notes-express-api.web.app

## Repository

https://github.com/cygnarowski/notes-api.git

## Features

- User registration
- User login with JWT authentication
- Displaying notes belonging to the authenticated user
- Adding new note
- Editing existing note
- Removing notes

## Technologies

### Backend

- Node v24
- Express
- MongoDB
- Jest


## Installation

### Prerequisites

Make sure you have installed:

- Node.js v24
- npm

## Backend setup

### Clone the Repository

- git clone https://github.com/cygnarowski/notes-api.git
- cd notes-api

### Install Dependencies
- npm install

### Environment variables

Create a .env file in the root directory based on .env-example.
```
DATABASE=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
PORT=3000
```

Required environment variables:

DATABASE - MongoDB connection string.

JWT_SECRET - secret key used to sign and verify JWT tokens.

Optional environment variables:

PORT - port on which the server runs. Optional, defaults to 3000.


### Run the application*
- npm start

The application will be available at: http://localhost:3000

### API Documentation 
API documentation is available through Swagger UI.

After starting the server, open:
http://localhost:3000/api-docs