# URL Shortener

A simple and efficient URL shortener application built with Node.js, Express, and MongoDB.

## Features

- Shorten long URLs into shorter, more manageable links.
- Redirect shortened URLs to their original destinations.
- Simple and clean user interface.

## Tech Stack

- **Backend**: Node.js, Express.js
- **Database**: MongoDB with Mongoose
- **View Engine**: EJS
- **Dependencies**: `dotenv` for environment variables, `nanoid` for unique ID generation.

## Prerequisites

Before you begin, ensure you have the following installed:
- Node.js (v14 or higher recommended)
- MongoDB (or a free MongoDB Atlas account)

## Installation & Setup

1.  **Clone the repository:**
    ```bash
    git clone https://github.com/suryapratapsingh26/URLShortener.git
    cd URLShortener
    ```

2.  **Install dependencies:**
    ```bash
    npm install
    ```

3.  **Set up environment variables:**

    Create a file named `.env` in the root of the project. Copy the contents of `.env.example` (if it exists) or add the following variables.

    ```env
    # .env
    MONGO_URI=your_mongodb_connection_string_here
    PORT=3001
    ```

## Usage

To run the application in a development environment, execute the following command:

```bash
npm start
```

The server will start on `http://localhost:3001` (or the port specified in your `.env` file).