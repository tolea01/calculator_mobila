import Menu from './components/modules/menu/Menu';
import { Route, Routes } from 'react-router-dom';
import Main from './pages/main/Main';
import CreateOrder from './pages/create_order/CreateOrder';
import Detail from './pages/detail';
import Service from './pages/service';
import Costs from './pages/cost/Costs';
import Material from './pages/material';
import CreateMaterial from './pages/material/Create';
import UpdateMaterial from './pages/material/Update';
import CreateDetail from './pages/detail/Create';
import UpdateDetail from './pages/detail/Update';
import CreateService from './pages/service/Create';
import UpdateService from './pages/service/Update';

function App() {
  return (
    <main className='d-flex'>
      <Menu />
      <Routes>
        <Route path='/' element={<Main />} />
        <Route path='/create-order' element={<CreateOrder />} />
        <Route path='/materials' element={<Material />} />
        <Route path='/materials/create' element={<CreateMaterial />} />
        <Route path='/materials/edit/:id' element={<UpdateMaterial />} />
        <Route path='/details' element={<Detail />} />
        <Route path='/details/create' element={<CreateDetail />} />
        <Route path='/details/edit/:id' element={<UpdateDetail />} />
        <Route path='/services' element={<Service />} />
        <Route path='/services/create' element={<CreateService />} />
        <Route path='/services/edit/:id' element={<UpdateService />} />
        <Route path='/costs' element={<Costs />} />
      </Routes>
    </main>
  );
}

export default App;
