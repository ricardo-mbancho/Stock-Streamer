# Real-Time Stock Price Streaming Service

A simple real-time stock price streaming server built with Node.js, Express, TypeScript, and Socket.IO.

The application simulates stock price updates and broadcasts them to connected clients over WebSockets.

## Features

- Real-time stock price updates
- WebSocket communication using Socket.IO
- TypeScript support
- Express server integration
- Configurable CORS support
- Simulated stock market data
- Graceful server shutdown

## Tech Stack

- Node.js
- TypeScript
- Express
- Socket.IO

## Project Structure

```text
src/
├── index.ts
├── sockets/
├── modules/
├── types/
└── utils/
```

## Installation

Clone the repository:

```bash
git clone <repository-url>
```

Install dependencies:

```bash
npm install
```

## Running the Application

Development:

```bash
npm run dev
```
