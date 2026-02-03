import { ChefHat } from "lucide-react";
import React from "react";
import "./styles/Header.css";

function Header() {
  return (
    <div className="header-container">
      <ChefHat />

      <h2>chefAI</h2>
    </div>
  );
}

export default Header;
