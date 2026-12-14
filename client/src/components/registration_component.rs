use crate::services::user_services;
use reqwest::Client;
use std::io::{self, Write};

pub async fn registration_component() -> Result<String, String> {
  println!("\nREGISTRATION\n");

  print!("username: ");
  io::stdout().flush().unwrap();
  let mut username = String::new();
  std::io::stdin().read_line(&mut username).unwrap();
  let username: &str = username.trim();

  print!("email: ");
  io::stdout().flush().unwrap();
  let mut email = String::new();
  std::io::stdin().read_line(&mut email).unwrap();
  let email: &str = email.trim();

  print!("password: ");
  io::stdout().flush().unwrap();
  let mut password = String::new();
  std::io::stdin().read_line(&mut password).unwrap();
  let password: &str = password.trim();

  let client = Client::new();
  let res = user_services::register_user(&client, username, email, password).await;

  match res {
    Ok(response) => {
      if let Some(token) = response["token"].as_str() {
        println!("Registration is successful!");
        Ok(token.to_string())
      } else {
        Err("Error: Could not retrieve token.".to_string())
      }
    }
    Err(err) => Err(format!("Registration failed: {}", err))
  }
}
