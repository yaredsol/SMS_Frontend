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
import * as actionCreators from '../../../state/actionCreators/itemAction'
import * as actionUnit from '../../../state/actionCreators/unitOfMeasurementAction'
import * as actionItemType from '../../../state/actionCreators/itemTypeAction'
import * as actionWarehouse from '../../../state/actionCreators/warehouseAction'
import { AnyCatcher } from 'rxjs/internal/AnyCatcher'

interface CONTROL_STATE {
  name: string
  description: string
  unitOfMeasurementId: string
  itemTypeId: any
  warehouseId: any
  isFixedItem: any
  isAccessory: any
}

const initialFieldValues: CONTROL_STATE = {
  name: '',
  description: '',
  unitOfMeasurementId: '',
  itemTypeId: '',
  warehouseId: '',
  isFixedItem: false,
  isAccessory: false,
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

const CreateItem = ({ ...props }) => {
  const [viewMode, setViewMode] = useState('new')
  const [selectedItem, setselectedItem] = useState<any>(props.selectedItem)
  const { classes, cx } = useStyles({})
  const { className } = props
  const [isLoading, setIsLoading] = useState(false)
  const [resetKey, setResetKey] = React.useState(0)

  const unitOptions = props.unitOfMeasurementnamestate.map((item: any) => ({
    id: item.id,
    name: item.name,
  }))

  const getSelectedUnit = (value: string) =>
    unitOptions.find((option: { name: string }) => option.name === value)

  const itemtypeOptions = props.itemtypenamestate.map((item: any) => ({
    id: item.id,
    name: item.name,
  }))

  const getSelectedItemType = (value: string) =>
    itemtypeOptions.find((option: { name: string }) => option.name === value)

  const warehouseOptions = props.warehousenamestate.map((item: any) => ({
    id: item.id,
    name: item.name,
  }))

  const getSelectedWarehouse = (value: string) =>
    warehouseOptions.find((option: { name: string }) => option.name === value)

  useEffect(() => {
    setViewMode(props.viewMode)
    setselectedItem(props.selectedItem)
    if (props.viewMode === 'new') {
      formik.resetForm({
        values: initialFieldValues,
      })
    }
  }, [props.viewMode, props.selectedItem])

  const [notify, setNotify] = useState({
    isOpen: false,
    message: '',
    type: '',
  })

  const onUpdateSuccess = () => {
    setNotify({
      isOpen: true,
      message: 'Success Alert:- Item is Updated successfully !',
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
  useEffect(() => {
    props.fetchAllUnit()
  }, [])
  useEffect(() => {
    props.fetchAllItemType()
  }, [])
  useEffect(() => {
    props.fetchAllWarehouse()
  }, [])
  const onCreateSuccess = () => {
    setNotify({
      isOpen: true,
      message: 'Success Alert:- Item is Created Successfully !',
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
  const validationSchema = Yup.object().shape({
    name: Yup.string().required('Item Description is required !'),
    unitOfMeasurementId: Yup.string().required(
      'Unit of Measurement is required !'
    ),
    itemTypeId: Yup.string().required('Item Type is required !'),
    warehouseId: Yup.string().required('Warehouse is required !'),
  })

  const formik = useFormik({
    initialValues: selectedItem,
    onSubmit: (values) => {
      if (props.viewMode === 'new') {
        props.createItem(values, onCreateSuccess, onCreateError)
      } else {
        props.updateItem(
          selectedItem.id,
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
    setResetKey((prevKey) => prevKey + 1) // Update key to force re-render
  }
  return (
    <div className="insidefrontcontainer">
      <Card
        title={viewMode == 'new' ? 'Create Item' : 'Update Item'}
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
                    label="Item Description"
                    required
                    multiline
                    {...formik.getFieldProps('name')}
                    error={
                      formik.touched.name && formik.errors.name
                        ? formik.errors.name
                        : ''
                    }
                  />
                </Row>
                <Row gutter={[16, 16]}>
                  <Col xs={24} sm={12} md={12} lg={8}>
                    <Controls.AutocompleteComponent
                      key={resetKey}
                      name="unitOfMeasurementId"
                      label="Unit Of Measurement"
                      value={formik.values.unitOfMeasurementName}
                      onChange={(value: string) => {
                        const selectedOption = getSelectedUnit(value)
                        formik.setFieldValue(
                          'unitOfMeasurementId',
                          selectedOption?.id || ''
                        )
                        formik.setFieldValue(
                          'unitOfMeasurementName',
                          selectedOption?.name || ''
                        )
                      }}
                      error={
                        formik.touched.unitOfMeasurementId &&
                        formik.errors.unitOfMeasurementId
                          ? formik.errors.unitOfMeasurementId
                          : null
                      }
                      options={unitOptions}
                    />
                  </Col>
                  <Col xs={24} sm={12} md={12} lg={8}>
                    <Controls.AutocompleteComponent
                      key={resetKey} // Add key to force re-render
                      name="itemTypeId"
                      label="Item Type"
                      value={formik.values.itemTypeName || null}
                      onChange={(value: string) => {
                        const selectedOption = getSelectedItemType(value)
                        formik.setFieldValue(
                          'itemTypeId',
                          selectedOption?.id || ''
                        )
                      }}
                      error={
                        formik.touched.itemTypeId && formik.errors.itemTypeId
                          ? formik.errors.itemTypeId
                          : null
                      }
                      options={itemtypeOptions}
                    />
                  </Col>
                </Row>
                <Row gutter={[16, 16]}>
                  <Col xs={24} sm={12} md={12} lg={8}>
                    <Controls.AutocompleteComponent
                      key={resetKey}
                      name="warehouseId"
                      label="Warehouse"
                      value={formik.values.warehouseName || null}
                      onChange={(value: string) => {
                        const selectedOption = getSelectedWarehouse(value)
                        formik.setFieldValue(
                          'warehouseId',
                          selectedOption?.id || ''
                        )
                        formik.setFieldValue(
                          'warehouseName',
                          selectedOption?.name || ''
                        )
                      }}
                      error={
                        formik.touched.warehouseId && formik.errors.warehouseId
                          ? formik.errors.warehouseId
                          : null
                      }
                      options={warehouseOptions}
                    />
                  </Col>

                  <Controls.Input
                    variant="outlined"
                    label="Other Description"
                    multiline
                    {...formik.getFieldProps('description')}
                    error={
                      formik.touched.description && formik.errors.description
                        ? formik.errors.description
                        : ''
                    }
                  />
                  <Controls.Checkbox
                    variant="outlined"
                    label="Is Fixed Item"
                    checked={formik.values.isFixedItem === true} // Ensure it defaults to false if not selected
                    {...formik.getFieldProps('isFixedItem')}
                    error={
                      formik.touched.isFixedItem && formik.errors.isFixedItem
                        ? formik.errors.isFixedItem
                        : null
                    } // Display error if exists
                  />
                  <Controls.Checkbox
                    variant="outlined"
                    label="Is Accessory"
                    checked={formik.values.isAccessory === true} // Ensure it defaults to false if not selected
                    {...formik.getFieldProps('isAccessory')}
                    error={
                      formik.touched.isAccessory && formik.errors.isAccessory
                        ? formik.errors.isAccessory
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
  itemstate: state.ITEM_REDUCER.itemstate,
  unitOfMeasurementnamestate:
    state.UNITOFMEASURMENT_REDUCER.unitOfMeasurementnamestate,
  itemtypenamestate: state.ITEMTYPE_REDUCER.itemtypenamestate,
  warehousenamestate: state.WAREHOUSE_REDUCER.warehousenamestate,
})

const mapActionsToProps = {
  createItem: actionCreators.create,
  updateItem: actionCreators.update,
  fetchAllUnit: actionUnit.fetchUnitOfMeasurement,
  fetchAllItemType: actionItemType.fetchItemType,
  fetchAllWarehouse: actionWarehouse.fetchWarehouse,
}

export default connect(mapStateToProps, mapActionsToProps)(CreateItem as any)
