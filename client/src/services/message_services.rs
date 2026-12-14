use futures_util::sink::SinkExt;
use serde_json::json;
use std::error::Error;
use tokio::net::TcpStream;
use tokio_tungstenite::tungstenite::protocol::Message;
use tokio_tungstenite::MaybeTlsStream;
use tokio_tungstenite::WebSocketStream;

pub async fn send_message(
  ws_stream: &mut WebSocketStream<MaybeTlsStream<TcpStream>>,
  sender_id: &str,
  message: &str
) -> Result<(), Box<dyn Error>> {
  let json_message = json!({
      "sender_id": sender_id,
      "content": message,
  });

  ws_stream
    .send(Message::Text(json_message.to_string().into()))
    .await?;

  Ok(())
}
