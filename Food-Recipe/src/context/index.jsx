import { createContext, useEffect, useState } from "react";  
export const GlobalContext = createContext(null);

export default function GlobalState({children}) {
    const [searchParam, setSearchParam] = useState('');
    const [recipes, setRecipes] = useState([]);
    const [loading, setLoading] = useState(false);
    const [favorites, setFavorites] = useState(() =>{
        const storedFavorites = localStorage.getItem("favorites");
        return storedFavorites ? JSON.parse(storedFavorites) : [];
    });

    async function fetchData() {
        try{
            setLoading(true);
            const data = await fetch(`https://www.themealdb.com/api/json/v1/1/search.php?s=${searchParam}`);
            const result = await data.json();
            result.meals ? setRecipes(result.meals) : setRecipes([]);
            setLoading(false);
            
        }
        catch(error) {
            console.error(error);
            setLoading(false);
        }
    }
    
    useEffect(() => {
        localStorage.setItem("favorites", JSON.stringify(favorites));
    }, [favorites]);

    
    return (
        <GlobalContext.Provider value={{searchParam, setSearchParam, fetchData, recipes, loading, favorites, setFavorites}}>
            {children}
        </GlobalContext.Provider>
    )
};