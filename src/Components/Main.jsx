import { GoogleGenerativeAI } from "@google/generative-ai";
import { useState } from "react";
import IngredientList from "./IngredientList";
import Recipe from "./Recipe";
import "./styles/Main.css";

export default function Main() {
  const [ingredients, setIngredients] = useState([]);
  const [recipe, setRecipe] = useState();

  async function getRecipe() {
    const genAI = new GoogleGenerativeAI(import.meta.env.VITE_GEMINI_API_KEY);

    const model = genAI.getGenerativeModel({
      model: "gemini-2.5-flash",
      systemInstruction: `
You are an assistant that suggests recipes based on ingredients provided.
Return clean HTML only.
Use:
- <h2> for section headings
- <strong> for emphasis
- <ul> and <li> for lists
Do NOT use markdown symbols like ## or **.
`,
    });

    const prompt = `I have: ${ingredients.join(", ")}`;

    const result = await model.generateContent(prompt);
    setRecipe(result.response.text());
  }

  return (
    <div className="main-container">
      <IngredientList
        ingredients={ingredients}
        setIngredients={setIngredients}
      />

      <button onClick={getRecipe} disabled={!ingredients.length}>
        Get Recipe
      </button>

      <Recipe recipe={recipe} />
    </div>
  );
}
