import { useContext } from "react";
import { GlobalContext } from "../../context";
import RecipeItem from "../../components/RecipeItems";

const Favorites = () => {
    const {favorites} = useContext(GlobalContext);

return(
    <>
    <h1 className="text-4xl mt-8 font-bold text-center">Favorites</h1>
     {favorites.length === 0 && (<p className="text-2xl text-black text-center mt-10">No favorites added..</p>)}
        <div className="flex flex-wrap gap-15 p-10 ">
            {favorites.map((item) => (
                <RecipeItem recipe={item} />
            ))}
        </div>
    </>
)
}

export default Favorites;