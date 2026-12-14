import './App.css'
import Routing from './components/routing';
import { ToastContainer } from 'react-toastify';
import CartContextprovider from './components/context/cartContextProvider';

function App() {
  

  return (
  <>
  <CartContextprovider>
  <Routing/>
  <ToastContainer/>
  </CartContextprovider>
  </>
  )
}

export default App
