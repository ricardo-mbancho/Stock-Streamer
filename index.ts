import express from 'express';
import http from 'http';
import { Server } from 'socket.io';

const app = express();
app.use(express.json());

const server = http.createServer(app);

const io = new Server(server, {
  cors: {
    origin: process.env.CLIENT_URL ?? '*',
  },
});

enum StockSymbol {
  TESLA = 'tesla',
  APPLE = 'apple',
}

type StockPrice = {
  symbol: StockSymbol;
  price: number;
};

const generatePrice = (): number => Number((Math.random() * 10).toFixed(4));

const broadcastStockPrice = (
  symbol: StockSymbol,
  intervalMs: number,
): NodeJS.Timeout => {
  return setInterval(() => {
    const payload: StockPrice = {
      symbol,
      price: generatePrice(),
    };

    io.emit(`stocks:${symbol}:update`, payload);
  }, intervalMs);
};

io.on('connection', (socket) => {
  console.log(`Client connected: ${socket.id}`);

  socket.on('disconnect', () => {
    console.log(`Client disconnected: ${socket.id}`);
  });
});

const intervals = [
  broadcastStockPrice(StockSymbol.TESLA, 3000),
  broadcastStockPrice(StockSymbol.APPLE, 5000),
];

process.on('SIGTERM', () => {
  intervals.forEach(clearInterval);
  server.close();
});

const PORT = Number(process.env.PORT) || 5000;

server.listen(PORT, () => {
  console.log(`Socket server listening on port ${PORT}`);
});
