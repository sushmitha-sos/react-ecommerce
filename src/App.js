import './App.css';

import { Routes, Route } from 'react-router-dom';
import { useLocation } from 'react-router-dom';
import { useState } from 'react';

import Header from './Components/Header';
import Home from './Components/Home';
import LoginPage from './Components/LoginPage';
import Books from './Components/Books';
import Footwear from './Components/Footwear';
import Groceries from './Components/Groceries';
import Footer from './Components/Footer';
import Cart from './Components/Cart';


function App() {

  const [counter, setCounter] = useState([]);

  let { pathname } = useLocation()
  const isLogin = pathname === '/'

  return (
    <div >
      {!isLogin && <Header counter={counter} setCounter={setCounter} />}
      <Routes>
        <Route path='/' element={<LoginPage />} ></Route>
        <Route path='/Home' element={<Home />} ></Route>
        <Route path='/books' element={<Books counter={counter} setCounter={setCounter} />} ></Route>
        <Route path='/footwear' element={<Footwear />} ></Route>
        <Route path='/groceries' element={<Groceries />} ></Route>
        <Route path='/cart' element={<Cart />} ></Route>
      </Routes>

      {!isLogin && <Footer />}
    </div>
  );
}

export default App;
