import React, { useEffect, useState } from "react";
import { Grid } from "@mui/material";
import { List } from "antd";
import { Form } from "../../../../uicontrols/commonFormControls/Form";
import { connect } from "react-redux";
import Controls from "../../../../uicontrols/commonFormControls/Controls";
import * as actionControllerAction from "../../../../state/actionCreators/controllerActionAction";
import * as actionCreators from "../../../../state/actionCreators/taskControllerActions";
import { Card } from "antd";
import { CloseCircleOutlined } from "@ant-design/icons";
import Typography from "@material-ui/core/Typography/Typography";
import { CollectionQuery } from "../../../../shared/collection-query/collection.model";


const DetailTaskController = ({ ...props }) => {
  const [selectedTaskController, setselectedTaskController] = useState<any>(
    props.selectedTaskController
  );
  const [isLoading, setIsLoading] = useState(false);
  const [request, setRequest] = useState<CollectionQuery>({
    pageNumber: 1,
    pageSize: 5,
    filters: [],
  });

  const [notify, setNotify] = useState({
    isOpen: false,
    message: "",
    type: "",
  });
  const onFetchAllSuccess = () => {
    setIsLoading(false);
  };

  const onFetchAllError = () => {
    setIsLoading(false);
  };
  const onClose = () => {
    props.fetchAllTaskController(onFetchAllSuccess, onFetchAllError, request);
    props.closeedit();
  };

  useEffect(() => {
    props.fetchAllTaskControlleres(selectedTaskController.id);
  }, []);
  const action = props.controlleractionstate;
  return (
    <div className="insidefrontcontainer">
      <Card
        title="Detail for Controller"
        extra={
          <a onClick={onClose}>
            <CloseCircleOutlined translate={undefined} />
          </a>
        }
      >
        <Grid alignItems="left">
          <Form autoComplete="off" noValidate>
            <Grid container spacing={3}>
              <Grid item xs={6}>
                <Controls.Input
                  disabled
                  variant="outlined"
                  label="Display Controller"
                  value={selectedTaskController.displayController}
                ></Controls.Input>

                <Controls.Input
                  disabled
                  variant="outlined"
                  label="Routing Controller"
                  value={selectedTaskController.routingController}
                ></Controls.Input>

                <Controls.Input
                  disabled
                  multiline
                  variant="outlined"
                  label="Description"
                  value={selectedTaskController.controllerDesciption}
                ></Controls.Input>
              </Grid>

              <Grid item xs={6}>
                <List
                  header={<div>Action in the Controller</div>}
                  bordered
                  dataSource={props.controlleractionstate}
                  renderItem={(item: any) => (
                    <List.Item>
                      <Typography>{item.name}</Typography>
                    </List.Item>
                  )}
                />
              </Grid>
            </Grid>
          </Form>
        </Grid>
      </Card>
    </div>
  );
};

const mapStateToProps = (state: any) => ({
  controlleractionstate: state.CONTROLLERACTION_REDUCER.controlleractionstate,
  taskcontrollerstate: state.TASKCONTROLLER_REDUCER.taskcontrollerstate,
});

const mapActionsToProps = {
  fetchAllTaskControlleres: actionControllerAction.fetchById,
  fetchAllTaskController: actionCreators.fetchAll,
};
export default connect(
  mapStateToProps,
  mapActionsToProps
)(DetailTaskController as any);
