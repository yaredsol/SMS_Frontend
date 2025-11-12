import * as React from "react";
import Typography from "@mui/material/Typography";
import Breadcrumbs from "@mui/material/Breadcrumbs";
import Link from "@mui/material/Link";

interface BreadcrumbProps {
  data: { key?: any; urllink?: string; icon: React.ReactNode; label: string }[];
}
export const BreadCrumb: React.FC<BreadcrumbProps> = ({ data }) => {
  return (
    <div className="breadcrump">
      <Breadcrumbs aria-label="breadcrumb">
        {data.map((bred) => (
          <Link
            underline="hover"
            sx={{ display: "flex", alignItems: "center" }}
            color="inherit"
            href={bred.urllink}
          >
            {bred.key}
            {bred.icon}
            {bred.label}
          </Link>
        ))}
      </Breadcrumbs>
    </div>
  );
};
