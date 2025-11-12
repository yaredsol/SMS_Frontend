import React, { useRef, useState } from "react";
import { Button, Grid } from "@mui/material";
import { Form } from "../../../uicontrols/commonFormControls/Form";
import { connect } from "react-redux";
import Controls from "../../../uicontrols/commonFormControls/Controls";
import { Card, Table } from "antd";
import { CloseCircleOutlined } from "@ant-design/icons";

const DetailWarehouse = ({ ...props }) => {
    const [selectedWarehouse, setselectedWarehouse] = useState<any>(
        props.selectedWarehouse
    );

    return (
        <div className="insidefrontcontainer">
            <Card
                title="Detail for Warehouse"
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
                                    label="Warehouse Name"
                                    value={selectedWarehouse.name}
                                ></Controls.Input>
                                <Controls.Input
                                    disabled
                                    variant="outlined"
                                    label="Warehouse Address"
                                    value={selectedWarehouse.address}
                                ></Controls.Input>
                                <Controls.Input
                                    disabled
                                    variant="outlined"
                                    label="Warehouse Store Keeper"
                                    value={selectedWarehouse.storekeeper}
                                ></Controls.Input>
                                <Controls.Input
                                    disabled
                                    variant="outlined"
                                    label="Warehouse Item Capacity"
                                    value={selectedWarehouse.itemCapacity}
                                ></Controls.Input>
                                <Controls.Input
                                    disabled
                                    variant="outlined"
                                    label="Warehouse Items Amount"
                                    value={selectedWarehouse.warehouseItemsAmount}
                                ></Controls.Input>
                            </Grid>
                        </Grid>
                    </Form>
                </Grid>

            </Card>

        </div>
    );
};

export default connect()(DetailWarehouse as any);
