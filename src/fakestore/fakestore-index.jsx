import { BrowserRouter, Link, Route, Routes } from "react-router-dom";
import { FakestoreHome } from "./fakestore-home";
import { FakestoreProducts } from "./fakestore-products";
import { FakestoreDetails } from "./fakestore-details";
import { FakestoreResults } from "./fakestore-results";
import { lazy, Suspense } from "react";

let FakestoreLogin = lazy(()=> import('./fakestore-login') );

export function FakestoreIndex(){
    return(
        <div>
           <BrowserRouter>
           
            <header className="bg-dark text-white p-2 text-center">
                <div className="fs-1 fw-bold bi bi-bag-fill"> Fakestore</div>
                <Link to="/" className="text-white mx-2">Home</Link> 
                <Link to="/login" className="text-white">Login</Link>
            </header>

            <section className="p-4">
                <Suspense fallback={<div><span className="spinner-border"></span> Loading..</div>}>
                    <Routes>
                        <Route  path="/" element={<FakestoreHome />} />
                        <Route path="products/:category" element={<FakestoreProducts />}>
                            <Route path="details/:id" element={<FakestoreDetails />} />
                        </Route>   
                        <Route path="results" element={<FakestoreResults />} />
                        <Route path="login" element={<FakestoreLogin />} />
                    </Routes>
                </Suspense>
            </section>
           
           </BrowserRouter>
        </div>
    )
}