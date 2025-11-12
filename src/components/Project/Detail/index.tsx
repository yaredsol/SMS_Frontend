import React, { useEffect, useRef, useState } from 'react'
import { Button, FormControl, Grid, MenuItem } from '@mui/material'
import { connect } from 'react-redux'
import Controls from '../../../uicontrols/commonFormControls/Controls'
import { Card, Col, Row, Table } from 'antd'
import { CloseCircleOutlined } from '@ant-design/icons'
import { useReactToPrint } from 'react-to-print'
import * as actionCreatorsProject from '../../../state/actionCreators/projectAction'
import * as actionCreators from '../../../state/actionCreators/projectItemAction'
import * as actionAccessory from '../../../state/actionCreators/performaAction'
import * as actionUser from '../../../state/actionCreators/roleManagementActions'
import * as actionCompany from '../../../state/actionCreators/companyAction'
import { appUrl } from '../../../AppURI'
import { useFormik } from 'formik'
import { Form } from '../../../uicontrols/commonFormControls/Form'
import { makeStyles } from 'tss-react/mui'
import Notification from '../../../uicontrols/Notification'
import { userStorageService } from '../../../shared/service/user-storage-services'

interface CONTROL_STATE {
  status: any
  checkedById: any
  checked: any
}
const initialFieldValues: CONTROL_STATE = {
  status: '',
  checkedById: '',
  checked: false,
}
interface RowProps {
  children: React.ReactNode // Explicitly type children
  [key: string]: any // Allow other props (like rest props)
}

// *********** Code For:- The CSS code using useStyle***********
const useStyles = makeStyles<any>()((theme) => ({
  root: {
    '& .MuiTextField-root ': {
      margin: theme.spacing(1),
      Width: '40%',
    },
  },
  smMargin: {
    margin: theme.spacing(1),
  },
  divcontiner: {},
}))
const DetailProject = ({ ...props }) => {
  const [selectedProject, setselectedProject] = useState<any>(
    props.selectedProject
  )
  const [isLoading, setIsLoading] = useState(false)
  const [isUpdating, setIsUpdating] = useState(false)
  const { classes, cx } = useStyles({})
  const { className } = props
  const onFetchAllSuccess = () => {
    setIsLoading(false)
  }

  const onFetchAllError = () => {
    setIsLoading(false)
  }

  useEffect(() => {
    setIsLoading(true)
    props.fetchProjectItem(
      onFetchAllSuccess,
      onFetchAllError,
      selectedProject.id
    )
  }, [])

  useEffect(() => {
    props.fetchAllUser()
  }, [])

  useEffect(() => {
    props.fetchCompany()
  }, [])

  const userOptions = Array.isArray(props.userState)
    ? props.userState.map((item: any) => ({
        id: item.id,
        name: item.fullName,
      }))
    : [] // Empty array in case userState is not an array

  const getSelectedUser = (value: string) =>
    userOptions.find((option: { name: string }) => option.name === value)

  const ProjectPrintAction = () => {
    ProjectPrint()
  }

  const [notify, setNotify] = useState({
    isOpen: false,
    message: '',
    type: '',
  })
  const statusError = () => {
    setNotify({
      isOpen: true,
      message: 'Failure Alert:- Status is required!',
      type: 'error',
    })
    setTimeout(() => {}, 2000)
    setIsUpdating(false)
  }

  const onUpdateSuccess = () => {
    setNotify({
      isOpen: true,
      message: 'Success Alert:- Project Request is Updated successfully !',
      type: 'primary',
    })
    setTimeout(() => {
      props.closeedit()
    }, 2000)
    setIsUpdating(false)
  }

  const onUpdateError = (action: any) => {
    setNotify({
      isOpen: true,
      message: action,
      type: 'error',
    })
    setTimeout(() => {}, 2000)
    setIsUpdating(false)
  }
  // Error callback for missing status field
  const chekedStatusError = () => {
    // Show error notification if status is not provided
    setNotify({
      isOpen: true,
      message:
        'Failure Alert:-Please Check the box if you have approved the request or give a comment!',
      type: 'error',
    })

    // Reset updating state
    setIsUpdating(false)
  }
  const checkedByError = () => {
    setNotify({
      isOpen: true,
      message: 'Failure Alert:- Please assign a checker!',
      type: 'error',
    })
    setTimeout(() => {}, 2000)
    setIsUpdating(false)
  }
  const companyOptions = props.companynamestate.map((item: any) => ({
    id: item.id,
    name: item.name,
    logo: item.logo,
    tinNumber: item.tinNumber,
  }))

  const componentRef = useRef<HTMLTableElement | null>(null)
  const ProjectPrint = useReactToPrint({
    content: () => componentRef.current,
    documentTitle: 'Project of KDH Engineering PLC',
  })

  const dataSource: any[] = props.projectitemstate

  useEffect(() => {
    props.fetchAllPerformaAccessory(onFetchAllSuccess, onFetchAllError)
  }, [])
  const dataSource2: any[] = props.performaaccessorystate
  // Merge accessory items into performa items
  const mergedDataSource = dataSource.map((item) => {
    const accessories = dataSource2.filter(
      (accessory) => accessory.projectItemsId === item.id
    )
    return { ...item, accessories }
  })

  const columnsList: any = [
    {
      title: 'No.',
      dataIndex: 'number',
      render: (_: any, __: any, index: number) => (
        <>
          <div>{index + 1}</div>
          {mergedDataSource[index].accessories.map(
            (_: any, accIndex: number) => (
              <div key={accIndex} style={{ paddingLeft: '20px' }}>
                {`${index + 1}.${accIndex + 1}`}
              </div>
            )
          )}
        </>
      ), // Generates sequential numbers starting from 1
    },
    {
      title: 'Item and Accessory Description',
      key: 'itemAndAccessory',
      render: (text: any, record: any, index: number) => (
        <>
          <div>{record.itemName}</div>
          {record.accessories.map((accessory: any, accIndex: number) => (
            <div key={accIndex} style={{ paddingLeft: '20px' }}>
              {accessory.accessoryName}
            </div>
          ))}
        </>
      ),
    },
    {
      title: 'Unit',
      dataIndex: 'unitName',
      key: 'unitName',
    },
    {
      title: 'Quantity',
      dataIndex: 'itemQuantity',
      key: 'itemQuantity',
    },
    {
      title: 'Unit Price',
      dataIndex: 'price',
      key: 'price',
    },
    {
      title: 'Status',
      dataIndex: 'projectStatus',
      key: 'projectStatus',
    },
  ]
  const formik = useFormik({
    initialValues: selectedProject,
    onSubmit: (values) => {
      setIsUpdating(true)
      if (
        values.status == 'Pending' &&
        selectedProject.isApprover == true &&
        selectedProject.checked != null
      ) {
        statusError()
      } else {
        if (
          values.status == 'Pending' &&
          (values.checkedById == null || values.checkedById == '') &&
          selectedProject.isAuthorizer == true
        ) {
          checkedByError()
        } else {
          if (
            values.checked == null &&
            selectedProject.isChecker == true &&
            values.comment == null
          ) {
            chekedStatusError()
          } else {
            const formData = new FormData()
            formData.append('clientId', values.clientId)
            formData.append('name', values.name)
            formData.append('description', values.description)
            formData.append('amount', values.amount)
            formData.append('startDate', values.startDate)
            formData.append('endDate', values.endDate)
            formData.append('status', values.status)
            if (values.checkedById != null) {
              formData.append('checkedById', values.checkedById)
            }
            if (selectedProject.isChecker == true) {
              formData.append('comment', values.comment)
            }
            if (values.checked != null) {
              formData.append('checked', values.checked)
            }
            props.updateProject(
              selectedProject.id,
              formData,
              onUpdateSuccess,
              onUpdateError
            )
          }
        }
      }
    },
  })
  return (
    <div className="insidefrontcontainer">
      <Card
        extra={
          <a onClick={props.closeedit}>
            <CloseCircleOutlined translate={undefined} />
          </a>
        }
      >
        {selectedProject.status == 'Accepted' && (
          <Grid container justifyContent="flex-end">
            <Button
              size="small"
              variant="contained"
              onClick={ProjectPrintAction}
            >
              Print
            </Button>
          </Grid>
        )}
        <Form
          autoComplete="off"
          noValidate
          className={cx(classes.root, className)}
          onSubmit={formik.handleSubmit}
        >
          <Grid container>
            <Grid item xs={12}>
              <Row gutter={[16, 16]}>
                <Controls.Input
                  disabled
                  variant="outlined"
                  label="Project Name"
                  value={selectedProject.name}
                ></Controls.Input>
                <Controls.Input
                  disabled
                  variant="outlined"
                  label="Client Name"
                  value={selectedProject.clientName}
                ></Controls.Input>
                <Controls.Input
                  disabled
                  variant="outlined"
                  label="Amount "
                  value={selectedProject.amount}
                ></Controls.Input>
                <Controls.Input
                  disabled
                  variant="outlined"
                  label="Start Date"
                  value={selectedProject.startDate}
                ></Controls.Input>
                <Controls.Input
                  disabled
                  variant="outlined"
                  label="End Date"
                  value={selectedProject.endDate}
                ></Controls.Input>
                {selectedProject.authorizedByName != null &&
                  selectedProject.checkedByName != null && (
                    <Controls.Input
                      disabled
                      variant="outlined"
                      label="Authorized By"
                      value={selectedProject.authorizedByName}
                    ></Controls.Input>
                  )}
                {selectedProject.checkedByName != null &&
                  selectedProject.checked != null && (
                    <Controls.Input
                      disabled
                      variant="outlined"
                      label="Checked By"
                      value={selectedProject.checkedByName}
                    ></Controls.Input>
                  )}
                {selectedProject.approvedByName != null && (
                  <Controls.Input
                    disabled
                    variant="outlined"
                    label="Approved By"
                    value={selectedProject.approvedByName}
                  ></Controls.Input>
                )}

                {selectedProject.status != 'Pending' && (
                  <Controls.Input
                    disabled
                    variant="outlined"
                    label="Status"
                    value={selectedProject.status}
                  ></Controls.Input>
                )}

                {selectedProject.status == 'Pending' &&
                  selectedProject.isAuthorizer == true &&
                  selectedProject.checked == null && (
                    <Col xs={24} sm={12} md={12} lg={8}>
                      <Controls.AutocompleteComponent
                        name="checkedById"
                        label="Checked By"
                        value={formik.values.checkedByName || ''}
                        onChange={(value: string) => {
                          // Handle selection change by updating Formik's field value
                          const selectedOption = getSelectedUser(value)
                          formik.setFieldValue(
                            'checkedById',
                            selectedOption?.id || ''
                          )
                        }}
                        error={
                          formik.touched.checkedById &&
                          formik.errors.checkedById
                            ? formik.errors.checkedById
                            : null
                        }
                        options={userOptions} // List of users for the autocomplete
                        required // Mark the field as required
                      />
                    </Col>
                  )}
                {/* Render status dropdown if the user is an Approver and the status is 'Pending' */}
                {selectedProject.status == 'Pending' &&
                  (selectedProject.checked == null ||
                    selectedProject.checked == false) &&
                  selectedProject.checkedById ==
                    userStorageService.getCurrentUser().id && (
                    <>
                      <Controls.Input
                        variant="outlined"
                        label="Comment"
                        multiline
                        {...formik.getFieldProps('comment')}
                        error={
                          formik.touched.comment && formik.errors.comment
                            ? formik.errors.comment
                            : ''
                        }
                      />
                      <Controls.Checkbox
                        variant="outlined"
                        label="Checked"
                        checked={formik.values.checked === true} // Ensure it defaults to false if not selected
                        {...formik.getFieldProps('checked')}
                        error={
                          formik.touched.checked && formik.errors.checked
                            ? formik.errors.checked
                            : null
                        } // Display error if exists
                      />
                    </>
                  )}
                {(selectedProject.checked != null ||
                  formik.values.checked == true ||
                  selectedProject.isApprover == true ||
                  selectedProject.isAuthorizer == true ||
                  selectedProject.isChecker == true) &&
                  selectedProject.status == 'Pending' && (
                    <FormControl
                      style={{ width: 200, marginTop: 5, marginLeft: 13 }}
                      variant="outlined"
                      className="selectbox"
                    >
                      <Controls.Input
                        id="status"
                        label="Status"
                        select
                        {...formik.getFieldProps('status')}
                        error={
                          formik.touched.status && formik.errors.status
                            ? formik.errors.status
                            : ''
                        }
                      >
                        <MenuItem value="Accepted">Accept</MenuItem>
                        <MenuItem value="Rejected">Reject</MenuItem>
                      </Controls.Input>
                    </FormControl>
                  )}
              </Row>
              {selectedProject.status == 'Pending' &&
                ((selectedProject.isApprover == true &&
                  selectedProject.checked == true) ||
                  (selectedProject.isChecker == true &&
                    (selectedProject.checked == false ||
                      selectedProject.checked == null)) ||
                  (selectedProject.isAuthorizer == true &&
                    (selectedProject.checked == false ||
                      selectedProject.checked == null))) && (
                  <Grid item xs={6} className="buttonholderform">
                    <>
                      <Button
                        variant="contained"
                        color="primary"
                        type="submit"
                        className={classes.smMargin}
                        disabled={isUpdating}
                      >
                        {isUpdating ? 'Updating...' : 'Update'}
                      </Button>
                    </>
                  </Grid>
                )}
            </Grid>
          </Grid>
        </Form>
        <Card>
          <Grid container spacing={2}>
            {selectedProject.file && selectedProject.file.filePath && (
              <Col xs={24} sm={12} md={8} lg={6}>
                {' '}
                {/* Responsive column */}
                <Button
                  variant="outlined"
                  target="_blank"
                  href={
                    appUrl +
                    `Projects/download-file?filePath=${selectedProject.file.filePath}`
                  }
                >
                  View File
                </Button>
              </Col>
            )}
          </Grid>
        </Card>
        <div ref={componentRef}>
          <Grid item xs={12}>
            <div style={{ margin: '5%' }}>
              <Grid container spacing={1}>
                <Grid item xs={12}>
                  <div className="grn-container">
                    <table className="grn-table">
                      <tbody>
                        {/* Top Row */}
                        <tr>
                          {companyOptions.map((company: any) => (
                            <>
                              <td rowSpan={3} className="logo-section">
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
                                    `Clients/download-file?filePath=${company.logo.filePath}`
                                  }
                                />
                              </td>
                              <td className="company-name" colSpan={2}>
                                {company.name}
                              </td>
                            </>
                          ))}

                          <td className="form-no">FORM NO: KDH-011</td>
                        </tr>

                        {/* Middle Row */}
                        <tr>
                          <td className="grn-title" colSpan={3}>
                            Project Request Form
                          </td>
                        </tr>

                        {/* Bottom Row */}
                        <tr>
                          <td className="amharic-title" colSpan={3}>
                            የፕሮጀክት ጥያቄ ቅጽ
                          </td>
                        </tr>
                      </tbody>
                    </table>
                  </div>

                  <div
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      marginTop: '10px',
                      marginBottom: '30px',
                    }}
                  >
                    <span style={{ flex: 1, textAlign: 'left' }}>
                      To : <u>{selectedProject.clientName}</u>
                    </span>
                    <span style={{ flex: 1, textAlign: 'center' }}>
                      Date : <u>{selectedProject.startDate} </u> -{' '}
                      <u>{selectedProject.endDate}</u>
                    </span>
                    {companyOptions.map((company: any) => (
                      <span style={{ flex: 1, textAlign: 'right' }}>
                        TIN: <u>{company.tinNumber}</u>
                      </span>
                    ))}
                    {/* <span>PI NO. :<u>{selectedProject.referenceNumber}</u></span> */}
                  </div>
                  <Grid item xs={12}>
                    <Grid item xs={12}>
                      <div>
                        <Table
                          loading={isLoading}
                          rowKey={(obj) => obj.id}
                          size="small"
                          dataSource={mergedDataSource}
                          columns={columnsList}
                          pagination={false}
                          components={{
                            body: {
                              row: ({ children, ...rest }: RowProps) => (
                                <tr
                                  {...rest}
                                  style={{
                                    height: '0.2px',
                                    border: '0.1px solid #000', // Add border to each row
                                  }}
                                >
                                  {React.Children.map(children, (child) => (
                                    <td
                                      style={{
                                        padding: '0.1px 1px', // Adjust padding
                                        border: '0.1px solid #000', // Add border to each cell
                                        fontSize: '0.8em', // Decrease font size here
                                      }}
                                    >
                                      {child}
                                    </td>
                                  ))}
                                </tr>
                              ),
                            },
                          }}
                        />
                        <div
                          style={{
                            display: 'flex',
                            justifyContent: 'space-between',
                            marginTop: '30px',
                          }}
                        >
                          <span style={{ flex: 1, textAlign: 'left' }}>
                            Approved By :{' '}
                            <u>{selectedProject.approvedByName}</u>
                          </span>
                        </div>

                        <div
                          style={{
                            display: 'flex',
                            justifyContent: 'space-between',
                            marginTop: '30px',
                          }}
                        >
                          <span>
                            Thanking you for showing interest in our Company, we
                            look forward to extending our services
                          </span>
                        </div>
                        <div
                          style={{
                            display: 'flex',
                            justifyContent: 'space-between',
                            marginTop: '30px',
                          }}
                        >
                          <span>Best regards,</span>
                        </div>
                      </div>
                    </Grid>
                  </Grid>
                </Grid>
              </Grid>
            </div>
          </Grid>
        </div>
      </Card>
      <Notification notify={notify} setNotify={setNotify} />
    </div>
  )
}

const mapStateToProps = (state: any) => ({
  projectstate: state.PROJECT_REDUCER.projectstate,
  projectitemstate: state.PROJECT_ITEMS_REDUCER.projectitemstate,
  companynamestate: state.COMPANY_REDUCER.companynamestate,
  userState: state.ROLE_MANAGEMENT_REDUCER.userState,
  total: state.PROJECT_REDUCER.total,
  performaaccessorystate: state.PERFORMA_REDUCER.performaaccessorystate,
})

const mapActionsToProps = {
  fetchCompany: actionCompany.fetchCompany,
  fetchProjectItem: actionCreators.fetchAll,
  fetchAllCompany: actionCompany.fetchAll,
  updateProject: actionCreatorsProject.update,
  fetchAllUser: actionUser.GetAll,
  fetchAllPerformaAccessory: actionAccessory.fetchAllAccessory,
}

export default connect(mapStateToProps, mapActionsToProps)(DetailProject as any)
