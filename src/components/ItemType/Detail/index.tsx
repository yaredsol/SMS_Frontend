import React, { useState } from "react";
import { Grid } from "@mui/material";
import { Form } from "../../../uicontrols/commonFormControls/Form";
import { connect } from "react-redux";
import Controls from "../../../uicontrols/commonFormControls/Controls";
import { Card } from "antd";
import { CloseCircleOutlined } from "@ant-design/icons";

const DetailItemType = ({ ...props }) => {
    const [selectedItemType, setselectedItemType] = useState<any>(
        props.selectedItemType
    );

    return (
        <div className="insidefrontcontainer">
            <Card
                title="Detail for Item Type"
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
                                    label="Item Description"
                                    value={selectedItemType.name}
                                ></Controls.Input>
                                <Controls.Input
                                    disabled
                                    variant="outlined"
                                    label="Item Description"
                                    value={selectedItemType.description}
                                ></Controls.Input>
                            </Grid>
                        </Grid>
                    </Form>
                </Grid>
            </Card>
        </div>
    );
};

export default connect()(DetailItemType as any);
