import { FaArrowDown } from "react-icons/fa6";
import "../styles/components/ToBottomButton.css";

interface ToBottomButtonProps {
  showButton: boolean;
  onScrollClick: () => void;
}

function ToBottomButton({ showButton, onScrollClick }: ToBottomButtonProps) {
  if (!showButton) return null;

  return (
    <button className="to-bottom-btn" onClick={onScrollClick}>
      <FaArrowDown />
    </button>
  );
}

export default ToBottomButton;
