import Menu from './components/modules/menu/Menu';
import { Route, Routes } from 'react-router-dom';
import Main from './pages/main/Main';
import CreateOrder from './pages/create_order/CreateOrder';
import Detail from './pages/detail/Detail';
import Service from './pages/service/Service';
import Costs from './pages/cost/Costs';
import Material from './pages/material';
import CreateMaterial from './pages/material/Create';
import UpdateMaterial from './pages/material/Update';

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
        <Route path='/materials' element={<Material />} />
        <Route path='/details' element={<Detail />} />
        <Route path='/services' element={<Service />} />
        <Route path='/costs' element={<Costs />} />
      </Routes>
    </main>
  );
}

export default App;
