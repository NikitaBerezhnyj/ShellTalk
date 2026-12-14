use crate::config;

pub fn extract_sender_id_from_token(token: &str) -> Result<String, Box<dyn std::error::Error>> {
  use jsonwebtoken::{decode, DecodingKey, Validation};
  #[derive(Debug, serde::Deserialize)]
  struct Claims {
    _id: String
  }

  let secret = config::JWT_SECRET;
  let token_data = decode::<Claims>(
    token,
    &DecodingKey::from_secret(secret.as_ref()),
    &Validation::default()
  )?;
  Ok(token_data.claims._id)
}
