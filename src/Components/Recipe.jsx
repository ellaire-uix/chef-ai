import React from "react";
import "./styles/Recipe.css";

export default function Recipe({ recipe }) {
  if (!recipe) return null;

  return (
    <div className="recipe" dangerouslySetInnerHTML={{ __html: recipe }} />
  );
}
