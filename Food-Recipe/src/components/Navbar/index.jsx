import { NavLink, useNavigate } from "react-router-dom";
import { useContext, useEffect } from "react";
import {GlobalContext} from "../../context";

const Navbar = () => {
    const {searchParam, setSearchParam, fetchData} = useContext(GlobalContext);
    const navigate = useNavigate();

    function handleSubmit(event) {
        event.preventDefault();
        fetchData();
        navigate('/');
        
    }

    return (
        <nav className="flex flex-row justify-between mt-7 ml-10 mr-10 mb-2">
            <h1 className="cursor-pointer">
                <NavLink to={'/'}>FoodRecipe</NavLink></h1>
            <form onSubmit={handleSubmit}>
                <input
                    className="px-4 py-2 border-1 border-violet-200 rounded-full outline-none bg-white/75 lg:w-96 shadow-md shadow-violet-100 focus:shadow-violet-200"
                    type="text"
                    placeholder="Search..." 
                    value={searchParam}
                    onChange={(event) => setSearchParam(event.target.value)}/>
            </form>

            <ul className="flex gap-5">
                <li className="cursor-pointer">
                    <NavLink to={'/'}>Home</NavLink></li>
                <li className="cursor-pointer">
                    <NavLink to={'/favorites'}>Favorites</NavLink></li>
            </ul>

        </nav>
    )
}

export default Navbar;