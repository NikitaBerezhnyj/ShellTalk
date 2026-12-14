use colored::*;

pub fn message_component(sender: String, message: String) {
  println!("{}: {}", sender.green(), message);
}
