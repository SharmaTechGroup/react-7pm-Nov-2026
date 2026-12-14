import { useEffect, useMemo, useState } from "react";

export function useFilter(searchString, data){

    const filteredData = useMemo(()=>{

        return data.filter(item=> item.toLowerCase().includes(searchString.toLowerCase()));

    },[searchString]);

    return filteredData;
    
}