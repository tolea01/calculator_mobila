import Login from './pages/Login/Login';
import Menu from './components/Menu/Menu';
import { Route, Routes } from 'react-router-dom';
import Main from './pages/Main/Main';
import CreateOrder from './pages/CreateOrder/CreateOrder';
import Details from './pages/Detail/Details';
import Materials from './pages/Materials/Materials';
import Services from './pages/Services/Services';
import Costs from './pages/Cost/Costs';

function App() {
  return (
    <main className='d-flex'>
      <Menu />
      <Routes>
        <Route path='/' element={<Main />} />
        <Route path='/create-order' element={<CreateOrder />} />
        <Route path='/details' element={<Details />} />
        <Route path='/materials' element={<Materials />} />
        <Route path='/services' element={<Services />} />
        <Route path='/costs' element={<Costs />} />
      </Routes>
    </main>
  );
}

export default App;
