import React, { useState, useEffect } from 'react'
import { Grid, Button, FormControl, MenuItem } from '@mui/material'
import { Form } from '../../../uicontrols/commonFormControls/Form'
import { makeStyles } from 'tss-react/mui'
import { connect } from 'react-redux'
import Controls from '../../../uicontrols/commonFormControls/Controls'
import { Card, Col, Row } from 'antd'
import { CloseCircleOutlined } from '@ant-design/icons'
import { useFormik } from 'formik'
import * as Yup from 'yup'
import Notification from '../../../uicontrols/Notification'
import * as actionCreators from '../../../state/actionCreators/approverLevelAction'
import * as actionEmployee from '../../../state/actionCreators/employeeAction'
import * as actionDepartment from '../../../state/actionCreators/departmentAction'

interface CONTROL_STATE {
  approverId: any
  authorizerId: any
  departmentName: string
  isApproverForGRN: any
  isApproverForSIV: any
  isApproverForDelivaryOrder: any
  isApproverForWarehouseRequisition: any
  isApproverForPerforma: any
  isApproverForStoreReturn: any
  isPurchaseRequisition: any
  isApproverForProject: any
  isApproverForFixedItem: any
  isApproverForConsignor: any
}

const initialFieldValues: CONTROL_STATE = {
  approverId: '',
  authorizerId: '',
  departmentName: '',
  isApproverForSIV: false,
  isApproverForGRN: false,
  isApproverForDelivaryOrder: false,
  isApproverForWarehouseRequisition: false,
  isApproverForPerforma: false,
  isApproverForStoreReturn: false,
  isPurchaseRequisition: false,
  isApproverForProject: false,
  isApproverForFixedItem: false,
  isApproverForConsignor: false,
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

const CreateApproverLevel = ({ ...props }) => {
  const [viewMode, setViewMode] = useState('new')
  const [selectedApproverLevel, setselectedApproverLevel] = useState<any>(
    props.selectedApproverLevel
  )
  const { classes, cx } = useStyles({})
  const { className } = props
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [resetKey, setResetKey] = React.useState(0)
  const departmentOptions = props.departmentnamestate.map((item: any) => ({
    id: item.id,
    name: item.name,
  }))

  const getSelectedDepartment = (value: string) =>
    departmentOptions.find((option: { name: string }) => option.name === value)

  useEffect(() => {
    setViewMode(props.viewMode)
    setselectedApproverLevel(props.selectedApproverLevel)

    if (props.viewMode === 'new') {
      formik.resetForm({
        values: initialFieldValues,
      })
    }
  }, [props.viewMode, props.selectedApproverLevel])

  useEffect(() => {
    props.fetchAllDepartment()
  }, [])
  const [notify, setNotify] = useState({
    isOpen: false,
    message: '',
    type: '',
  })

  const onUpdateSuccess = () => {
    setNotify({
      isOpen: true,
      message: 'Success Alert:- Approver Level is Updated successfully !',
      type: 'primary',
    })
    setTimeout(() => {
      props.closeedit()
    }, 2000)
  }

  const onUpdateError = (action: any) => {
    setNotify({
      isOpen: true,
      message: action,
      type: 'error',
    })
  }
  const onCreateSuccess = () => {
    setNotify({
      isOpen: true,
      message: 'Success Alert:- Approver Level is Created Successfully !',
      type: 'primary',
    })
    setTimeout(() => {
      setIsSubmitting(false)
      props.closeedit()
    }, 2000)
  }

  const onCreateError = (action: any) => {
    setNotify({
      isOpen: true,
      message: action,
      type: 'error',
    })
    setTimeout(() => {
      setIsSubmitting(false)
    }, 2000)
  }
  const validationSchema = Yup.object().shape({
    approverId: Yup.string().required('Approver is required !'),
  })

  const formik = useFormik({
    initialValues: selectedApproverLevel,
    onSubmit: (values) => {
      setIsSubmitting(true)
      props.createApproverLevel(values, onCreateSuccess, onCreateError)
    },
    validationSchema: validationSchema,
  })

  useEffect(() => {
    props.fetchAllEmployee()
  }, [])

  const Options = props.employeenamestate.map((item: any) => ({
    id: item.id,
    name: item.name,
  }))

  const getSelectedOption = (value: string) =>
    Options.find((option: { name: string }) => option.name === value)

  const onReset = () => {
    formik.resetForm({
      values: initialFieldValues,
    })
    setResetKey((prevKey) => prevKey + 1)
  }
  return (
    <div className="insidefrontcontainer">
      <Card
        title={
          viewMode == 'new' ? 'Create Approver Level' : 'Update Approver Level'
        }
        extra={
          <a onClick={props.closeedit}>
            <CloseCircleOutlined translate={undefined} />
          </a>
        }
      >
        <Grid alignItems="left">
          <Form
            autoComplete="off"
            noValidate
            className={cx(classes.root, className)}
            onSubmit={formik.handleSubmit}
          >
            <Grid container>
              <Grid item xs={12}>
                <Row gutter={[16, 16]}>
                  <Col xs={24} sm={12} md={12} lg={8}>
                    <Controls.AutocompleteComponent
                      key={resetKey}
                      name="approverId"
                      label="Approver"
                      value={formik.values.approverName || null}
                      onChange={(value: string) => {
                        const selectedOption = getSelectedOption(value)
                        formik.setFieldValue(
                          'approverId',
                          selectedOption?.id || ''
                        )
                        formik.setFieldValue(
                          'approverName',
                          selectedOption?.name || ''
                        )
                      }}
                      error={
                        formik.touched.approverId && formik.errors.approverId
                          ? formik.errors.approverId
                          : null
                      }
                      options={Options}
                    />
                  </Col>
                  {(formik.values.isApproverForGRN === true ||
                    formik.values.isApproverForSIV === true ||
                    formik.values.isApproverForDelivaryOrder === true ||
                    formik.values.isApproverForWarehouseRequisition === true ||
                    formik.values.isApproverForPerforma === true ||
                    formik.values.isApproverForProject === true ||
                    formik.values.isApproverForConsignor === true ||
                    formik.values.isApproverForFixedItem === true ||
                    formik.values.isApproverForGRN === true) && (
                    <Col xs={24} sm={12} md={12} lg={8}>
                      <Controls.AutocompleteComponent
                        key={resetKey}
                        name="authorizerId"
                        label="Authorizer"
                        value={formik.values.authorizerId || null}
                        onChange={(value: string) => {
                          const selectedOption = getSelectedOption(value)
                          formik.setFieldValue(
                            'authorizerId',
                            selectedOption?.id || ''
                          )
                        }}
                        error={
                          formik.touched.authorizerId &&
                          formik.errors.authorizerId
                            ? formik.errors.authorizerId
                            : null
                        }
                        options={Options}
                      />
                    </Col>
                  )}
                </Row>
                <br />
                <Row>
                  <Controls.Checkbox
                    variant="outlined"
                    label="Good Receive Note"
                    checked={formik.values.isApproverForGRN === true} // Ensure it defaults to false if not selected
                    {...formik.getFieldProps('isApproverForGRN')}
                    error={
                      formik.touched.isApproverForGRN &&
                      formik.errors.isApproverForGRN
                        ? formik.errors.isApproverForGRN
                        : null
                    } // Display error if exists
                  />
                  <Controls.Checkbox
                    variant="outlined"
                    label="Performa Approver"
                    checked={formik.values.isApproverForPerforma === true} // Ensure it defaults to false if not selected
                    {...formik.getFieldProps('isApproverForPerforma')}
                    error={
                      formik.touched.isApproverForPerforma &&
                      formik.errors.isApproverForPerforma
                        ? formik.errors.isApproverForPerforma
                        : null
                    } // Display error if exists
                  />
                  <Controls.Checkbox
                    variant="outlined"
                    label="Consignor Request Approver"
                    checked={formik.values.isApproverForConsignor === true} // Ensure it defaults to false if not selected
                    {...formik.getFieldProps('isApproverForConsignor')}
                    error={
                      formik.touched.isApproverForConsignor &&
                      formik.errors.isApproverForConsignor
                        ? formik.errors.isApproverForConsignor
                        : null
                    } // Display error if exists
                  />
                  <Controls.Checkbox
                    variant="outlined"
                    label="Purchase Req Approver"
                    checked={formik.values.isPurchaseRequisition === true} // Ensure it defaults to false if not selected
                    {...formik.getFieldProps('isPurchaseRequisition')}
                    error={
                      formik.touched.isPurchaseRequisition &&
                      formik.errors.isPurchaseRequisition
                        ? formik.errors.isPurchaseRequisition
                        : null
                    } // Display error if exists
                  />
                  <Controls.Checkbox
                    variant="outlined"
                    label="Project Approver"
                    checked={formik.values.isApproverForProject === true} // Ensure it defaults to false if not selected
                    {...formik.getFieldProps('isApproverForProject')}
                    error={
                      formik.touched.isApproverForProject &&
                      formik.errors.isApproverForProject
                        ? formik.errors.isApproverForProject
                        : null
                    } // Display error if exists
                  />
                  <Controls.Checkbox
                    variant="outlined"
                    label="Fixed Item Approver"
                    checked={formik.values.isApproverForFixedItem === true} // Ensure it defaults to false if not selected
                    {...formik.getFieldProps('isApproverForFixedItem')}
                    error={
                      formik.touched.isApproverForFixedItem &&
                      formik.errors.isApproverForFixedItem
                        ? formik.errors.isApproverForFixedItem
                        : null
                    } // Display error if exists
                  />
                  <Controls.Checkbox
                    variant="outlined"
                    label="Warehouse Req Approver"
                    checked={
                      formik.values.isApproverForWarehouseRequisition === true
                    } // Ensure it defaults to false if not selected
                    {...formik.getFieldProps(
                      'isApproverForWarehouseRequisition'
                    )}
                    error={
                      formik.touched.isApproverForWarehouseRequisition &&
                      formik.errors.isApproverForWarehouseRequisition
                        ? formik.errors.isApproverForWarehouseRequisition
                        : null
                    } // Display error if exists
                  />
                  <Controls.Checkbox
                    variant="outlined"
                    label="Store Issue Voucher"
                    checked={formik.values.isApproverForSIV === true} // Ensure it defaults to false if not selected
                    {...formik.getFieldProps('isApproverForSIV')}
                    error={
                      formik.touched.isApproverForSIV &&
                      formik.errors.isApproverForSIV
                        ? formik.errors.isApproverForSIV
                        : null
                    } // Display error if exists
                  />
                  <Controls.Checkbox
                    variant="outlined"
                    label="Delivery Order"
                    checked={formik.values.isApproverForDelivaryOrder === true} // Ensure it defaults to false if not selected
                    {...formik.getFieldProps('isApproverForDelivaryOrder')}
                    error={
                      formik.touched.isApproverForDelivaryOrder &&
                      formik.errors.isApproverForDelivaryOrder
                        ? formik.errors.isApproverForDelivaryOrder
                        : null
                    } // Display error if exists
                  />

                  <Controls.Checkbox
                    variant="outlined"
                    label="Store Return Voucher Approver"
                    checked={formik.values.isApproverForStoreReturn === true} // Ensure it defaults to false if not selected
                    {...formik.getFieldProps('isApproverForStoreReturn')}
                    error={
                      formik.touched.isApproverForStoreReturn &&
                      formik.errors.isApproverForStoreReturn
                        ? formik.errors.isApproverForStoreReturn
                        : null
                    } // Display error if exists
                  />
                </Row>
              </Grid>
            </Grid>

            <Grid item xs={6} className="buttonholderform">
              {viewMode === 'new' && (
                <>
                  <Button
                    variant="contained"
                    color="primary"
                    type="submit"
                    className={classes.smMargin}
                    disabled={isSubmitting}
                  >
                    {isSubmitting ? 'Submitting...' : 'Submit'}
                  </Button>

                  <Button
                    variant="contained"
                    color="error"
                    className={classes.smMargin}
                    onClick={() => onReset()}
                  >
                    Reset
                  </Button>
                </>
              )}
            </Grid>
          </Form>
        </Grid>
      </Card>
      <Notification notify={notify} setNotify={setNotify} />
    </div>
  )
}

const mapStateToProps = (state: any) => ({
  approverlevelstate: state.APPROVERLEVEL_REDUCER.approverlevelstate,
  employeenamestate: state.EMPLOYEE_REDUCER.employeenamestate,
  departmentnamestate: state.DEPARTMENT_REDUCER.departmentnamestate,
})

const mapActionsToProps = {
  createApproverLevel: actionCreators.create,
  updateApproverLevel: actionCreators.update,
  fetchAllEmployee: actionEmployee.fetchEmployeewithDepartment,
  fetchAllDepartment: actionDepartment.fetchDepartment,
}

export default connect(
  mapStateToProps,
  mapActionsToProps
)(CreateApproverLevel as any)
