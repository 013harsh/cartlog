import Mainroutes from './routes/Mainroutes'
import Nav from './Component/Nav';
import { useDispatch } from 'react-redux';
import { useEffect } from 'react';
import { asynccurrentuser } from './Store/actions/UserAction';
// import { asyncCreateProduct } from './Store/actions/productAction';
import { asyncloadProducts } from './Store/actions/productAction';

const App = () => {

  const dispatch = useDispatch();
  useEffect(() => {
    dispatch(asynccurrentuser());
    dispatch(asyncloadProducts()); 
  }, []); 

  return (
    <div className="w-screen p-[0%] h-screen overflow-auto text-white bg-gray-900 font-roboto">
      <Nav/>
      <Mainroutes />
    </div>
  );
};

export default App;   