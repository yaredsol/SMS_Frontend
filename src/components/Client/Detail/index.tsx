import React, { useRef, useState } from 'react'
import { Button, Grid } from '@mui/material'
import { Form } from '../../../uicontrols/commonFormControls/Form'
import { connect } from 'react-redux'
import Controls from '../../../uicontrols/commonFormControls/Controls'
import { Card, Col, Row, Table } from 'antd'
import { CloseCircleOutlined } from '@ant-design/icons'
import { appUrl } from '../../../AppURI'

const DetailClient = ({ ...props }) => {
  const [selectedClient, setselectedClient] = useState<any>(
    props.selectedClient
  )

  return (
    <div className="insidefrontcontainer">
      <Card
        title="Detail for Client"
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
                  label="Client Name"
                  value={selectedClient.name}
                ></Controls.Input>
                <Controls.Input
                  disabled
                  variant="outlined"
                  label="Client Address"
                  value={selectedClient.address}
                ></Controls.Input>
                <Controls.Input
                  disabled
                  variant="outlined"
                  label="Client Representative Name"
                  value={selectedClient.clientRepresentative}
                ></Controls.Input>
                <Controls.Input
                  disabled
                  variant="outlined"
                  label="Client Representative Email"
                  value={selectedClient.representativeEmail}
                ></Controls.Input>
                <Controls.Input
                  disabled
                  variant="outlined"
                  label="Client Representative Phone"
                  value={selectedClient.representativePhone}
                ></Controls.Input>
                <Controls.Input
                  disabled
                  variant="outlined"
                  label="Client Website"
                  value={selectedClient.website}
                ></Controls.Input>

                <Card>
                  <Row justify="start">
                    {selectedClient.logo != null &&
                      selectedClient.logo != undefined &&
                      selectedClient.logo.filePath != undefined && (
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
                              `Clients/download-file?filePath=${selectedClient.logo.filePath}`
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

export default connect()(DetailClient as any)
