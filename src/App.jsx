import Ruleta from "./components/Ruleta/Ruleta.jsx";
import Login from "./screen/Login/Login.jsx";
import "./App.css";
import { Route, Routes } from "react-router-dom";

function App() {




  return (
    <>
      {/* rutas del login y el cuerpo de la ruleta */}
      <Routes>
        {/* Ruta para el login */}
        <Route path="/Ruleta" element={<Ruleta />} />
        {/* aca va ruta de la ruleta */}
        <Route path="/" element={< Login />} />
      </Routes>
    </>
  );}

export default App;
