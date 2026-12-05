import {  useState } from "react"
import { useCookies } from "react-cookie";
import { useNavigate } from "react-router-dom";

export default function FakestoreLogin(){

    const [userId, setUserId] = useState(null);
    const [cookies, setCookie, removeCookie] = useCookies(['uname']);

    let navigate = useNavigate();

    function handleIdChange(e){
        setUserId(e.target.value);
    }

    function handleLoginClick(){
        setCookie('uname', userId, { expires: new Date('2026-12-6') });
        navigate('/');
    }

    return(
        <div>
            <h3>Login</h3>
            <dl>
                <dt>User Id</dt>
                <dd><input type="text" onChange={handleIdChange} /></dd>
                <dt>Password</dt>
                <dd><input type="password" /> </dd>
            </dl>
            <button onClick={handleLoginClick}>Login</button>
        </div>
    )
}