import "../styles/components/CommandSuggestions.css";

interface CommandSuggestionsProps {
  input: string;
  onCommandClick: (command: string) => void;
}

const commands = ["/help", "/history", "/user", "/active", "/settings", "/clear", "/exit"];

function CommandSuggestions({ input, onCommandClick }: CommandSuggestionsProps) {
  const filteredCommands = commands.filter(command => command.startsWith(input));

  if (filteredCommands.length === 0) return null;

  return (
    <div className="command-suggestions">
      {filteredCommands.map((command, index) => (
        <div key={index} className="command-suggestion" onClick={() => onCommandClick(command)}>
          {command}
        </div>
      ))}
    </div>
  );
}

export default CommandSuggestions;
