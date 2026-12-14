import { MdAccountCircle } from "react-icons/md";
import "../styles/components/Header.css";

interface HeaderProps {
  setIsAccountActionActive: (value: boolean) => void;
}

function Header({ setIsAccountActionActive }: HeaderProps) {
  return (
    <div className="header-container">
      <div>
        <h1>ShellTalk</h1>
      </div>
      <div>
        <MdAccountCircle
          onClick={() => {
            setIsAccountActionActive(true);
          }}
          style={{ cursor: "pointer" }}
        />
      </div>
    </div>
  );
}

export default Header;
