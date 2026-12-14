// import { WebSocket } from "ws";
// import jwt from "jsonwebtoken";
// import { handleNewMessage } from "./chatHandler";

// interface CustomWebSocket extends WebSocket {
//   userId?: string;
// }

// const clients: Set<CustomWebSocket> = new Set();

// const handleConnection = (ws: CustomWebSocket, token: string) => {
//   try {
//     const decoded = jwt.verify(token, process.env.JWT_PRIVATE_TOKEN || "") as { _id: string };

//     ws.userId = decoded._id;
//     console.log(`User connected: ${ws.userId}`);

//     clients.add(ws);

//     ws.on("message", (message: string) => {
//       try {
//         const data = JSON.parse(message);
//         handleNewMessage(ws, data);
//       } catch (error) {
//         console.error("Invalid message format:", error);
//         ws.send(JSON.stringify({ status: "error", message: "Invalid message format" }));
//       }
//     });

//     ws.on("close", () => {
//       console.log(`User disconnected: ${ws.userId}`);
//       clients.delete(ws);
//     });
//   } catch (error) {
//     console.error("Invalid token:", error);
//     ws.close();
//   }
// };

// const broadcastMessage = (message: string) => {
//   clients.forEach(client => {
//     if (client.readyState === WebSocket.OPEN) {
//       client.send(message);
//     }
//   });
// };

// export { handleConnection, broadcastMessage };

import { WebSocket } from "ws";
import jwt from "jsonwebtoken";
import { handleNewMessage } from "./chatHandler";

interface CustomWebSocket extends WebSocket {
  userId?: string;
  username?: string;
}

const clients: Set<CustomWebSocket> = new Set();

const handleConnection = (ws: CustomWebSocket, token: string) => {
  try {
    const decoded = jwt.verify(token, process.env.JWT_PRIVATE_TOKEN || "") as {
      _id: string;
      username: string;
    };

    ws.userId = decoded._id;
    ws.username = decoded.username;

    if (Array.from(clients).includes(ws)) {
      return;
    } else {
      console.log(`User connected: ${ws.username}`);
      clients.add(ws);
    }
    // console.log(`User connected: ${ws.username}`);
    // clients.add(ws);

    ws.on("message", (message: string) => {
      try {
        const data = JSON.parse(message);
        handleNewMessage(ws, data);
      } catch (error) {
        console.error("Invalid message format:", error);
        ws.send(JSON.stringify({ status: "error", message: "Invalid message format" }));
      }
    });

    ws.on("close", () => {
      console.log(`User disconnected: ${ws.username}`);
      clients.delete(ws);
    });
  } catch (error) {
    console.error("Invalid token:", error);
    ws.close();
  }
};

const getActiveUsers = () => {
  const activeUsers = Array.from(clients).map(client => client.username || "Unknown User");
  return activeUsers;
};

const getUserStatus = (username: string) => {
  const user = Array.from(clients).find(client => client.username === username);
  return user ? true : false;
};

const broadcastMessage = (message: string) => {
  clients.forEach(client => {
    if (client.readyState === WebSocket.OPEN) {
      client.send(message);
    }
  });
};

export { handleConnection, getActiveUsers, getUserStatus, broadcastMessage };
