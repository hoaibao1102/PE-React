import "./App.css";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import { ToastContainer } from "react-toastify";
import Home from "./pages/Home.tsx";
import Dashboard from "./pages/Dashboard.tsx";
import Contact from "./pages/Contact.tsx";
import Detail from "./pages/Detail.tsx";
import Management from "./pages/Management.tsx";
import CreateStudent from "./pages/CreateStudent.tsx";
import EditStudent from "./pages/EditStudent.tsx";
import NavBar from "./components/NavBar.tsx";

function App() {
  return (
    <BrowserRouter>
      <NavBar />
      <ToastContainer />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/student/:id" element={<Detail />} />
        <Route path="/management" element={<Management />} />
        <Route path="/addStudent" element={<CreateStudent />} />
        <Route path="/management/addStudent" element={<CreateStudent />} />
        <Route path="/management/edit/:id" element={<EditStudent />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
