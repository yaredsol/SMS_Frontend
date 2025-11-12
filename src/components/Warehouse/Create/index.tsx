import React, { useState, useEffect } from 'react'
import { Grid, Button } from '@mui/material'
import { Form } from '../../../uicontrols/commonFormControls/Form'
import { makeStyles } from 'tss-react/mui'
import { connect } from 'react-redux'
import Controls from '../../../uicontrols/commonFormControls/Controls'
import { Card, Col, Row } from 'antd'
import { CloseCircleOutlined } from '@ant-design/icons'
import { useFormik } from 'formik'
import * as Yup from 'yup'
import Notification from '../../../uicontrols/Notification'
import * as actionCreators from '../../../state/actionCreators/warehouseAction'
import * as actionEmployee from '../../../state/actionCreators/employeeAction'

interface CONTROL_STATE {
  name: string
  address: string
  storekeeperId: any
  itemCapacity: any
  minItemQuantity: any
}

const initialFieldValues: CONTROL_STATE = {
  name: '',
  address: '',
  storekeeperId: '',
  itemCapacity: '',
  minItemQuantity: '',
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

const CreateWarehouse = ({ ...props }) => {
  const [viewMode, setViewMode] = useState('new')
  const [selectedWarehouse, setselectedWarehouse] = useState<any>(
    props.selectedWarehouse
  )
  const { classes, cx } = useStyles({})
  const { className } = props
  const [isLoading, setIsLoading] = useState(false)
  const [resetKey, setResetKey] = React.useState(0)
  const employeeOptions = props.employeenamestate.map((item: any) => ({
    id: item.id,
    name: item.name,
  }))

  const getSelectedEmployee = (value: string) =>
    employeeOptions.find((option: { name: string }) => option.name === value)
  useEffect(() => {
    setViewMode(props.viewMode)
    setselectedWarehouse(props.selectedWarehouse)
    if (props.viewMode === 'new') {
      formik.resetForm({
        values: initialFieldValues,
      })
    }
  }, [props.viewMode, props.selectedWarehouse])
  useEffect(() => {
    props.fetchAllEmployee()
  }, [])
  const [notify, setNotify] = useState({
    isOpen: false,
    message: '',
    type: '',
  })

  const onUpdateSuccess = () => {
    setNotify({
      isOpen: true,
      message: 'Success Alert:- Warehouse is Updated successfully !',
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
      message: 'Success Alert:- Warehouse is Created Successfully !',
      type: 'primary',
    })
    setTimeout(() => {
      setIsLoading(false)
      props.closeedit()
    }, 2000)
  }

  const onCreateError = (action: any) => {
    setNotify({
      isOpen: true,
      message: action,
      type: 'error',
    })
  }
  const stringRegExp = /^[a-z-A-Z-\_\,-\/\&\ ]*$/
  const numberRegExp = /^\d+(\\d{0,2})?$/
  const numberRegExp2 = /^\d+(\.\d{0,2})?$/
  const validationSchema = Yup.object().shape({
    name: Yup.string().required('Warehouse Name is required !'),
    address: Yup.string().required('Warehouse address is required !'),
    storekeeperId: Yup.string()
      //.matches(stringRegExp, "Please Insert The Correct Input ")
      .required('Warehouse Store Keeper is required !'),
    itemCapacity: Yup.string()
      .matches(numberRegExp, 'Please Insert The Correct Input ')
      .required('Warehouse Item Capacity is required !'),
    minItemQuantity: Yup.string()
      .matches(numberRegExp2, 'Please Insert The Correct Input ')
      .required('Min Item Quantity is required !'),
  })

  const formik = useFormik({
    initialValues: selectedWarehouse,
    onSubmit: (values) => {
      if (props.viewMode === 'new') {
        props.createWarehouse(values, onCreateSuccess, onCreateError)
      } else {
        props.updateWarehouse(
          selectedWarehouse.id,
          values,
          onUpdateSuccess,
          onUpdateError
        )
      }
    },
    validationSchema: validationSchema,
  })

  const onReset = () => {
    formik.resetForm({
      values: initialFieldValues,
    })
    setResetKey((prevKey) => prevKey + 1)
  }
  return (
    <div className="insidefrontcontainer">
      <Card
        title={viewMode == 'new' ? 'Create Warehouse' : 'Update Warehouse'}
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
                  <Controls.Input
                    variant="outlined"
                    label="Warehouse Name"
                    required
                    {...formik.getFieldProps('name')}
                    error={
                      formik.touched.name && formik.errors.name
                        ? formik.errors.name
                        : ''
                    }
                  ></Controls.Input>

                  <Controls.Input
                    variant="outlined"
                    label="Warehouse Address"
                    multiline
                    {...formik.getFieldProps('address')}
                    error={
                      formik.touched.address && formik.errors.address
                        ? formik.errors.address
                        : ''
                    }
                  ></Controls.Input>
                  <Col xs={24} sm={12} md={12} lg={8}>
                    <Controls.AutocompleteComponent
                      key={resetKey}
                      name="storekeeperId"
                      label="Warehouse Store Keeper"
                      value={formik.values.storekeeperName || null}
                      onChange={(value: string) => {
                        const selectedOption = getSelectedEmployee(value)
                        formik.setFieldValue(
                          'storekeeperId',
                          selectedOption?.id || ''
                        )
                        formik.setFieldValue(
                          'storekeeperName',
                          selectedOption?.name || ''
                        )
                      }}
                      error={
                        formik.touched.storekeeperId &&
                        formik.errors.storekeeperId
                          ? formik.errors.storekeeperId
                          : null
                      }
                      options={employeeOptions}
                    />
                  </Col>
                  <Controls.Input
                    variant="outlined"
                    label="Warehouse Item Capacity"
                    {...formik.getFieldProps('itemCapacity')}
                    error={
                      formik.touched.itemCapacity && formik.errors.itemCapacity
                        ? formik.errors.itemCapacity
                        : ''
                    }
                  ></Controls.Input>
                  <Controls.Input
                    variant="outlined"
                    label="Min Item Quantity"
                    {...formik.getFieldProps('minItemQuantity')}
                    error={
                      formik.touched.minItemQuantity &&
                      formik.errors.minItemQuantity
                        ? formik.errors.minItemQuantity
                        : ''
                    }
                  ></Controls.Input>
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
                  >
                    Submit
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
              {viewMode === 'edit' && (
                <>
                  <Button
                    variant="contained"
                    color="primary"
                    type="submit"
                    className={classes.smMargin}
                  >
                    Update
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
  warehousestate: state.WAREHOUSE_REDUCER.warehousestate,
  employeenamestate: state.EMPLOYEE_REDUCER.employeenamestate,
})

const mapActionsToProps = {
  createWarehouse: actionCreators.create,
  updateWarehouse: actionCreators.update,
  fetchAllEmployee: actionEmployee.fetchEmployeeName,
}

export default connect(
  mapStateToProps,
  mapActionsToProps
)(CreateWarehouse as any)
