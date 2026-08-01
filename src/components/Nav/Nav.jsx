import React from "react";
import styles from "./Nav.module.css";
import { NavLink } from "react-router";
import logo from "../../assets/coder.png";

const Nav = () => {
  return (
    <nav className={styles.navbar}>
      <NavLink to="/">
        <img src={logo} alt="logo coderhouse" width={150} />
      </NavLink>
      <ul>
        <li>
          <NavLink to="/">Home</NavLink>
        </li>
        <li>
          <NavLink to="/contact">Contact</NavLink>
        </li>
        <li>
          <NavLink to="/about">About</NavLink>
        </li>
      </ul>
    </nav>
  );
};

export default Nav;
