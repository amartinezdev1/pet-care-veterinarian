This is a full-stack browsing application built with Express.js and Nuxt.js. The application showcases CRUD operations, aggregations, and MongoDB Search using the native MongoDB Node.js driver.

### 1. Configure and Start the Frontend

Open a new terminal and navigate to the client directory:

```bash
cd petcare
```

Install dependencies:

```bash
pnpm install
```

Start the development server:

```bash
pnpm dev
```

The Next.js application will start on `http://localhost:3000`.

### 2. Access the Application

Open your browser and navigate to:

- **Frontend:** http://localhost:3000

## Features

- **CRUD Operations:**
- **Search:**
- **Aggregations:**

## Development

### Backend Development

The Express.js backend uses:

- **Express.js 5** for REST API
- **MongoDB Node.js Driver** for database operations
- **TypeScript** for type safety

### Frontend Development

The Nuxt.js frontend uses:

- **Vue.js 3.5.41** with TypeScript
- **Nuxt.js 4.4.2** with App Router
- **Nitro** for fast development builds

#### Development Mode

For active development with hot reloading and fast refresh:

```bash
cd petcare
pnpm dev
```

This starts the development server on `http://localhost:3000` with Turbopack for fast rebuilds.

#### Production Build

To create an optimized production build and run it:

```bash
cd express
pnpm build  # Creates optimized production build
```

The production build:

- Minifies and optimizes JavaScript and CSS
- Optimizes images and assets
- Generates static pages where possible
- Provides better performance for end users

#### Linting

To check code quality:

```bash
cd express
pnpm lint
pnpm lint:fix
```

## Issues

If you have problems running the sample app, please check the following:

- [ ] Verify that you have set your MongoDB connection string in the `.env` file.
- [ ] Verify that you have started the Express server.
- [ ] Verify that you have started the Nuxt.js client.
- [ ] Verify that you have no firewalls blocking access to the server or client ports.
