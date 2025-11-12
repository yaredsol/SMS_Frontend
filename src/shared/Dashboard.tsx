import React, { useRef } from "react";
import { userService } from "./auth/user-services";
import Loading from "./Loading";
import AllDashboard from "./Dashboard/AllDashboard";

const Dashboard = ({ ...props }) => {
  const user = userService.currentUser;
  let passedUser = undefined;
  if (user)
    passedUser =
      user.userPermissions[0].userPermissionCategoryLists[0].permission;
  const [open, setOpen] = React.useState(true);

  return (
    <div className="appcontainer">
      <Loading />
      <AllDashboard />

    </div>
  );
};
export default Dashboard as any;
