import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Home from "./pages/Home.tsx";
import ThankYou from "./pages/ThankYou.tsx";

function App() {
  return (
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/hvala" element={<ThankYou />} />
        </Routes>
      </BrowserRouter>

  );
}

export default App;