import React, { useState, useReducer } from "react";
import { Grid } from "@mui/material";
import { Form } from "../../../../uicontrols/commonFormControls/Form";
import { connect } from "react-redux";
import Controls from "../../../../uicontrols/commonFormControls/Controls";
import { Card } from "antd";
import { CloseCircleOutlined } from "@ant-design/icons";

const DetailPermission = ({ ...props }) => {
  const [selectedPermission, setselectedPermission] = useState<any>(
    props.selectedPermission
  );

  return (
    <div className="insidefrontcontainer">
      <Card
        title="Detail for Permission"
        extra={
          <a onClick={props.closeedit}>
            <CloseCircleOutlined translate={undefined} />
          </a>
        }
      >
        <Grid alignItems="left">
          <Form autoComplete="off" noValidate>
            <Grid container spacing={3}>
              <Grid item xs={12}>
                <Controls.Input
                  disabled
                  variant="outlined"
                  label="Permission"
                  value={selectedPermission.permissionTitle}
                ></Controls.Input>

                <Controls.Input
                  disabled
                  variant="outlined"
                  label="Permission Category"
                  value={selectedPermission.permissionCategoryName}
                ></Controls.Input>
                <Controls.Input
                  disabled
                  variant="outlined"
                  label="Controller"
                  value={selectedPermission.routingController}
                ></Controls.Input>

                <Controls.Input
                  disabled
                  variant="outlined"
                  label="Action"
                  value={selectedPermission.actionName}
                ></Controls.Input>
              </Grid>
            </Grid>
          </Form>
        </Grid>
      </Card>
    </div>
  );
};

export default connect()(DetailPermission as any);
