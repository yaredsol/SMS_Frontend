import React from "react";
import { Paper, Card, Typography, Button } from "@mui/material";
import { makeStyles } from "tss-react/mui";
import { Square } from "@mui/icons-material";
import { Typographyh6, Typographysubetitle2 } from "./Typography";

const useStyles = makeStyles()((theme) => ({
  root: {
    backgroundColor: "#inherit",
    // backgroundColor: "#fdfdff",
    marginBottom: theme.spacing(0),
    padding: theme.spacing(0),
  },
  pageHeader: {
    padding: theme.spacing(4),
    display: "flex",
    marginBottom: theme.spacing(2),
    height: "inherit",
  },
  pageIcon: {
    display: "inline-block",
    padding: theme.spacing(2),
    color: "#3c44b1",
    fontSize: "small",
  },
  pageTitle: {
    paddingLeft: theme.spacing(4),
    "& .MuiTypography-subtitle2": {
      opacity: "0.6",
    },
  },
}));

interface PageHeaderProps {
  title: string;
  subTitle: string;
  icon?: React.ReactNode;
}

export const PageHeader: React.FC<PageHeaderProps> = ({
  title,
  subTitle,
  icon,
}) => {
  const { classes, cx } = useStyles();

  return (
    <>
      <Paper elevation={0} className={classes.root}>
        <div className={classes.pageHeader}>
          <Card
            className={classes.pageIcon}
            style={{ color: "#b01a2b", borderRadius: "12px" }}
          >
            {icon}
          </Card>
          <div className={classes.pageTitle}>
            <Typographyh6 data={title}></Typographyh6>
            <Typographysubetitle2 data={subTitle}></Typographysubetitle2>
          </div>
        </div>
      </Paper>
    </>
  );
};

export default PageHeader;
