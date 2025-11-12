import React, { useState } from "react";
import { Grid } from "@mui/material";
import { Form } from "../../../uicontrols/commonFormControls/Form";
import { connect } from "react-redux";
import Controls from "../../../uicontrols/commonFormControls/Controls";
import { Card } from "antd";
import { CloseCircleOutlined } from "@ant-design/icons";

const DetailFixedItem = ({ ...props }) => {
    const [selectedFixedItem, setselectedFixedItem] = useState<any>(
        props.selectedFixedItem
    );

    return (
        <div className="insidefrontcontainer">
            <Card
                title="Detail for Fixed Item"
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
                                    label="Fixed Item Description"
                                    value={selectedFixedItem.name}
                                ></Controls.Input>
                                <Controls.Input
                                    disabled
                                    variant="outlined"
                                    label="Fixed Item Description"
                                    value={selectedFixedItem.description}
                                ></Controls.Input>

                                <Controls.Input
                                    disabled
                                    variant="outlined"
                                    label="Unit of Measurement"
                                    value={selectedFixedItem.unitOfMeasurementName}
                                ></Controls.Input>
                            </Grid>
                        </Grid>
                    </Form>
                </Grid>
            </Card>
        </div>
    );
};

export default connect()(DetailFixedItem as any);
