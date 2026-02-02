import React from "react";

function Main() {
  const ingredients = [];
  function handleSubmit(event) {
    event.preventDefault();
    console.log("form submitted");
    const formData = new FormData(event.currentTarget);
    const newIngredient = formData.get("ingredient");
    console.log(newIngredient);
    ingredients.push(...ingredients, newIngredient);
    console.log(ingredients);
  }
  return (
    <div>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          name="ingredient"
          placeholder="Enter the ingredient"
        />
        <button
          onClick={function () {
            console.log("button was clicked");
          }}
        >
          Add Ingredient
        </button>
        <ul>
          {ingredients.map((ingredient, index) => (
            <li key={index}>{ingredient}</li>
          ))}
        </ul>
      </form>
    </div>
  );
}

export default Main;
