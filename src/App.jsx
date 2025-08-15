import "./App.css";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import Home from "./screens/home/Home";
import PropertyDetails from "./screens/details/PropertyDetails";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/details" element={<PropertyDetails />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
