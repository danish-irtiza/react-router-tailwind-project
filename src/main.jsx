import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'  
import App from './App.jsx'
import { createBrowserRouter, createRoutesFromElements, Route, RouterProvider } from 'react-router-dom'
import { Home, About, Product, User, Github , PrivacyPolicy , TermsAndConditions , NotFound,Login , Signup , FreeTrial} from "./Components"

const router = createBrowserRouter(
  createRoutesFromElements(
    <Route path="/" element={<App />}>
      <Route index element={<Home />} />
      <Route path="about" element={<About />} />
 <Route
  path="github-info"
  element={<Github />}
  loader={async () => {
    let response = await fetch("https://api.github.com/users/danish-irtiza");
    let data = await response.json();
    return data;
  }}
/>
      <Route path="product" element={<Product/>}/>
   
    
      <Route path="user/:id" element={<User />} />
      <Route path="privacy-policy" element={<PrivacyPolicy />} />
      <Route path="terms-condition" element={<TermsAndConditions />} />
      <Route path="login" element={<Login />} />
      <Route path="signup" element={<Signup />} />
         <Route path="free-trial" element={<FreeTrial/>} />
      <Route path="*" element={<NotFound />} />
    </Route>
  )
);

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>
)
// const router = createBrowserRouter([
//   {
//     path: '/',
//     element: <App/>,
//     children: [

//       {
//         path: "",
//         element: <Home/>
//       },
//       {
//         path: "about",
//         element: <About/>
//       },
// {
//path: "product",
//element: <Product/>
//
//}
//     ]
//   }
// ])