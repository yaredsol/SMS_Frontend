import React, { useEffect } from "react";
import { Route, useParams, useLocation, useNavigate } from "react-router-dom";

import { userServiceOther } from "../../_services/userService";

import { Login } from "./Login/Login";
import { Register } from "./Register/Register";
import { VerifyEmail } from "./VerifyEmail/VerifyEmail";
// import { ForgotPassword } from "./ForgotPassword/ForgotPassword";
import { ResetPassword } from "./ResetPassword/ResetPassword";

function Account({}) {
  const params = useParams();
  const { pathname, state } = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    // redirect to home if already logged in
    if (userServiceOther.userValue) {
      navigate("/");
    }
  }, []);

  return (
    <div className="container">
      <div className="row">
        <div className="col-sm-8 offset-sm-2 mt-5">
          <div className="card m-3">
            <Route path={`${params}/login`} element={<Login />} />
            <Route path={`${params}/register`} element={<Register />} />
            <Route path={`${params}/verify-email`} element={<VerifyEmail />} />
            {/* <Route
              path={`${params}/forgot-password`}
              element={ForgotPassword}
            /> */}
            <Route path={`${params}/reset-password`} element={<ResetPassword />} />
          </div>
        </div>
      </div>
    </div>
  );
}

export { Account };
