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

interface CONTROL_STATE {
  name: string
  description: string
  serialNumber: string
  unitOfMeasurementId: string
  itemTypeId: any
  warehouseId: any
}

const initialFieldValues: CONTROL_STATE = {
  name: '',
  description: '',
  serialNumber: '',
  unitOfMeasurementId: '',
  itemTypeId: '',
  warehouseId: '',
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

const CreateFixedItem = ({ ...props }) => {
  const [viewMode, setViewMode] = useState('new')
  const [selectedFixedItem, setselectedFixedItem] = useState<any>(
    props.selectedFixedItem
  )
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

  const getSelectedFixedItemType = (value: string) =>
    itemtypeOptions.find((option: { name: string }) => option.name === value)

  const warehouseOptions = props.warehousenamestate.map((item: any) => ({
    id: item.id,
    name: item.name,
  }))

  const getSelectedWarehouse = (value: string) =>
    warehouseOptions.find((option: { name: string }) => option.name === value)

  useEffect(() => {
    setViewMode(props.viewMode)
    setselectedFixedItem(props.selectedFixedItem)
    if (props.viewMode === 'new') {
      formik.resetForm({
        values: initialFieldValues,
      })
    }
  }, [props.viewMode, props.selectedFixedItem])

  const [notify, setNotify] = useState({
    isOpen: false,
    message: '',
    type: '',
  })

  const onUpdateSuccess = () => {
    setNotify({
      isOpen: true,
      message: 'Success Alert:- FixedItem is Updated successfully !',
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
    props.fetchAllFixedItemType()
  }, [])
  useEffect(() => {
    props.fetchAllWarehouse()
  }, [])
  const onCreateSuccess = () => {
    setNotify({
      isOpen: true,
      message: 'Success Alert:- FixedItem is Created Successfully !',
      type: 'primary',
    })
    setTimeout(() => {
      setIsLoading(false)
    }, 2000)
  }

  const onCreateError = (action: any) => {
    setNotify({
      isOpen: true,
      message: action,
      type: 'error',
    })
    setTimeout(() => {
      setIsLoading(false)
    }, 2000)
  }
  const validationSchema = Yup.object().shape({
    name: Yup.string().required('FixedItem is required !'),
    unitOfMeasurementId: Yup.string().required(
      'Unit of Measurement is required !'
    ),
    itemTypeId: Yup.string().required('FixedItem Type is required !'),
    warehouseId: Yup.string().required('Warehouse is required !'),
    serialNumber: Yup.string().required('Serial Number is required !'),
  })

  const formik = useFormik({
    initialValues: selectedFixedItem,
    onSubmit: (values) => {
      if (props.viewMode === 'new') {
        props.createFixedItem(values, onCreateSuccess, onCreateError)
      } else {
        props.updateFixedItem(
          selectedFixedItem.id,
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
        title={viewMode == 'new' ? 'Create FixedItem' : 'Update FixedItem'}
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
                      key={resetKey}
                      name="itemTypeId"
                      label="Item Type"
                      value={formik.values.itemTypeName || null}
                      onChange={(value: string) => {
                        const selectedOption = getSelectedFixedItemType(value)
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
                      label="Ware house"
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
                    label="Serial Number"
                    required
                    multiline
                    {...formik.getFieldProps('serialNumber')}
                    error={
                      formik.touched.serialNumber && formik.errors.serialNumber
                        ? formik.errors.serialNumber
                        : ''
                    }
                  />
                  <Controls.Input
                    variant="outlined"
                    label="Description"
                    multiline
                    {...formik.getFieldProps('description')}
                    error={
                      formik.touched.description && formik.errors.description
                        ? formik.errors.description
                        : ''
                    }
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
  fixeditemstate: state.FIXED_ITEM_REDUCER.fixeditemstate,
  unitOfMeasurementnamestate:
    state.UNITOFMEASURMENT_REDUCER.unitOfMeasurementnamestate,
  itemtypenamestate: state.ITEMTYPE_REDUCER.itemtypenamestate,
  warehousenamestate: state.WAREHOUSE_REDUCER.warehousenamestate,
})

const mapActionsToProps = {
  createFixedItem: actionCreators.create,
  updateFixedItem: actionCreators.update,
  fetchAllUnit: actionUnit.fetchUnitOfMeasurement,
  fetchAllFixedItemType: actionItemType.fetchItemType,
  fetchAllWarehouse: actionWarehouse.fetchWarehouse,
}

export default connect(
  mapStateToProps,
  mapActionsToProps
)(CreateFixedItem as any)
