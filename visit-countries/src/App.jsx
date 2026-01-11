import { createBrowserRouter, RouterProvider } from "react-router-dom";

import { Home } from "./pages/Home";
import { Contect } from "./pages/Contect";
import { Country } from "./pages/Country";
import { About } from "./pages/About";
import { AppLayout } from "./components/Layout/AppLayout";
import { ErrorPage } from "./pages/UI/ErrorPage";

const router = createBrowserRouter([

  {
    path:"/",
    element:<AppLayout/>,
    errorElement:<ErrorPage/>,
    children:[
      {
    path:"/",
    element:<Home/>
  },
  {
    path:"contect",
    element:<Contect/>
  },
  {
    path:"country",
    element:<Country/>
  },
  {
    path:"about",
    element:<About/>,
  },
    ]
  }

])


import "./App.css";


const App = ()=>{
  return <RouterProvider router={router}>
            <h1>Hello From App</h1>
         </RouterProvider>
}

export default App;