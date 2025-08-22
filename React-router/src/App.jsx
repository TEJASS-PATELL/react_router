import { createBrowserRouter, RouterProvider } from "react-router-dom";
import Movie from "./pages/Movie";
import About from "./pages/About";
import Home from "./pages/Home";
import Applayout from "./components/Layouts/Applayout";
import "./App.css";
import Errorpage from "./pages/Errorpage";
import {getMoviesdata} from "./API/APIdata";
import MoviesDetail from "./components/UI/MoviesDetail";
import { getMoviesdetail } from "./API/GetMoviedetail";
import Contact from "./pages/Contact";


const App = () => {

  const router = createBrowserRouter([
    {
      path:"/",                               // Route is like a rule that links a URL to a component.
      element:<Applayout/>,
      errorElement:<Errorpage/>,
      children: [
        {
            path:"/",               /* Together, the base URL and the path make the full URL.   */
            element:<Home/>
            },
            {
              path:"/about",
              element:<About/>
            },
            {
              path:"/movies",
              element:<Movie/>,
              loader: getMoviesdata, // This refers to a loader function that will run before rendering the route. A loader function is typically used to fetch or prepare data that the component needs before it's rendered. Here, getMoviesdata is likely a function that fetches movie data from an API or database, and this data will be passed to the <Movie /> component when it renders. -> loader component ke render hone se pehle runhota hai.
            },
            {
              path:"/movies/:movieID",
              element:<MoviesDetail/>,
              loader: getMoviesdetail,
            },
            {
              path:"/contact",
              element:<Contact/>
        },
      ]
    },
  ])
  return (
    <>
    {/* <h1>Hello React-Router</h1> */}
    <RouterProvider router={router}></RouterProvider>
    </>
  )
}
export default App;