import React from "react";
import { Link } from "react-router-dom";

export default function NavBar() {
  return (
    <nav>
      <h2>ProductA</h2>
      <ul>
        <li>
          <Link to={"/"}>Home</Link>
        </li>
        <li>
          <Link to={"/dashboard"}>Dasboard</Link>
        </li>
        <li>
          <Link to={"/"}>Admin</Link>
        </li>
      </ul>
    </nav>
  );
}
