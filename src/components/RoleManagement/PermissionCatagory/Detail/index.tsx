import React, { useState } from "react";
import { Grid } from "@mui/material";
import { Form } from "../../../../uicontrols/commonFormControls/Form";
import { connect } from "react-redux";
import Controls from "../../../../uicontrols/commonFormControls/Controls";
import { Card } from "antd";
import { CloseCircleOutlined } from "@ant-design/icons";

const DetailPermissionCategory = ({ ...props }) => {
  const [selectedPermissionCatagory, setselectedPermissionCategory] =
    useState<any>(props.selectedPermissionCatagory);

  return (
    <div className="insidefrontcontainer">
      <Card
        title="Detail for Permission Category"
        extra={
          <a onClick={props.closeedit}>
            <CloseCircleOutlined translate={undefined} />
          </a>
        }
      >
        <Grid alignItems="left">
          <Form autoComplete="off" noValidate>
            <Grid container>
              <Grid item xs={6}>
                <Controls.Input
                  disabled
                  variant="outlined"
                  label="Permission Category"
                  value={selectedPermissionCatagory.categoryTitle}
                ></Controls.Input>
              </Grid>

              <Grid item xs={6}>
                <Controls.Input
                  disabled
                  variant="outlined"
                  label="Description"
                  multiline
                  value={selectedPermissionCatagory.categoryDescriprion}
                ></Controls.Input>
              </Grid>
            </Grid>
          </Form>
        </Grid>
      </Card>
    </div>
  );
};

export default connect()(DetailPermissionCategory as any);
