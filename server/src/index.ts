import dotenv from "dotenv";
import http from "http";
import createRestServer from "./configs/restConfig";
import setupWsServer from "./configs/wsConfig";
import connectDB from "./configs/dbConfig";

dotenv.config();

connectDB();

const restApp = createRestServer();

const server = http.createServer(restApp);

setupWsServer(server);

const PORT = process.env.PORT || 5000;
server.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
