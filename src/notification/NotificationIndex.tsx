/* eslint-disable */
import React, { useEffect, useState } from "react";
import { Grid } from "@mui/material";
import { Card, List, Skeleton } from "antd";
import NotificationsNoneIcon from "@mui/icons-material/NotificationsNone";
import * as actionNotifcation from "../state/actionCreators/notificationAction";
import { connect } from "react-redux";
import Notification from "../uicontrols/Notification";
import Controls from "../uicontrols/commonFormControls/Controls";

const NotificationIndex = ({ ...props }) => {
  const [notificationObject, setNotificationObject] = React.useState(
    props.notificationObject
  );
  const [isLoading, setIsLoading] = useState(false);

  const onFetchAllSuccess = () => {
    setIsLoading(false);
  };

  const onFetchAllError = () => {
    setIsLoading(false);
  };

  const [notify, setNotify] = useState({
    isOpen: false,
    message: "",
    type: "",
  });
  const [confirmDialog, setConfirmDialog] = useState({
    isOpen: false,
    title: "",
    subTitle: "",
  });
  useEffect(() => {
    props.fetchNotification(onFetchAllSuccess, onFetchAllError);
  }, []);

  const DeleteSuccess = () => {
    setIsLoading(false);
  };
  const DeleteError = () => {
    setIsLoading(false);
  };
  const onDelete = (id: any) => {
      props.deleteNotification(id, DeleteSuccess, DeleteError);
  };

  const [anchorEl, setAnchorEl] = React.useState<null | HTMLElement>(null);
  const open = Boolean(anchorEl);
  const handleClick = (event: React.MouseEvent<HTMLButtonElement>) => {
    setAnchorEl(event.currentTarget);
  };
  const handleClose = () => {
    setAnchorEl(null);
  };

  return (
    <div className="appcontainer">
      <Grid container spacing={3}>
        <Grid item xs={12} sm={12}>
          <Card title="Notification">
            <List
              pagination={{
                //@ts-ignore
                pageNumber: 20,
              }}
              dataSource={props.notificationState}
              renderItem={(item: any) => (
                <List.Item
                  actions={[
                    <a onClick={() => {
                      onDelete(item.id);
                    }}>Mark As Read</a>
                  ]}
                >
                  <Skeleton avatar title={false} loading={item.loading} active>
                    <List.Item.Meta
                      avatar={<NotificationsNoneIcon />}
                      title={<a>{item.notficationDescription}</a>}
                    />
                  </Skeleton>
                </List.Item>
              )}
            />
          </Card>
        </Grid>
        <Notification notify={notify} setNotify={setNotify} />

        <Controls.ConfirmationDialog
          confirmDialog={confirmDialog}
          setConfirmDialog={setConfirmDialog}
        />
      </Grid>
    </div>
  );
};

const mapStateToProps = (state: any) => ({
  notificationState: state.NOTIFICATION_REDUCER.notificationState,
});

const mapActionToProps = {
  fetchNotification: actionNotifcation.fetchAll,
  deleteNotification: actionNotifcation.Delete,
};

export default connect(
  mapStateToProps,
  mapActionToProps
)(NotificationIndex as any);
