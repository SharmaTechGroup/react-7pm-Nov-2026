import { useEffect, useInsertionEffect, useState } from "react"

function Login(){

    useEffect(()=>{
        console.log(`Login Mounted`);
        return()=>{
            console.log(`Login Unmounted`);
        }
    },[])

    return(
        <div>
            <h2>Login</h2>
        </div>
    )
}

function Register(){
    useEffect(()=>{
        console.log(`Register Mounted`);
        return()=>{
            console.log(`Register Unmounted`);
        }
    },[])
    useInsertionEffect(()=>{
        let style = document.createElement("style");
        style.innerHTML= `
           h2 {
              color:red;
           }
        `;
        document.querySelector("head").appendChild(style);
    },[])
    return(
        <div>
            <h2>Register</h2>
        </div>
    )
}


export function EffectDemo(){

    const [view, setView] = useState('');

    function LoginClick(){
        setView(<Login />);
    }
    function RegisterClick(){
        setView(<Register />);
    }

    return(
        <div className="container-fluid">
            <button onClick={LoginClick}>Login</button>
            <button onClick={RegisterClick}>Register</button>
            <hr />
            {view}
        </div>
    )
}