import { useEffect } from "react";
import { useNavigate } from "react-router-dom";

function Logout() {
  const navigate = useNavigate();

  useEffect(() => {
    localStorage.clear();

    setTimeout(() => {
      navigate("/login");
    }, 2000);
  }, []);

  return (
    <div>
      <h1>Logging Out...</h1>
      <p>Redirecting to Login Page...</p>
    </div>
  );
}

export default Logout;
