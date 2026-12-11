import { useState } from "react";
import { useAPIData } from "../hooks/use-apidata"
import { useFilter } from "../hooks/use-filter";

export function HookDemo(){

    const categories = useAPIData(`https://fakestoreapi.com/products/categories`);


    const [searchString, setSearchString] = useState('');

    const [electronics] = useState(['SONY TV', 'Samsung TV', 'SONY Camera', 'Nikon Camera']);

    function handleSearchChange(e){
        setSearchString(e.target.value);
    }

    const filteredData = useFilter(searchString, electronics);


    return(
        <div className="container-fluid">
            <h2>Hook Demo</h2>
            <ul>
                {
                    categories.map(category=><li key={category}>{category}</li>)
                }
            </ul>
            <input type="text" onChange={handleSearchChange} placeholder="search" />
            <ul>
                {
                    filteredData.map(item=><li key={item}>{item}</li>)
                }
            </ul>
        </div>
    )
}