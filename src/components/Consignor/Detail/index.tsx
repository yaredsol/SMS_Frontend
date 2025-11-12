import React, { useRef, useState } from 'react'
import { Button, Grid } from '@mui/material'
import { Form } from '../../../uicontrols/commonFormControls/Form'
import { connect } from 'react-redux'
import Controls from '../../../uicontrols/commonFormControls/Controls'
import { Card, Col, Row, Table } from 'antd'
import { CloseCircleOutlined } from '@ant-design/icons'
import { appUrl } from '../../../AppURI'

const DetailConsignor = ({ ...props }) => {
  const [selectedConsignor, setselectedConsignor] = useState<any>(
    props.selectedConsignor
  )

  return (
    <div className="insidefrontcontainer">
      <Card
        title="Detail for Consignor"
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
                  label="Consignor Name"
                  value={selectedConsignor.name}
                ></Controls.Input>
                <Controls.Input
                  disabled
                  variant="outlined"
                  label="Consignor Address"
                  value={selectedConsignor.address}
                ></Controls.Input>
                <Controls.Input
                  disabled
                  variant="outlined"
                  label="Consignor Representative Name"
                  value={selectedConsignor.consignorRepresentative}
                ></Controls.Input>
                <Controls.Input
                  disabled
                  variant="outlined"
                  label="Consignor Representative Email"
                  value={selectedConsignor.representativeEmail}
                ></Controls.Input>
                <Controls.Input
                  disabled
                  variant="outlined"
                  label="Consignor Representative Phone"
                  value={selectedConsignor.representativePhone}
                ></Controls.Input>
                <Controls.Input
                  disabled
                  variant="outlined"
                  label="Consignor Website"
                  value={selectedConsignor.website}
                ></Controls.Input>

                <Card>
                  <Row justify="start">
                    {selectedConsignor.logo != null &&
                      selectedConsignor.logo != undefined &&
                      selectedConsignor.logo.filePath != undefined && (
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
                              `Consignors/download-file?filePath=${selectedConsignor.logo.filePath}`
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

export default connect()(DetailConsignor as any)
