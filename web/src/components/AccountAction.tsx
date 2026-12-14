import "../styles/components/AccountAction.css";

interface AccountActionProps {
  setIsAccountActionActive: (value: boolean) => void;
}

function AccountAction({ setIsAccountActionActive }: AccountActionProps) {
  const logout = () => {
    localStorage.removeItem("jwtToken");
    setIsAccountActionActive(false);
  };

  return (
    <div className="account-action-wrap">
      <div className="account-action-container">
        <button>Edit</button>
        <button
          onClick={() => {
            logout();
          }}
        >
          Logout
        </button>
        <button
          onClick={() => {
            setIsAccountActionActive(false);
          }}
        >
          Close
        </button>
      </div>
    </div>
  );
}

export default AccountAction;
