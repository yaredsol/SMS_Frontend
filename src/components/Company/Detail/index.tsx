import React, { useState } from 'react'
import { Grid } from '@mui/material'
import { Form } from '../../../uicontrols/commonFormControls/Form'
import { connect } from 'react-redux'
import Controls from '../../../uicontrols/commonFormControls/Controls'
import { Card, Col } from 'antd'
import { CloseCircleOutlined } from '@ant-design/icons'
import { appUrl } from '../../../AppURI'

const DetailCompany = ({ ...props }) => {
  const [selectedCompany, setselectedCompany] = useState<any>(
    props.selectedCompany
  )

  return (
    <div className="insidefrontcontainer">
      <Card
        title="Detail for Company"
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
                  label="Company Name"
                  value={selectedCompany.name}
                ></Controls.Input>
                <Controls.Input
                  disabled
                  variant="outlined"
                  label="Company Description"
                  value={selectedCompany.description}
                ></Controls.Input>
                <Controls.Input
                  disabled
                  variant="outlined"
                  label="Manager"
                  value={selectedCompany.managerName}
                ></Controls.Input>
                <Controls.Input
                  disabled
                  variant="outlined"
                  label="Company Address"
                  value={selectedCompany.address}
                ></Controls.Input>
                <Controls.Input
                  disabled
                  variant="outlined"
                  label="Email"
                  multiline
                  value={selectedCompany.email}
                ></Controls.Input>{' '}
                <Controls.Input
                  disabled
                  variant="outlined"
                  label="Phone Number"
                  multiline
                  value={selectedCompany.phone}
                ></Controls.Input>
                {selectedCompany.logo != null &&
                  selectedCompany.logo != undefined &&
                  selectedCompany.logo.filePath != undefined && (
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
                          `Companies/download-file?filePath=${selectedCompany.logo.filePath}`
                        }
                      />
                    </Col>
                  )}
              </Grid>
            </Grid>
          </Form>
        </Grid>
      </Card>
    </div>
  )
}

export default connect()(DetailCompany as any)
