import { useNavigate } from "react-router-dom";

function Navbar() {

  const navigate = useNavigate();

  const handleLogout = () => {

    localStorage.removeItem("token");

    navigate("/");

  };

  return (

    <div className="flex justify-between items-center p-5 bg-white/20 backdrop-blur-lg border-b border-white/30">

      <h1 className="text-3xl font-bold text-white">
        AI Interview
      </h1>

      <div className="flex items-center gap-5">

        <div className="text-white font-semibold">
          Welcome User 👋
        </div>

        <button
          onClick={handleLogout}
          className="bg-red-500 px-5 py-2 rounded-xl text-white font-bold hover:scale-105 transition"
        >
          Logout
        </button>

      </div>

    </div>

  );

}

export default Navbar;