use std::io::{self, Write};

pub fn input_component() -> String {
  print!("> ");
  io::stdout().flush().unwrap();
  let mut input = String::new();
  std::io::stdin().read_line(&mut input).unwrap();
  input.trim().to_string()
}
