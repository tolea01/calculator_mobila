import Menu from './components/modules/Menu/Menu';
import { Route, Routes } from 'react-router-dom';
import Main from './pages/Main/Main';
import CreateOrder from './pages/CreateOrder/CreateOrder';
import Details from './pages/Detail/Details';
import Service from './pages/Services/Service';
import Costs from './pages/Cost/Costs';
import Material from './pages/Material/Material';

function App() {
  return (
    <main className='d-flex'>
      <Menu />
      <Routes>
        <Route path='/' element={<Main />} />
        <Route path='/create-order' element={<CreateOrder />} />
        <Route path='/materials' element={<Material />} />
        <Route path='/materials/edit/:id' element={<Material />} />
        <Route path='/materials' element={<Material />} />
        <Route path='/details' element={<Details />} />
        <Route path='/services' element={<Service />} />
        <Route path='/costs' element={<Costs />} />
      </Routes>
    </main>
  );
}

export default App;
