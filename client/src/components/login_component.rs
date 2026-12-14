use crate::services::user_services;
use reqwest::Client;
use std::io::{self, Write};

pub async fn login_component() -> Result<String, String> {
  println!("\nLOGIN\n");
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
  let res = user_services::login_user(&client, email, password).await;

  match res {
    Ok(response) => {
      if let Some(token) = response["token"].as_str() {
        println!("Login is successful!");
        Ok(token.to_string())
      } else {
        Err("Error: Could not retrieve token.".to_string())
      }
    }
    Err(err) => Err(format!("Login failed: {}", err))
  }
}
