import React from "react";
import { BackServer } from "../../components/Back-end/BackEnd";
import { ROUTES } from "../../const";
import { useNavigate } from "react-router";
import { FaUser } from "react-icons/fa";
import { FaSignInAlt } from "react-icons/fa";



export const Login = () => {
  const [email, setEmail] = React.useState("");
  const [password, setPassword] = React.useState("");

  const navigate = useNavigate();

  React.useEffect(() => {
    const token = localStorage.getItem("token");

    if (token) {
      navigate(ROUTES.STATISTICS);
    }
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();

    localStorage.setItem("token", "muradnuhzada@gmail.com");  

    if (BackServer.email == email && BackServer.password == password) {
      navigate(ROUTES.STATISTICS);
    } else {
      alert("Email və ya password səhvdir. Yenidən cəhd edin.");
    }
    setEmail("");
    setPassword("");
  };

  return (
    <>
      <div className="bg-[url('../../../public/login.png')] bg-no-repeat bg-cover w-full h-screen flex justify-center items-center bg-[#7DD3C7]">
        <div className="w-80 flex flex-col gap-6 border border-gray-200 p-6 shadow-lg rounded-sm bg-white ">
          <div>
            <div className="flex justify-center pt-3 pb-8 ">
              <span className="border border-3 rounded-full p-5 text-gray-400"><FaUser className="text-4xl"/></span>
            </div>
            <h1 className="text-black font-bold  text-xl text-center"> 
           Hələ Adın Qoymamışıq
           <p className="text-gray-400 text-sm font-normal mt-2"> Tələbənin şəxsi kabineti</p>
          </h1>
          </div>
          
          <form className="flex flex-col" onSubmit={handleSubmit}>
            <label htmlFor="email" className="font-bold text-gray-700 py-1">
              Login
            </label>
            <input
              id="email"
              className="border border-gray-400 py-1 px-2 mt-1 mb-3 rounded-sm outline-none"
              type="email"
              required
              placeholder="Emailinizi daxil edin"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
            <label htmlFor="password" className="font-bold text-gray-700 py-1">
              Şifrə
            </label>
            <input
              id="password"
              className="border border-gray-400 py-1 px-2 mt-1 mb-3 rounded-sm outline-none"
              type="password"
              required
              placeholder="Şifrənizi daxil edin"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
            <button className="flex items-center gap-2 justify-center bg-blue-500 text-white font-bold my-4 py-2 rounded-sm">
             <span> Daxil ol</span>
              <FaSignInAlt  />
            </button>
          </form>
        </div>
      </div>
    </>
  );
};
