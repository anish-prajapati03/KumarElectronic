import { BrowserRouter, Routes, Route } from "react-router-dom";
import Nav from "./components/Nav";
import HomePage from "./pages/Home";
import RiseTicket from "./pages/Riseticket";
import Batteries from "./pages/Batteries";

function App() {
  return (
    <BrowserRouter>
      <Nav />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/ticket" element={<RiseTicket />} />
        <Route path="/battery" element={<Batteries />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
