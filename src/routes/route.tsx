import {
  createBrowserRouter,
  createRoutesFromElements,
  Route,
  RouterProvider,
} from "react-router-dom";
import { lazy } from "react";
import StarryNight from "../night/night";
const App = lazy(() => import("../App"));

const Router = () => {
  const router = createBrowserRouter(
    createRoutesFromElements(
      <Route path="/" element={<App />}>
        
        <Route index element={<StarryNight />}></Route>
      </Route>
    )
  );
  return <RouterProvider router={router} />;
};

export default Router;
