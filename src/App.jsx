import React from "react";
import styles from "./App.module.css";
import { Routes, Route } from "react-router";
// Pages
import Home from "./pages/Home/Home";
import Contact from "./pages/Contact/Contact";
import About from "./pages/About/About";
import NotFound from "./pages/NotFound/NotFound";
import User from "./pages/User/User";
// Components
import Nav from "./components/Nav/Nav";

//  fetch("https://jsonplaceholder.typicode.com/users/") TODOS LOS USUARIOS
//  fetch("https://jsonplaceholder.typicode.com/users/${ID_DEL_USUARIO}") UN UNICO USUARIO

const App = () => {
  return (
    <div>
      <Nav />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/about" element={<About />} />
        <Route path="/user/:id" element={<User />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </div>
  );
};

export default App;
