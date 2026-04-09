import React from 'react';
import { Route, Routes } from 'react-router-dom';
import Header from './components/Header/Header';
import Home from './components/Home/Home';
import About from './components/About/About';
import Footer from './components/Footer/Footer';
import Contact from './components/Contact/Contact';
import User from './components/User/User';

function App() {
  return (
<div className="flex flex-col min-h-screen">
  <Header />

  <main className="flex grow pt-20">
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/about" element={<About />} />
      <Route path="/contact" element={<Contact />} />
      <Route path="/user/:UserId" element={<User />} />
    </Routes>
  </main>

  <Footer />
</div>

  );
}

export default App;
