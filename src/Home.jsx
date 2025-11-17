import React, { useEffect, useState } from "react";
import { createRecipe, deleteRecipe, editRecipe, getRecipes } from "./services/allApI";
import { useNavigate } from "react-router-dom";


const Home = () => {
  const [recipeName, setRecipeName] = useState("");
  const [ingredients, setIngredients] = useState("");
  const [cookingTime, setCookingTime] = useState("");
  const [recipeData, setRecipeData] = useState([]);
  const [editId, setEditId] = useState(null);
  const [searchQuery, setSearchQuery] = useState("");

  const navigate = useNavigate();

  useEffect(() => {
    fetchRecipes();
  }, []);

  const fetchRecipes = async () => {
    const res = await getRecipes();
    if (res.status === 200) setRecipeData(res.data);
  };

  const addRecipe = async () => {
    if (!recipeName || !ingredients || !cookingTime) return alert("Fill all fields");

    const res = await createRecipe({ recipeName, ingredients, cookingTime });
    if (res.status === 201) {
      alert("Recipe Added ");
      clearFields();
      fetchRecipes();
    }
  };

  const updateRecipe = async () => {
    if (!recipeName || !ingredients || !cookingTime) return alert("Fill all fields");

    const res = await editRecipe(editId, { recipeName, ingredients, cookingTime });
    if (res.status === 200) {
      alert("Recipe Updated ");
      clearFields();
      setEditId(null);
      fetchRecipes();
    }
  };

  const deleteRecipeHandler = async (id) => {
    if (window.confirm("Are you sure you want to delete this recipe?")) {
      const res = await deleteRecipe(id);
      if (res.status === 200) fetchRecipes();
    }
  };

  const editHandler = (recipe) => {
    setRecipeName(recipe.recipeName);
    setIngredients(recipe.ingredients);
    setCookingTime(recipe.cookingTime);
    setEditId(recipe.id);
  };

  const clearFields = () => {
    setRecipeName("");
    setIngredients("");
    setCookingTime("");
  };

  const filteredRecipes = recipeData.filter((r) =>
    r.recipeName.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="container mt-5 p-4 bg-white border rounded">
      <button className="btn btn-secondary mb-3" onClick={() => navigate("/")}>
        ⬅ Back to Home
      </button>

      <h1 className="text-center mb-4">🍳 Recipe Book</h1>

      {/* Search */}
      <div className="row mb-3">
        <div className="col-md-6">
          <input
            type="text"
            className="form-control"
            placeholder="Search Recipes by Name"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
      </div>

      {/* Input Fields */}
      <div className="row g-3 mb-4">
        <div className="col-md-4">
          <input
            type="text"
            className="form-control"
            placeholder="Recipe Name"
            value={recipeName}
            onChange={(e) => setRecipeName(e.target.value)}
          />
        </div>
        <div className="col-md-4">
          <input
            type="text"
            className="form-control"
            placeholder="Ingredients"
            value={ingredients}
            onChange={(e) => setIngredients(e.target.value)}
          />
        </div>
        <div className="col-md-3">
          <input
            type="number"
            className="form-control"
            placeholder="Cooking Time"
            value={cookingTime}
            onChange={(e) => setCookingTime(e.target.value)}
          />
        </div>
        <div className="col-md-1 d-grid">
          {editId ? (
            <>
              <button onClick={updateRecipe} className="btn btn-warning mb-1">
                Update
              </button>
              <button
                onClick={() => { clearFields(); setEditId(null); }}
                className="btn btn-secondary"
              >
                Cancel
              </button>
            </>
          ) : (
            <button onClick={addRecipe} className="btn btn-primary">
              Add
            </button>
          )}
        </div>
      </div>

      {/* Table */}
      <table className="table table-bordered table-striped">
        <thead className="table-dark">
          <tr>
            <th>#</th>
            <th>Recipe Name</th>
            <th>Ingredients</th>
            <th>Cooking Time</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {filteredRecipes.length > 0 ? (
            filteredRecipes.map((r, idx) => (
              <tr key={idx}>
                <td>{idx + 1}</td>
                <td>{r.recipeName}</td>
                <td>{r.ingredients}</td>
                <td>{r.cookingTime}</td>
                <td className="d-flex gap-2">
                  <button onClick={() => editHandler(r)} className="btn btn-outline-success">
                    Edit
                  </button>
                  <button onClick={() => deleteRecipeHandler(r.id)} className="btn btn-outline-danger">
                    Delete
                  </button>
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="5" className="text-center">
                No recipes found
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
};

export default Home;
