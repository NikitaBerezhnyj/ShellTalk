interface PingMessage {
  type: "ping";
}

interface PongMessage {
  type: "pong";
}

interface ChatMessage {
  type: "chat";
  sender_id: string;
  sender_username: string;
  content: string;
}

interface OtherMessage {
  type: string;
  [key: string]: unknown;
}

type WebSocketMessage = PingMessage | ChatMessage | OtherMessage;

class WsService {
  private socket: WebSocket | null = null;
  private readonly serverUrl: string;
  private static instance: WsService | null = null;

  constructor(serverUrl: string) {
    if (WsService.instance) {
      this.serverUrl = serverUrl;
      return WsService.instance;
    }
    this.serverUrl = serverUrl;
    WsService.instance = this;
  }

  connect(
    token: string,
    onMessage: (data: ChatMessage) => void,
    onError?: (error: Event) => void
  ): void {
    this.socket = new WebSocket(`${this.serverUrl}?token=${token}`);

    this.socket.onopen = () => {
      console.log("Connected to WebSocket server");
    };

    this.socket.onmessage = (event: MessageEvent<string>) => {
      try {
        const data: WebSocketMessage = JSON.parse(event.data);

        if (data.type === "ping") {
          this.sendPong();
        } else if (data.type === "chat") {
          onMessage(data as ChatMessage);
        } else {
          return;
        }
      } catch (error) {
        console.error("Error parsing WebSocket message:", error);
      }
    };

    this.socket.onerror = (error: Event) => {
      console.error("WebSocket error:", error);
      if (onError) onError(error);
    };

    this.socket.onclose = (event: CloseEvent) => {
      console.log(`WebSocket connection closed: code=${event.code}, reason=${event.reason}`);
    };
  }

  private sendPong(): void {
    if (this.socket && this.socket.readyState === WebSocket.OPEN) {
      const pongMessage: PongMessage = { type: "pong" };
      this.socket.send(JSON.stringify(pongMessage));
      console.log("Sent pong to server");
    } else {
      console.error("Cannot send pong, WebSocket is not connected");
    }
  }

  isConnected(): boolean {
    return this.socket?.readyState === WebSocket.OPEN;
  }

  sendMessage(message: Record<string, unknown>): void {
    if (this.socket && this.socket.readyState === WebSocket.OPEN) {
      this.socket.send(JSON.stringify(message));
    } else {
      console.error("WebSocket is not connected");
    }
  }

  disconnect(): void {
    if (this.socket && this.socket.readyState === WebSocket.OPEN) {
      this.socket.close();
      console.log("WebSocket connection manually closed");
    }
    this.socket = null;
  }
}

export default WsService;
