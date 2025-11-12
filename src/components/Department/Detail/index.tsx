import React, { useState } from "react";
import { Grid } from "@mui/material";
import { Form } from "../../../uicontrols/commonFormControls/Form";
import { connect } from "react-redux";
import Controls from "../../../uicontrols/commonFormControls/Controls";
import { Card } from "antd";
import { CloseCircleOutlined } from "@ant-design/icons";

const DetailDepartment = ({ ...props }) => {
    const [selectedDepartment, setselectedDepartment] = useState<any>(
        props.selectedDepartment
    );

    return (
        <div className="insidefrontcontainer">
            <Card
                title="Detail for Department"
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
                                    label="Department Name"
                                    value={selectedDepartment.name}
                                ></Controls.Input>
                                <Controls.Input
                                    disabled
                                    variant="outlined"
                                    label="Department Description"
                                    value={selectedDepartment.description}
                                ></Controls.Input>

                                <Controls.Input
                                    disabled
                                    variant="outlined"
                                    label="Manager"
                                    value={selectedDepartment.headName}
                                ></Controls.Input>

                            </Grid>
                        </Grid>
                    </Form>
                </Grid>
            </Card>
        </div>
    );
};

export default connect()(DetailDepartment as any);
