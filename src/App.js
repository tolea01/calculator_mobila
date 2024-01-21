import Menu from './components/common/menu/Menu';
import { Route, Routes } from 'react-router-dom';
import Main from './pages/main';
import UpdateOrder from './pages/main/Update';
import CreateOrder from './pages/create_order/CreateOrder';
import Detail from './pages/detail';
import Service from './pages/service';
import Cost from './pages/cost';
import Material from './pages/material';
import CreateMaterial from './pages/material/Create';
import UpdateMaterial from './pages/material/Update';
import CreateDetail from './pages/detail/Create';
import UpdateDetail from './pages/detail/Update';
import CreateService from './pages/service/Create';
import UpdateService from './pages/service/Update';
import CreateCost from './pages/cost/Create';
import UpdateCost from './pages/cost/Update';

function App() {
  return (
    <main className='d-flex'>
      <Menu />
      <Routes>
        <Route path='/' element={<Main />} />
        <Route path='/orders/edit/:id' element={<UpdateOrder />} />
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
        <Route path='/costs' element={<Cost />} />
        <Route path='/costs/create' element={<CreateCost />} />
        <Route path='/costs/edit/:id' element={<UpdateCost />} />
      </Routes>
    </main>
  );
}

export default App;
