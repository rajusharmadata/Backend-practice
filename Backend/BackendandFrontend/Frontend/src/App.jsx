import React from 'react';
import { BrowserRouter,Routes,Route } from 'react-router-dom';
import Home from './components/Home';
import User from './components/User';

const App = () => {
  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route path='/' element={<Home />} />
          <Route path='/create/user'element = {<User/>}/>
        </Routes>
      </BrowserRouter>

    </>
  );
};

export default App;
