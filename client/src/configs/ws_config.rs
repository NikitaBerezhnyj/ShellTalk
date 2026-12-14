use crate::config;
use std::error::Error;
use tokio::net::TcpStream;
use tokio_tungstenite::{connect_async, MaybeTlsStream, WebSocketStream};

pub async fn connect_to_ws_server(
  user_token: &str
) -> Result<WebSocketStream<MaybeTlsStream<TcpStream>>, Box<dyn Error>> {
  let ws_url = format!("{}/?token={}", config::WS_URL, user_token);

  let (ws_stream, _) = connect_async(&ws_url).await?;
  println!("Connection successful!");

  Ok(ws_stream)
}
