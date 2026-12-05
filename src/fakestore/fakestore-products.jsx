import axios from "axios";
import { useEffect, useState } from "react";
import { useCookies } from "react-cookie";
import { Link, Outlet, useNavigate, useParams } from "react-router-dom";


export function FakestoreProducts(){

    const [products, setProducts] = useState([{id:0, image:null}]);
    const [cookies, setCookie, removeCookie] = useCookies(['uname']);

    let params = useParams();
    let navigate = useNavigate();

    function LoadProducts(){
        axios.get(`https://fakestoreapi.com/products/category/${params.category}`)
        .then(response=>{
            setProducts(response.data);
        })
    }

    function handleSignout(){
        removeCookie('uname');
        navigate('/');
    }

    useEffect(()=>{
        if(cookies['uname']){
            LoadProducts();
        } else {
            navigate('/login');
        }
    },[])

    return(
        <div>
            <div className="bi fs-4 mb-4 fw-bold bi-columns-gap">
               <span className="mx-4"> {cookies['uname']} </span> <span>Dashboard</span>
               <button onClick={handleSignout} className="mx-2">Signout</button>
            </div>
            <h4> {params.category.toUpperCase()}  </h4>
            <div className="row">
                <div className="col">
                    <div className="d-flex flex-wrap">
                    {
                    products.map(product=>
                        <div className="card m-2" style={{width:'100px'}}>
                            <img className="card-img-top" src={product.image} height="100" />
                            <div className="card-footer">
                                <Link to={`details/${product.id}`}>Details</Link>
                            </div>
                        </div>
                    )
                    }
            </div>
            <Link to="/">Back to Home</Link>
                </div>
                <div className="col">
                    <Outlet />
                    
                </div>
            </div>
        </div>
    )
}