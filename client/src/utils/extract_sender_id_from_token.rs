pub fn extract_sender_id_from_token(token: &str) -> Result<String, Box<dyn std::error::Error>> {
  use jsonwebtoken::{decode, DecodingKey, Validation};
  #[derive(Debug, serde::Deserialize)]
  struct Claims {
    _id: String
  }

  let mut validation = Validation::default();
  validation.insecure_disable_signature_validation();
  let token_data = decode::<Claims>(
    token,
    &DecodingKey::from_secret(&[]),
    &validation
  )?;
  Ok(token_data.claims._id)
}
