import React, { useRef, useState } from "react";
import { Button, Grid } from "@mui/material";
import { Form } from "../../../uicontrols/commonFormControls/Form";
import { connect } from "react-redux";
import Controls from "../../../uicontrols/commonFormControls/Controls";
import { Card, Table } from "antd";
import { CloseCircleOutlined } from "@ant-design/icons";

const DetailUnit = ({ ...props }) => {
    const [selectedUnit, setselectedUnit] = useState<any>(
        props.selectedUnit
    );

    return (
        <div className="insidefrontcontainer">
            <Card
                title="Detail for Unit of Measurement"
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
                                    label="Unit of Measurement Name"
                                    value={selectedUnit.name}
                                ></Controls.Input>
                                <Controls.Input
                                    disabled
                                    variant="outlined"
                                    label="Unit of Measurement Description"
                                    value={selectedUnit.description}
                                ></Controls.Input>
                            </Grid>
                        </Grid>
                    </Form>
                </Grid>

            </Card>

        </div>
    );
};

export default connect()(DetailUnit as any);
