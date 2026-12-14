use crate::configs::config::API_URL;
use reqwest::Client;
use serde_json::{json, Value};

pub async fn register_user(
  client: &Client,
  username: &str,
  email: &str,
  password: &str
) -> Result<Value, reqwest::Error> {
  let url = format!("{}/api/register", API_URL);

  let credentials = json!({
      "username": username,
      "email": email,
      "password": password
  });

  let response = client.post(&url).json(&credentials).send().await?;
  response.json().await
}

pub async fn login_user(
  client: &Client,
  email: &str,
  password: &str
) -> Result<Value, reqwest::Error> {
  let url = format!("{}/api/login", API_URL);

  let credentials = json!({
      "email": email,
      "password": password
  });

  let response = client.post(&url).json(&credentials).send().await?;
  response.json().await
}

pub async fn get_user_profile(client: &Client, user_id: &str) -> Result<Value, reqwest::Error> {
  let url = format!("{}/api/user/{}", API_URL, user_id);
  let response = client.get(&url).send().await?;
  response.json().await
}

pub async fn update_user_profile(
  client: &Client,
  user_id: &str,
  updated_profile: Value
) -> Result<Value, reqwest::Error> {
  let url = format!("{}/api/user/{}", API_URL, user_id);
  let response = client.put(&url).json(&updated_profile).send().await?;
  response.json().await
}

pub async fn delete_user(client: &Client, user_id: &str) -> Result<Value, reqwest::Error> {
  let url = format!("{}/api/user/{}", API_URL, user_id);
  let response = client.delete(&url).send().await?;
  response.json().await
}
