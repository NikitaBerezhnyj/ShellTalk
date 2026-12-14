import { Server } from "http";
import WebSocket, { WebSocketServer } from "ws";
import { handleConnection } from "../events/connectionHandler";

interface Client extends WebSocket {
  isAlive: boolean;
}

const setupWsServer = (server: Server): void => {
  const wss = new WebSocketServer({ server });

  setInterval(() => {
    wss.clients.forEach((client: WebSocket) => {
      if ((client as Client).isAlive === false) {
        (client as Client).terminate();
      } else {
        (client as Client).isAlive = false;
        (client as Client).ping();
      }
    });
  }, 30000);

  wss.on("connection", (ws: WebSocket, req) => {
    const urlParams = new URLSearchParams(req.url?.split("?")[1] || "");
    const token = urlParams.get("token");

    if (token) {
      const client = ws as Client;
      client.isAlive = true;

      handleConnection(client, token);
    } else {
      ws.close();
    }

    ws.on("pong", () => {
      const client = ws as Client;
      client.isAlive = true;
    });
  });
};

export default setupWsServer;
