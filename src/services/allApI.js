import axiosConfig from "./axiosConfig";

// CREATE A NEW RECIPE
export const createRecipe = async (reqBody) => {
  return await axiosConfig("post", "http://localhost:3000/recipe", reqBody);
};

// GET ALL RECIPES
export const getRecipes = async () => {
  return await axiosConfig("get", "http://localhost:3000/recipe", "");
};

// DELETE A RECIPE
export const deleteRecipe = async (id) => {
  return await axiosConfig("delete", `http://localhost:3000/recipe/${id}`, {});
};

// EDIT / UPDATE 
export const editRecipe = async (id, reqBody) => {
  return await axiosConfig("put", `http://localhost:3000/recipe/${id}`, reqBody);
};

