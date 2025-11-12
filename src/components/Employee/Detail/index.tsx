import React, { useState } from 'react'
import { connect } from 'react-redux'
import { Avatar, Grid } from '@mui/material'
import * as actionCreator from '../../../state/actionCreators/employeeAction'
import { Form } from '../../../uicontrols/commonFormControls/Form'
import { Card, Col } from 'antd'
import { CloseCircleOutlined } from '@ant-design/icons'
import Controls from '../../../uicontrols/commonFormControls/Controls'
import { CollectionQuery } from '../../../shared/collection-query/collection.model'
import { appUrl } from '../../../AppURI'
const DetailEmployee = ({ ...props }) => {
  const [viewMode, setViewMode] = useState('detail')
  const [selectedEmployee, setselectedEmployee] = useState<any>(
    props.selectedEmployee
  )
  const [request, setRequest] = useState<CollectionQuery>({
    pageNumber: 1,
    pageSize: 5,
    filters: [],
  })

  const onFetchAllSuccess = () => {
    // setIsLoading(false);
  }

  const onFetchAllError = () => {
    // setIsLoading(false);
  }
  const onCancle = () => {
    props.fetchAllEmployeees(onFetchAllSuccess, onFetchAllError, request)
    props.closeedit()
  }

  return (
    <div className="container">
      {viewMode == 'detail' && (
        <Card
          className="w-full"
          title="Employee Detail Information"
          extra={
            <a onClick={onCancle}>
              <CloseCircleOutlined translate={undefined} />
            </a>
          }
        >
          <Grid alignItems="left">
            <Form autoComplete="off" noValidate>
              <Grid container spacing={3}>
                <Grid item xs={12}>
                  <Controls.Input
                    disabled
                    variant="outlined"
                    label="Employee"
                    value={selectedEmployee.fullName}
                  ></Controls.Input>

                  <Controls.Input
                    disabled
                    variant="outlined"
                    label="Department"
                    value={selectedEmployee.departmentName}
                  ></Controls.Input>

                  <Controls.Input
                    disabled
                    variant="outlined"
                    label="Employee Email"
                    value={selectedEmployee.email}
                  ></Controls.Input>

                  <Controls.Input
                    disabled
                    variant="outlined"
                    label="Employee Nationality"
                    value={selectedEmployee.nationality}
                  ></Controls.Input>

                  <Controls.Input
                    disabled
                    variant="outlined"
                    label="Employee Phone Number"
                    value={selectedEmployee.mobilePhone}
                  ></Controls.Input>

                  <Controls.Input
                    disabled
                    variant="outlined"
                    label="Employee Address"
                    value={selectedEmployee.address}
                  ></Controls.Input>
                  <Controls.Input
                    disabled
                    variant="outlined"
                    label="Sex"
                    value={selectedEmployee.sex}
                  ></Controls.Input>

                  <Controls.Input
                    disabled
                    variant="outlined"
                    label="Birth Date"
                    value={selectedEmployee.dateOfBirth}
                  ></Controls.Input>

                  <Controls.Input
                    disabled
                    variant="outlined"
                    label="Martial Status"
                    value={selectedEmployee.maritalStatus}
                  ></Controls.Input>

                  <Controls.Input
                    disabled
                    variant="outlined"
                    label="Employee Join Date"
                    value={selectedEmployee.employeeJoinDate}
                  ></Controls.Input>
                  <Card>
                    {selectedEmployee.employeeNationalIdentification != null &&
                      selectedEmployee.employeeNationalIdentification !=
                        undefined &&
                      selectedEmployee.employeeNationalIdentification
                        .filePath != undefined && (
                        <Col xs={8}>
                          <img
                            alt="Identification Image"
                            style={{ width: 250, height: 250 }}
                            src={
                              appUrl +
                              `Clients/download-file?filePath=${selectedEmployee.employeeNationalIdentification.filePath}`
                            }
                          />
                        </Col>
                      )}
                  </Card>
                </Grid>
              </Grid>
            </Form>
          </Grid>
        </Card>
      )}
    </div>
  )
}
const mapStateToProps = (state: any) => ({})
const mapActionsToProps = {
  fetchAllEmployeees: actionCreator.fetchAll,
}
export default connect(
  mapStateToProps,
  mapActionsToProps
)(DetailEmployee as any)
