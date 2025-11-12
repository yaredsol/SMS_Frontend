import React, { useEffect, useState } from 'react'
import { Route, Routes } from 'react-router-dom'
import { userServiceOther } from './_services'
import { Login } from './components/UserManagement/Login/Login'
// import RoleManagement from "./components/UserManagement/RoleManagement/View";
import Employee from './components/Employee/View'
import SystemConfiguration from './components/System Configuration/View'
import NotificationIndex from './notification/NotificationIndex'
import HomeFront from './components/Frontpage/homeFront'
import './styles/main.css'
import './asset/css/styles/style.css'
import './css/watermark.css'
import { PrivateRoute } from './shared/auth/Private-route'
import MainLayout from './shared/MainLayout'
import Home from './home/Index'
import Unauthorized from './components/UserManagement/UnauthorizedPage/UnauthorizedPage'
import UnauthorizedPrivilage from './components/UserManagement/UnauthorizedPrivliage/UnauthorizedPrivilage'
import Frontpage from './components/Frontpage'
import Item from './components/Item/View'
import Unit from './components/Unit/View'
import ApproverLevel from './components/ApproverLevel/View'
import GRN from './components/GRN/View'
import BinCard from './components/StockCard/View'
import ItemType from './components/ItemType/View'
import { ForgotPassword } from './components/UserManagement/ForgotPassword/ForgotPassword'
import { ResetPassword } from './components/UserManagement/ResetPassword/ResetPassword'
import { VerifyEmail } from './components/UserManagement/VerifyEmail/VerifyEmail'
import { ConfirmEmail } from './components/UserManagement/ConfirmEmail/ConfirmEmail'
import { VerifyOtp } from './components/UserManagement/VerifyOtp/VerifyOtp'
import { StatusEmail } from './components/UserManagement/StatusEmail/StatusEmail'
import { ResetConfirmEmail } from './components/UserManagement/ResetConfirmEmail/ResetConfirmEmail'
import Missing from './components/UserManagement/MissingPage/MissingPage'
import Warehouse from './components/Warehouse/View'
import Client from './components/Client/View'
import Consignor from './components/Consignor/View'
import Supplier from './components/Supplier/View'
import Proforma from './components/Proforma/View'
import PurchaseOrder from './components/PurchaseOrder/View'
import WarehouseReq from './components/WarehouseReq/View'
import WarehouseReqProject from './components/WarehouseReqProject/View'
import WarehouseReqCosignor from './components/WarehouseReqConsignor/View'
import WarehouseReqFixedItem from './components/WarehouseReqFixedItem/View'
import SIV from './components/StoreIssueVouchure/View'
import SIVProject from './components/StoreIssueVouchureProject/View'
import SIVFixedItem from './components/StoreIssueVouchureFixedItem/View'
import SIVCosnignor from './components/StoreIssueVouchureConisgnor/View'
import DeliveryOrder from './components/DeliveryOrder/View'
import StoreReturn from './components/StoreReturnVoucher/View'
import Project from './components/Project/View'
import ProjectRequest from './components/ProjectRequest/View'
import FixedItem from './components/FixedItem/View'
import FixedItemRequest from './components/FixedItemtRequest/View'
import ConsignerRequest from './components/ConsignerRequest/View'
import StoreReturnConsignor from './components/StoreReturnVoucherConsignor/View'
import StoreReturnFixedItem from './components/StoreReturnVoucherFixedItem/View'
import StoreReturnProject from './components/StoreReturnVoucherProject/View'
import DeliveryOrderConsignor from './components/DeliveryOrderConsignor/View'
import DeliveryOrderFixedItem from './components/DeliveryOrderFixedItem/View'
import DeliveryOrderProject from './components/DeliveryOrderProject/View'
import PurchaseRequest from './components/PurchaseRequest/View'
import Profile from './components/Profile/Profile'
const AppRoute = () => {
  const [user, setUser] = useState({})
  // useEffect(() => {
  //     const subscription = userServiceOther.user.subscribe((x: any) =>
  //         setUser(x)
  //     );
  //     return subscription.unsubscribe;
  // }, []);

  const [colorTheme, setColorTheme] = useState('theme-green')
  //effect
  useEffect(() => {
    //check for selected theme on local storage
    const currentThemeColor = localStorage.getItem('theme-color')
    //if found set  selected theme  value in state
    if (currentThemeColor) {
      setColorTheme(currentThemeColor)
    }
  }, [])
  //@ts-ignore
  const handlethemeclick = (theme) => {
    setColorTheme(theme)
    localStorage.setItem('theme-color', theme)
  }

  return (
    <>
      <div className={`app ${colorTheme}`}>
        <Routes>
          <Route path="/" element={<Login />} />
          <Route path="/forgotPassword" element={<ForgotPassword />} />
          <Route path="/resetPassword" element={<ResetPassword />} />
          <Route path="/unauthorized" element={<Unauthorized />} />

          <Route
            path="/unauthorizedPrivilege"
            element={<UnauthorizedPrivilage />}
          />
          <Route path="/verifyEmail" element={<VerifyEmail />}></Route>
          <Route path="/confirmEmail" element={<ConfirmEmail />}></Route>
          <Route path="/verifyOtp" element={<VerifyOtp />}></Route>
          <Route path="/statusConfirmEmail" element={<StatusEmail />} />
          <Route path="/resetConfirmEmail" element={<ResetConfirmEmail />} />

          <Route path="/*" element={<Missing />} />

          <Route element={<Frontpage />}>
            <Route path="/unauthorized" element={<Unauthorized />} />
            <Route
              path="/unauthorizedPrivilege"
              element={<UnauthorizedPrivilage />}
            />
          </Route>

          <Route path="" element={<PrivateRoute component={MainLayout} />}>
            <Route path="home" element={<Home />} />

            <Route
              path="viewnotificationIndex"
              element={<NotificationIndex />}
            />
            {/* <Route path="viewUser Role" element={<RoleManagement />} /> */}
            <Route path="viewUsers" element={<Employee />} />
            <Route path="viewItem" element={<Item />} />
            <Route path="viewItemType" element={<ItemType />} />
            <Route path="viewUnitOfMeasurement" element={<Unit />} />
            <Route path="viewApproverLevel" element={<ApproverLevel />} />
            <Route
              path="viewSystemConfiguration"
              element={<SystemConfiguration />}
            />
            <Route path="viewGoodReceiveNote" element={<GRN />} />
            <Route path="viewBinCard" element={<BinCard />} />
            <Route path="viewWarehouse" element={<Warehouse />} />
            <Route path="viewClient" element={<Client />} />
            <Route path="viewConsignor" element={<Consignor />} />
            <Route path="viewSupplier" element={<Supplier />} />
            <Route path="viewProformaInvoice" element={<Proforma />} />
            <Route path="viewPurchaseOrder" element={<PurchaseOrder />} />
            <Route path="viewWarehouseReqForm" element={<WarehouseReq />} />
            <Route path="viewProfile" element={<Profile />} />
            <Route
              path="viewWarehouseReqFormProject"
              element={<WarehouseReqProject />}
            />
            <Route
              path="viewWarehouseReqFormConsignor"
              element={<WarehouseReqCosignor />}
            />
            <Route
              path="viewWarehouseReqFormFixedItem"
              element={<WarehouseReqFixedItem />}
            />
            <Route path="viewStoreIssueVoucher" element={<SIV />} />
            <Route path="viewDeliveryOrder" element={<DeliveryOrder />} />
            <Route path="viewStoreReturnVoucher" element={<StoreReturn />} />
            <Route path="viewProject" element={<Project />} />
            <Route path="viewProjectRequest" element={<ProjectRequest />} />
            <Route path="viewFixedItemRequest" element={<FixedItemRequest />} />
            <Route path="viewFixedItem" element={<FixedItem />} />
            <Route path="viewConsignerRequest" element={<ConsignerRequest />} />
            <Route
              path="viewStoreIssueVoucherProject"
              element={<SIVProject />}
            />
            <Route
              path="viewStoreIssueVoucherFixedItem"
              element={<SIVFixedItem />}
            />
            <Route
              path="viewStoreIssueVoucherConsignor"
              element={<SIVCosnignor />}
            />

            <Route
              path="viewDeliveryOrderConsignor"
              element={<DeliveryOrderConsignor />}
            />
            <Route
              path="viewDeliveryOrderFixedItem"
              element={<DeliveryOrderFixedItem />}
            />
            <Route
              path="viewDeliveryOrderProject"
              element={<DeliveryOrderProject />}
            />

            <Route
              path="viewStoreReturnVoucherConsignor"
              element={<StoreReturnConsignor />}
            />
            <Route
              path="viewStoreReturnVoucherFixedItem"
              element={<StoreReturnFixedItem />}
            />
            <Route
              path="viewStoreReturnVoucherProject"
              element={<StoreReturnProject />}
            />
            <Route path="viewPurchaseRequest" element={<PurchaseRequest />} />
          </Route>
        </Routes>
      </div>
    </>
  )
}

export default AppRoute
