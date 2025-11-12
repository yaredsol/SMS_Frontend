import React, { useState } from "react";
import { Grid } from "@mui/material";
import { Form } from "../../../../uicontrols/commonFormControls/Form";
import { connect } from "react-redux";
import Controls from "../../../../uicontrols/commonFormControls/Controls";
import { Card } from "antd";
import { CloseCircleOutlined } from "@ant-design/icons";

const DetailTaskAction = ({ ...props }) => {
  const [selectedTaskAction, setselectedTaskAction] = useState<any>(
    props.selectedTaskAction
  );

  return (
    <div className="insidefrontcontainer">
      <Card
        title="Detail for Action"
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
                  label="Action"
                  value={selectedTaskAction.actionName}
                ></Controls.Input>
              </Grid>

              <Grid item xs={6}>
                <Controls.Input
                  disabled
                  variant="outlined"
                  label="Description"
                  multiline
                  value={selectedTaskAction.actionDesciption}
                ></Controls.Input>
              </Grid>
            </Grid>
          </Form>
        </Grid>
      </Card>
    </div>
  );
};

export default connect()(DetailTaskAction as any);
