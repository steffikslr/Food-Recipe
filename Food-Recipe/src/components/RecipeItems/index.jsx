import { NavLink } from "react-router-dom";

 const RecipeItems = ({recipe}) => {
    
    return (
        <div className="w-74 px-4 py-6 bg-white rounded-lg shadow-md shadow-black-400">
            <img src={recipe.strMealThumb} className="w-full h-44 object-cover rounded-lg"/>
            <h2 className="text-gray-700 mt-2">{recipe.strCategory}</h2>
            <h1 className="font-bold text-xl">{recipe.strMeal}</h1>
            
            <NavLink to={`/recipe-item/${recipe.idMeal}`}>
                <button className="cursor-pointer bg-black w-full mt-3 py-2 rounded-lg text-white text-transform: uppercase text-sm">Recipe Details</button>
            </NavLink>
            

        </div>
    )
}

export default RecipeItems;