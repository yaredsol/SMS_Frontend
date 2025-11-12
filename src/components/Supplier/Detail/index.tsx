import React, { useRef, useState } from 'react'
import { Button, Grid } from '@mui/material'
import { Form } from '../../../uicontrols/commonFormControls/Form'
import { connect } from 'react-redux'
import Controls from '../../../uicontrols/commonFormControls/Controls'
import { Card, Col, Row, Table } from 'antd'
import { CloseCircleOutlined } from '@ant-design/icons'
import { appUrl } from '../../../AppURI'

const DetailSupplier = ({ ...props }) => {
  const [selectedSupplier, setselectedSupplier] = useState<any>(
    props.selectedSupplier
  )

  return (
    <div className="insidefrontcontainer">
      <Card
        title="Detail for Supplier"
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
                  label="Supplier Name"
                  value={selectedSupplier.name}
                ></Controls.Input>
                <Controls.Input
                  disabled
                  variant="outlined"
                  label="Supplier Address"
                  value={selectedSupplier.address}
                ></Controls.Input>
                <Controls.Input
                  disabled
                  variant="outlined"
                  label="Supplier Representative Name"
                  value={selectedSupplier.supplierRepresentative}
                ></Controls.Input>
                <Controls.Input
                  disabled
                  variant="outlined"
                  label="Supplier Representative Email"
                  value={selectedSupplier.representativeEmail}
                ></Controls.Input>
                <Controls.Input
                  disabled
                  variant="outlined"
                  label="Supplier Representative Phone"
                  value={selectedSupplier.representativePhone}
                ></Controls.Input>
                <Controls.Input
                  disabled
                  variant="outlined"
                  label="Supplier Website"
                  value={selectedSupplier.website}
                ></Controls.Input>

                <Card>
                  <Row justify="start">
                    {selectedSupplier.logo != null &&
                      selectedSupplier.logo != undefined &&
                      selectedSupplier.logo.filePath != undefined && (
                        <Col xs={8}>
                          <img
                            alt="Logo Image"
                            style={{
                              width: '100%',
                              maxWidth: 150,
                              maxHeight: 50,
                              height: 50,
                            }}
                            src={
                              appUrl +
                              `Suppliers/download-file?filePath=${selectedSupplier.logo.filePath}`
                            }
                          />
                        </Col>
                      )}
                  </Row>
                </Card>
              </Grid>
            </Grid>
          </Form>
        </Grid>
      </Card>
    </div>
  )
}

export default connect()(DetailSupplier as any)
