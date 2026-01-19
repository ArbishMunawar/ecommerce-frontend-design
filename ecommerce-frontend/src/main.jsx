import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
// import { SearchProvider } from "./hooks/searchContet.jsx";
import {createBrowserRouter,RouterProvider} from "react-router";
import App from './App.jsx'
import HomePage from './ui/pages/HomePage.jsx';
import ProductsDeatilPage from './ui/pages/ProductsDeatilPage.jsx';
const router = createBrowserRouter([
  {

    path: "/",
    element: <App />,
    children: [
      { index: true, path:"/", element: <HomePage /> },
      // { path: "/recommended", element: <RecommendedPage /> },
      // { path: "/categories/:category", element: <CategoriesPage /> },
      { path:"/products/:id", element: <ProductsDeatilPage/>},
      // { path: "/authors", element: <AllAuthorsPage /> },
      // { path: "/author/:id", element: <AuthorDeatilsSection /> },
      // { path: "/books", element: <AllOnlineBooks /> },
      // { path: "/booksdetail/:category", element: <AllOnlineBooksDeatils /> },
      // { path: "/book/:id", element: <EachBookDetail /> },
      // { path: "/search", element: <SearchResultsPage  /> },
      // { path: "/login", element: <Login /> },
      // { path: "/login/signup", element: <SignUpPage /> },
    ],
  },
]);


createRoot(document.getElementById('root')).render(
  <StrictMode>
   {/* <SearchProvider> */}
    <RouterProvider router={router} />
    {/* </SearchProvider> */}
  </StrictMode>,
)
