import { createBrowserRouter} from "react-router-dom";
import LoginPage from "../pages/LoginPage";
import MenuMagasinAdmins from "./MenuMagasinAdmins";
import AjouterActeur from "../pages/AjouterActeur";


export const MesRoutes = createBrowserRouter([

  {path:"/",
    element:<LoginPage/>
  },

  {
    path:"/authentification",
    element:<MenuMagasinAdmins/>,
    children:[
      {
        path:"login",
        element:<LoginPage/>
      },
      {
        path:"newUser",
        element:<AjouterActeur/>
      }
    ]
  }
]);



