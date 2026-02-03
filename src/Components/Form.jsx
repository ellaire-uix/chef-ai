import React from "react";

function Form() {
  function handleSubmit(event) {
    event.preventDefault();

    const formEl = event.currentTarget;
    const formData = new FormData(formEl);
    const email = formData.get("email");
    console.log("Submitted");
  }

  function signup(formData) {
    const email = formData.get("email");
    const password = formData.get("password");
    const employmentStatus = formData.get("employmentStatus");
    const dietaryRestrictions = formData.getAll("dietaryRestrictions");
    const favColor = formData.get("favcolor");

    console.log(dietaryRestrictions);
  }

  return (
    <section>
      <h1>signup form</h1>
      <form>
        <label htmlFor="email ">Email:</label>
        <input
          id="email"
          type="email"
          name="email"
          placeholder="Enter your email..."
        />

        <label htmlFor="password">Password:</label>
        <input
          id="password"
          type="password"
          name="password"
          placeholder="Enter your password..."
        />
        <button>Submit</button>
        <label htmlFor="description">Label text </label>
        <textarea id="description" name="description"></textarea>

        <label>
          <input type="radio" name="employmentStatus" value="student" />
          student
        </label>

        <label>
          <input type="radio" name="employmentStatus" value="jobseeker" />
          jobseeker
        </label>

        <label>
          <input type="radio" name="employmentStatus" value="employed" />
          employed
        </label>

        <fieldset>
          <legend>Dietary Restrictions:</legend>
          <label>
            <input type="checkbox" name="dietaryRestrictions" value="veg" />
            veg
          </label>

          <label>
            <input type="checkbox" name="dietaryRestrictions" value="non-veg" />
            non veg
          </label>

          <label>
            <input type="checkbox" name="dietaryRestrictions" value="vegan" />
            vegan
          </label>
        </fieldset>

        <label htmlFor="favColor">what is your fav color</label>

        <select id="favcolor" name="favcolor">
          <option id="favcolor">red</option>
          <option id="favcolor">blue</option>
          <option id="favcolor">pink</option>
          <option id="favcolor">black</option>
        </select>
      </form>
    </section>
  );
}

export default Form;
