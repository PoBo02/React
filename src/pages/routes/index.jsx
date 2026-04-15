import AdminTemplate from "../../Templates/AdminTemplate";
import HomeTemplate from "../../Templates/HomeTemplate";
import About from "../About";
import AdminDashBoard from "../AdminPage/AdminDashBoard";
import ProductManagement from "../AdminPage/ProductManagement";
import UserManagement from "../AdminPage/UserManagement";
import GetAllProductPage from "../Api/GetAllProductPage";
import Contact from "../Contact";
import CreateProduct from "../CreateProduct";
import DataBinding from "../DataBinding";
import Detail from "../Detail";
import EditProduct from "../EditProduct";
import ForgotPass from "../ForgotPass";
import HomePage from "../HomePage";
import DemoUserNavigate from "../HookRouting/DemoUserNavigate";
import Hooks from "../Hooks";
import BaiTapGioHang from "../LiftingStateUpDemo/BaiTapGioHang/BaiTapGioHang";
import LiftingStateUpDemo from "../LiftingStateUpDemo/LiftingStateUpDemo";
import Login from "../Login";
import PageNotFound from "../PageNotFound";
import ProductAddNew from "../ProductAddNew";
import Profile from "../Profile";
import BaitapGioHangRedux from "../reduxDemo/BaiTapGioHangRedux/BaitapGioHangRedux";
import BTXemChiTietRedux from "../reduxDemo/BTXemChiTietRedux/BTXemChiTietRedux";
import DemoChangeCarRedux from "../reduxDemo/DemoChangeCarRedux";
import DemoChangeNumber from "../reduxDemo/DemoChangeNumber";
import TinderCloneRedux from "../reduxDemo/TinderCloneRedux";
import Register from "../Register";
import Search from "../Search";
import CarDemo from "../StateDemo/CarDemo";
import Route from 'react-router-dom'
import {lazy} from 'react-router-dom'



const routes = [
    {
        path: "", element: HomeTemplate,
        nested: [
            { index: true, element: GetAllProductPage },
            { path: "index", element: HomePage },
            { path: "data-binding", element: DataBinding },
            { path: "change-carcolor", element: CarDemo },
            { path: "register", element: Register },
            { path: "about", element: About },
            { path: "contact", element: Contact },
            { path: "login", element: Login },
            { path: "cart", element: BaiTapGioHang },
            { path: "demo-useNavigate", element: DemoUserNavigate },
            { path: "profile", element: Profile },
            { path: "forgot-pass", element: ForgotPass },
            { path: "detail/:id", element: Detail },
            { path: "search", element: Search },
            { path: "redux-changenumber", element: DemoChangeNumber },
            { path: "redux-changeCar", element: DemoChangeCarRedux },
            { path: "redux-tinderClone", element: TinderCloneRedux },
            { path: "lifting-stateup", element: LiftingStateUpDemo },
            { path: "bt-xem-chi-tiet-redux", element: BTXemChiTietRedux },
            { path: "bt-gio-hang-redux", element: BaitapGioHangRedux },
            {path : 'hooks', element: Hooks}
        ]
    },
    {
        path: "admin", element: AdminTemplate,
        nested: [
            { index: true, element: AdminDashBoard },
            { path: "users", element: UserManagement },
            { path: "products", element: ProductManagement },
            { path: "products/addNew", element: CreateProduct },
            { path: "products/edit/:id", element: EditProduct },
            { path: "product/:id?", element: ProductAddNew },

        ]

    },
    {
        path: "*", element: PageNotFound
    }
]


/*
Duyệt routes : map() 
1.1 route: từng cái object bên trong mảng routes
1.2 nếu route có nested = > loop tiếp nested 
----------------------- 1.2.2 Lấy ra element của route => gán vào thẻ <Route></Route>
-----------------------1.2.3 Duyệt nested => Lấy ra element nested 
1.3 Nếu không có nested => retun thẻ <Route> 
</Route>
2. Trả về mảng các thẻ <Route>
</Route>
outpout: mảng các thẻ Route 
*/



export const RenderRoutes = () => {
   const newRoutes =  routes.map((routes) => {
        if(routes.nested) {
            return <Route
            key={routes.path}
            path={routes.path}
            element={routes.element}
            >
                {route.nested.map((item)=> (
                    <Route key={item.path} path={item.path} elemen={item.element}></Route>))}
          
            </Route>
            //{route.nested.map((item)=> (<Route  ></Route>))}
            //route co nessted : Hometemplate AdminTempLate
            

        } else 
        
            {
                // rout khong co nested : PageNotPound
           return     <Route key={routes.path} path={routes.path} element ={<routes.element/>}></Route>
        

        }
  

      

    });


};