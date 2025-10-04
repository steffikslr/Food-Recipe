import { useEffect } from "react";
import { useContext } from "react";
import {GlobalContext} from "../../context";
import RecipeItem from "../../components/RecipeItems";

const Home = () => {
    
const {fetchData, recipes, loading} = useContext(GlobalContext);

useEffect(() => {fetchData()}, []);
return(
    <>
        {recipes.length === 0 && !loading && (<p className="text-2xl text-black text-center mt-10">No recipes found</p>)}
        {loading ? <p className="text-2xl text-black text-center mt-10">Recipes are loading...</p>
        :
        <div className="flex flex-wrap gap-15 p-10 ">
            {recipes.map((item) => (
                <RecipeItem recipe={item} />
            ))}
        </div>}
    </>
)
}

export default Home;