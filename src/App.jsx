import { BrowserRouter, Routes, Route } from "react-router-dom";
import Welcome from "./components/welcome";
import Signup from "./components/signup";
import Login from "./components/login";
import Account from "./components/account";


function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Welcome />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/login" element={<Login />} />
        <Route path="/account" element={<Account />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
