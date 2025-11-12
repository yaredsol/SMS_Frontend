import React, { useState } from "react";
import { Grid } from "@mui/material";
import { Form } from "../../../uicontrols/commonFormControls/Form";
import { connect } from "react-redux";
import Controls from "../../../uicontrols/commonFormControls/Controls";
import { Card } from "antd";
import { CloseCircleOutlined } from "@ant-design/icons";

const DetailApproverLevel = ({ ...props }) => {
    const [selectedApproverLevel, setselectedApproverLevel] = useState<any>(
        props.selectedApproverLevel
    );

    return (
        <div className="insidefrontcontainer">
            <Card
                title="Detail for Approver Level"
                extra={
                    <a onClick={props.closeedit}>
                        <CloseCircleOutlined translate={undefined} />
                    </a>
                }
            >
                <Grid alignItems="left">
                    <Form autoComplete="off" noValidate>
                        <Grid container>
                            <Grid item xs={12}>
                                <Controls.Input
                                    disabled
                                    variant="outlined"
                                    label="Approver Name"
                                    value={selectedApproverLevel.approverName}
                                ></Controls.Input>
                                <Controls.Input
                                    disabled
                                    variant="outlined"
                                    label="Good Receive Note"
                                    value={selectedApproverLevel.isApproverForGRN}
                                ></Controls.Input>
                                <Controls.Input
                                    disabled
                                    variant="outlined"
                                    label="Store Issue Voucher"
                                    value={selectedApproverLevel.isApproverForSIV}
                                ></Controls.Input>
                                <Controls.Input
                                    disabled
                                    variant="outlined"
                                    label="Delivery Order"
                                    value={selectedApproverLevel.isApproverForDelivaryOrder}
                                ></Controls.Input>
                                  <Controls.Input
                                    disabled
                                    variant="outlined"
                                    label="Delivery Order"
                                    value={selectedApproverLevel.isPurchaseRequisition}
                                ></Controls.Input>
                            </Grid>
                        </Grid>
                    </Form>
                </Grid>
            </Card>
        </div>
    );
};

export default connect()(DetailApproverLevel as any);
