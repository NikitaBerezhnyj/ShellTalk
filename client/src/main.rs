mod commands;
mod components;
mod configs;
mod services;
mod utils;

use std::process;

use crate::commands::{help_command, users_command};
use crate::components::{
  input_component, login_component, message_component, registration_component
};
use crate::configs::{config, ws_config};
use crate::services::{message_services, user_services};
use crate::utils::extract_sender_id_from_token;

use futures_util::stream::StreamExt;
use futures_util::SinkExt;
use serde::Deserialize;
use std::io::{self, Write};
use tokio::net::TcpStream;
use tokio_tungstenite::tungstenite::protocol::Message;
use tokio_tungstenite::{MaybeTlsStream, WebSocketStream};

#[derive(Deserialize)]
struct ReceivedMessage {
  sender_id: String,
  sender_username: String,
  content: String
}

#[tokio::main]
async fn main() {
  let user_token;

  println!("Welcome to the ShellTalk!\n");
  println!("Please choose an option:");
  println!("1. Login");
  println!("2. Register");

  print!("Enter your choice (1/2): ");
  io::stdout().flush().unwrap();
  let mut choice = String::new();
  std::io::stdin().read_line(&mut choice).unwrap();
  let choice = choice.trim();

  match choice {
    "1" => match login_component::login_component().await {
      Ok(token) => {
        user_token = token;
      }
      Err(error) => {
        println!("{}", error);
        process::exit(1);
      }
    },
    "2" => match registration_component::registration_component().await {
      Ok(token) => {
        user_token = token;
      }
      Err(error) => {
        println!("{}", error);
        process::exit(1);
      }
    },
    _ => {
      println!("Invalid choice. Please select either 1 or 2.");
      process::exit(1);
    }
  }

  match ws_config::connect_to_ws_server(&user_token).await {
    Ok(mut ws_stream) => {
      get_and_send_message(user_token.clone(), &mut ws_stream).await;

      while let Some(message) = ws_stream.next().await {
        match message {
          Ok(Message::Text(text)) => match serde_json::from_str::<ReceivedMessage>(&text) {
            Ok(mut parsed_message) => {
              match extract_sender_id_from_token::extract_sender_id_from_token(&user_token) {
                Ok(token_sender_id) => {
                  if parsed_message.sender_id == token_sender_id {
                    parsed_message.sender_username =
                      format!("{} (you)", parsed_message.sender_username);
                  }
                }
                Err(e) => {
                  println!("Error extracting sender ID from token: {}", e);
                }
              }
              message_component::message_component(
                parsed_message.sender_username,
                parsed_message.content
              );
            }
            Err(_) => {
              continue;
            }
          },
          Ok(Message::Ping(payload)) => {
            if let Err(e) = ws_stream.send(Message::Pong(payload)).await {
              println!("Error sending Pong: {}", e);
            }
          }
          Ok(_) => println!("Other message received"),
          Err(e) => {
            println!("Error: {}", e);
            break;
          }
        }
      }
    }
    Err(e) => {
      println!("Failed to connect to WebSocket: {}", e);
    }
  }
}

async fn get_and_send_message(
  user_token: String,
  ws_stream: &mut WebSocketStream<MaybeTlsStream<TcpStream>>
) {
  let input_content = input_component::input_component();
  if input_content.starts_with("/") {
    match input_content.as_str() {
      "/help" => help_command::help_command(),
      "/users" => users_command::users_command(),
      _ => send_message(user_token, input_content, ws_stream).await
    }
  } else {
    send_message(user_token, input_content, ws_stream).await;
  }
}

async fn send_message(
  user_token: String,
  content: String,
  ws_stream: &mut WebSocketStream<MaybeTlsStream<TcpStream>>
) {
  match extract_sender_id_from_token::extract_sender_id_from_token(&user_token) {
    Ok(sender_id) => {
      if let Err(e) = message_services::send_message(ws_stream, &sender_id, &content).await {
        println!("Error sending message: {}", e);
      }
    }
    Err(e) => {
      println!("Error extracting sender ID: {}", e);
    }
  }
}
