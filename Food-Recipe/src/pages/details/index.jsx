import { use, useContext, useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { GlobalContext } from "../../context";

const Details = () => {

const { id } = useParams();
const [recipeDetails, setRecipeDetails] = useState(null);
const [ingredients, setIngredients] = useState([]);
const {favorites, setFavorites } = useContext(GlobalContext);
const [isFavorite, setIsFavorite] = useState(false);

async function fetchRecipeDetails() {
    try {
        const data = await fetch(`https://www.themealdb.com/api/json/v1/1/lookup.php?i=${id}`);
        if(!data.ok) {
            throw new Error('Failed to fetch recipe details');
        }
        const result = await data.json();
        setRecipeDetails(result.meals[0]);
        console.log(result.meals[0]);
        
    }
    catch(error) {
        console.error(error);
    }   
}

const getIngredients = () => {
    if(!recipeDetails) return;
    let ingredientsArray = [];
    for(let i = 1; i <= 20; i++) {
        
        let ingredient = recipeDetails[`strIngredient${i}`];
        let measure = recipeDetails[`strMeasure${i}`];
        if(ingredient && ingredient.trim() !== "" && measure && measure.trim() !== "") { 
            ingredientsArray.push({ingredient, measure});
            
        }
    }
    
    setIngredients(ingredientsArray);

}

const toggleFavorites = () => {
    const check = checkIsFavorite();
    
    // If not in favorites, add it
    if (!check){
        setFavorites([...favorites, recipeDetails]);
        setIsFavorite(true);
    }
    // If already in favorites, remove it
    else {
        const newFavorites = favorites.filter(item => item.idMeal !== id);
        setFavorites(newFavorites);
        setIsFavorite(false);
    }
}

function checkIsFavorite (){
    return favorites.some(item => item.idMeal === id);
}



useEffect(() => {
    fetchRecipeDetails();
}, [])

useEffect(() => {getIngredients()}, [recipeDetails])

useEffect(() => {
  if (recipeDetails) {
    setIsFavorite(checkIsFavorite());
  }
}, [favorites, recipeDetails]);



return(
    <>
        {recipeDetails == null && <p className="text-2xl text-black text-center mt-10">No Recipe Details...</p>}
        <div className="p-10 flex gap-10">
            <img src={recipeDetails?.strMealThumb} className="h-100"></img>
            <div>
                <h1 className=" mb-1 text-gray-700">{recipeDetails?.strCategory}</h1>
                <h1 className="text-3xl font-bold">{recipeDetails?.strMeal}</h1>
                <button onClick={toggleFavorites} className="mb-4 cursor-pointer bg-black w-50 mt-3 py-2 rounded-lg text-white text-transform: uppercase text-sm">
                   {isFavorite ? 'Remove from favorites' : 'Add to favorites' } 
                </button>
                <p className="text-xl mb-1">Ingredients:</p>
                <ul>
                    {ingredients.map((item, index) => (
                        <li className="list-disc ml-5" key={index}>
                            {item.measure} - {item.ingredient}
                        </li>))}
                </ul>
                <p className="text-xl mt-4 mb-1">Instructions:</p>
                <p>{recipeDetails?.strInstructions}</p>
                </div>
            </div>
    </>
   
)
}

export default Details;