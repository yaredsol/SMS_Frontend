import React from "react";
import Dashboard from "../shared/Dashboard";
import { userServiceOther } from "../_services/userService";

const Home = () => {
  const user = userServiceOther.userValue;

  return (
    <>
      <Dashboard />
    </>
  );
};

export default Home;
