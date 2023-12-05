import Login from './pages/Login/Login';
import Menu from './components/Menu/Menu';
import {Route, Routes} from "react-router-dom";
import Main from "./pages/Main/Main";
import CreateOrder from "./pages/CreateOrder/CreateOrder";
import Edit from "./pages/Edit/Edit";
import Add from "./pages/Add/Add";

function App() {
  return (
    <main className="d-flex">
      <Menu/>
      <Routes>
        <Route path="/" element={<Main/>}/>
        <Route path="/create-order" element={<CreateOrder/>}/>
        <Route path="/edit" element={<Edit/>}/>
        <Route path="/add" element={<Add/>}/>
      </Routes>
    </main>
  );
}

export default App;
