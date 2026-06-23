const WebSocket = require('ws');

const PORT = process.env.PORT || 8080;
const wss = new WebSocket.Server({ port: PORT });

console.log(`WebSocket sunucusu ${PORT} portunda çalışıyor...`);

const clients = new Set();

wss.on('connection', (ws) => {
  clients.add(ws);
  console.log(`Yeni bağlantı. Toplam: ${clients.size}`);

  ws.on('message', (message) => {
    console.log('Mesaj alındı:', message.toString());

    // Gelen mesajı diğer tüm bağlı istemcilere ilet
    for (const client of clients) {
      if (client !== ws && client.readyState === WebSocket.OPEN) {
        client.send(message.toString());
      }
    }
  });

  ws.on('close', () => {
    clients.delete(ws);
    console.log(`Bağlantı kapandı. Toplam: ${clients.size}`);
  });

  ws.on('error', (err) => {
    console.error('Hata:', err.message);
    clients.delete(ws);
  });
});