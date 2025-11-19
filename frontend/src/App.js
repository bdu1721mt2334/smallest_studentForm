import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./Home";
import Login from "./Login";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        
        <Route path="/home" element={<Home />} />
        <Route path="/" element={<Login />} />
        

      </Routes>
    </BrowserRouter>
  );
}
