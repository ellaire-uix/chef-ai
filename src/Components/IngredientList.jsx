import React, { useState } from "react";
import "./styles/IngredientList.css";

export default function IngredientList({ ingredients, setIngredients }) {
  const [ingredient, setIngredient] = useState("");
  const [editIndex, setEditIndex] = useState(null);
  const [editValue, setEditValue] = useState("");

  function handleSubmit(e) {
    e.preventDefault();
    if (!ingredient.trim()) return;

    setIngredients((prev) => [...prev, ingredient]);
    setIngredient("");
  }

  function deleteIngredient(index) {
    setIngredients((prev) => prev.filter((_, i) => i !== index));
  }

  function startEdit(index, value) {
    setEditIndex(index);
    setEditValue(value);
  }

  function saveEdit(index) {
    if (!editValue.trim()) return;

    setIngredients((prev) =>
      prev.map((item, i) => (i === index ? editValue : item)),
    );
    setEditIndex(null);
    setEditValue("");
  }

  return (
    <div className="container">
      <form onSubmit={handleSubmit} className="form">
        <input
          value={ingredient}
          onChange={(e) => setIngredient(e.target.value)}
          placeholder="Enter ingredient"
          className="input"
        />
        <button className="add-btn">Add</button>
      </form>

      <ul className="list">
        {ingredients.map((item, i) => (
          <li key={i} className="list-item">
            {editIndex === i ? (
              <>
                <input
                  value={editValue}
                  onChange={(e) => setEditValue(e.target.value)}
                  className="edit-input"
                />
                <button onClick={() => saveEdit(i)} className="save-btn">
                  Save
                </button>
                <button
                  onClick={() => setEditIndex(null)}
                  className="cancel-btn"
                >
                  Cancel
                </button>
              </>
            ) : (
              <>
                <span className="text">{item}</span>
                <button onClick={() => startEdit(i, item)} className="edit-btn">
                  Edit
                </button>
                <button
                  onClick={() => deleteIngredient(i)}
                  className="delete-btn"
                >
                  Delete
                </button>
              </>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}
