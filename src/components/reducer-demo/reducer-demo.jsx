import { useReducer } from "react"

let initialValues = {
    likes : 0
}

function reducer(state, action){
    switch(action.type){
        case "like": 
        return { likes: state.likes + 1 }
    }
}


export function ReducerDemo(){

    let [state, dispatch] = useReducer(reducer, initialValues);

    function handleLikeClick(){
        dispatch({type:'like'})
    }

    return(
        <div className="container-fluid">
            <h3>Video Tutorial</h3>
            <iframe src="https://www.youtube.com/embed/8iI3_lDe7ak" width="500" height="400"></iframe>
            <div className="mt-3">
                <button onClick={handleLikeClick} className="btn bi bi-hand-thumbs-up"> {state.likes} Likes </button>
                <button className="btn mx-2 bi bi-hand-thumbs-down"> </button>
            </div>
        </div>
    )
}