import React, { useState, useEffect } from 'react'
import { Grid, Button, TextField, IconButton, MenuItem } from '@mui/material'
import { Form } from '../../../uicontrols/commonFormControls/Form'
import { makeStyles } from 'tss-react/mui'
import { connect } from 'react-redux'
import Controls from '../../../uicontrols/commonFormControls/Controls'
import { Card, DatePicker } from 'antd'
import { CloseCircleOutlined } from '@ant-design/icons'
import { useFormik } from 'formik'
import * as Yup from 'yup'
import Notification from '../../../uicontrols/Notification'
import * as actionCreators from '../../../state/actionCreators/salesConRetAction'
import dayjs from 'dayjs'
import RemoveIcon from '@material-ui/icons/Remove'
import AddIcon from '@material-ui/icons/Add'

interface CONTROL_STATE {
  sCRListValues: any
  consignee: any
  date: any
  total: any
  deliveredBy: string
  receivedBy: string
}

const initialFieldValues: CONTROL_STATE = {
  sCRListValues: '',
  consignee: '',
  date: '',
  total: '',
  deliveredBy: '',
  receivedBy: '',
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

const CreateSalesonConsignment = ({ ...props }) => {
  const [viewMode, setViewMode] = useState('new')
  const [selectedSalesonConsignment, setselectedSalesonConsignment] =
    useState<any>(props.selectedSalesonConsignment)
  const { classes, cx } = useStyles({})
  const { className } = props
  const [isLoading, setIsLoading] = useState(false)

  const unitOptions = props.unitOfMeasurementnamestate.map((item: any) => ({
    id: item.id,
    name: item.name,
  }))

  useEffect(() => {
    setViewMode(props.viewMode)
    setselectedSalesonConsignment(props.selectedSalesonConsignment)
    if (props.viewMode === 'new') {
      formik.resetForm({
        values: initialFieldValues,
      })
    }
  }, [props.viewMode, props.selectedSalesonConsignment])

  const onValidInputError = () => {
    setNotify({
      isOpen: true,
      message: 'Please use numbers only !',
      type: 'error',
    })
    setTimeout(() => {
      setIsLoading(false)
    }, 2000)
  }
  const [notify, setNotify] = useState({
    isOpen: false,
    message: '',
    type: '',
  })
  const onValidListError = () => {
    setNotify({
      isOpen: true,
      message: 'Please insert all fields to add another !',
      type: 'error',
    })
    setTimeout(() => {
      setIsLoading(false)
    }, 2000)
  }
  const [inputFields, setInputFields] = useState([
    {
      itemId: '',
      quantity: '',
      distributorUnitPrice: '',
      distributorTotalPrice: '',
      remarks: '',
    },
  ])
  const onValidSalesOnConsignmentListError = () => {
    setNotify({
      isOpen: true,
      message:
        'Failure Alert:- You have to insert SalesOnConsignment List to Good Receive Note !',
      type: 'error',
    })
    setTimeout(() => {
      setIsLoading(false)
    }, 2000)
  }
  const numberRegExp = /^[0-9]*$/
  const onHandleChangeInput = (index: number, event: any, name?: any) => {
    let values = [...inputFields]
    const field:
      | 'itemId'
      | 'quantity'
      | 'distributorUnitPrice'
      | 'distributorTotalPrice'
      | 'remarks' = name

    if (name == 'quantity') {
      if (!numberRegExp.test(event.target.value)) {
        onValidInputError()
      } else {
        values[index][field] = event.target.value
        setInputFields(values)
      }
    } else if (name == 'distributorUnitPrice') {
      if (!numberRegExp.test(event.target.value)) {
        onValidInputError()
      } else {
        values[index][field] = event.target.value
        setInputFields(values)
      }
    } else if (name == 'distributorTotalPrice') {
      if (!numberRegExp.test(event.target.value)) {
        onValidInputError()
      } else {
        values[index][field] = event.target.value
        setInputFields(values)
      }
    } else if (name == 'storeNumber') {
      if (!numberRegExp.test(event.target.value)) {
        onValidInputError()
      } else {
        values[index][field] = event.target.value
        setInputFields(values)
      }
    } else {
      values[index][field] = event.target.value
      setInputFields(values)
    }
  }
  const onHandleAddInput = (index: any) => {
    if (
      inputFields[index].itemId == '' ||
      inputFields[index].quantity == '' ||
      inputFields[index].distributorUnitPrice == '' ||
      inputFields[index].distributorTotalPrice == '' ||
      inputFields[index].remarks == ''
    ) {
      onValidListError()
    } else {
      setInputFields([
        ...inputFields,
        {
          itemId: '',
          quantity: '',
          distributorUnitPrice: '',
          distributorTotalPrice: '',
          remarks: '',
        },
      ])
    }
  }
  const itemOptions = props.itemnamestate.map((item: any) => ({
    id: item.id,
    name: item.name,
  }))
  const onHandleRemoveInput = (index: number) => {
    const fields = [...inputFields]
    fields.splice(index, 1)
    setInputFields(fields)
  }
  const onUpdateSuccess = () => {
    setNotify({
      isOpen: true,
      message:
        'Success Alert:- Sales On Consignment  is Updated successfully !',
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
  const onCreateSuccess = () => {
    setNotify({
      isOpen: true,
      message: 'Success Alert:- SalesOn Consignment  is Created Successfully !',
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
    setTimeout(() => {
      setIsLoading(false)
    }, 2000)
  }
  const validationSchema = Yup.object().shape({
    name: Yup.string().required('Sales On Consignment  is required !'),
  })

  const formik = useFormik({
    initialValues: selectedSalesonConsignment,
    onSubmit: (values) => {
      let isAllSalesOnConsignmentListValid = true
      for (let index = 0; index < inputFields.length; index++) {
        if (
          inputFields[index].itemId == '' ||
          inputFields[index].quantity == '' ||
          inputFields[index].distributorUnitPrice == '' ||
          inputFields[index].distributorTotalPrice == '' ||
          inputFields[index].remarks == ''
        ) {
          isAllSalesOnConsignmentListValid = false
        }
      }
      if (isAllSalesOnConsignmentListValid == false) {
        onValidSalesOnConsignmentListError()
      } else {
        if (props.viewMode === 'new') {
          const formData = new FormData()
          formData.append('consignee', values.consignee)
          formData.append('date', values.date)
          formData.append('deliveredBy', values.deliveredBy)
          formData.append('receivedBy', values.receivedBy)
          values.sCRListValues = inputFields
          for (let i = 0; i < values.sCRListValues.length; i++) {
            formData.append(
              `sCRListValues [${i}].itemId`,
              values.sCRListValues[i].itemId
            )
            formData.append(
              `sCRListValues [${i}].quantity`,
              values.sCRListValues[i].quantity
            )
            formData.append(
              `sCRListValues [${i}].distributorUnitPrice`,
              values.sCRListValues[i].distributorUnitPrice
            )
            formData.append(
              `sCRListValues [${i}].distributorTotalPrice`,
              values.sCRListValues[i].distributorTotalPrice
            )
            formData.append(
              `sCRListValues [${i}].remarks`,
              values.sCRListValues[i].remarks
            )
          }
          props.createSalesonConsignment(
            formData,
            onCreateSuccess,
            onCreateError
          )
        } else {
          props.updateSalesonConsignment(
            selectedSalesonConsignment.id,
            values,
            onUpdateSuccess,
            onUpdateError
          )
        }
      }
    },
    validationSchema: validationSchema,
  })

  const onReset = () => {
    formik.resetForm({
      values: initialFieldValues,
    })
  }

  return (
    <div className="insidefrontcontainer">
      <Card
        title={
          viewMode == 'new'
            ? 'Create Sales On Consignment '
            : 'Update Sales On Consignment '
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
                <Controls.Input
                  variant="outlined"
                  label="Consignee"
                  required
                  {...formik.getFieldProps('consignee')}
                  error={
                    formik.touched.consignee && formik.errors.consignee
                      ? formik.errors.consignee
                      : ''
                  }
                ></Controls.Input>
                <DatePicker
                  format="YYYY-MM-DD"
                  required
                  placeholder="Date"
                  value={
                    formik.values.date
                      ? dayjs(formik.values.date, 'YYYY-MM-DD')
                      : null
                  }
                  onChange={(date) =>
                    formik.setFieldValue(
                      'date',
                      date ? date.format('YYYY-MM-DD') : ''
                    )
                  }
                  onBlur={formik.handleBlur}
                  style={{
                    width: '290px',
                    height: '52px',
                    margin: ' 7px 10px',
                  }}
                  //top, right, bottom,left
                />
                {formik.touched.date && formik.errors.date && (
                  <div style={{ color: 'red' }}>
                    {typeof formik.errors.date === 'string'
                      ? formik.errors.date
                      : 'Invalid input'}
                  </div>
                )}
                <Controls.Input
                  variant="outlined"
                  label="Delivered By"
                  required
                  {...formik.getFieldProps('deliveredBy')}
                  error={
                    formik.touched.deliveredBy && formik.errors.deliveredBy
                      ? formik.errors.deliveredBy
                      : ''
                  }
                ></Controls.Input>{' '}
                <Controls.Input
                  variant="outlined"
                  label="Received By"
                  required
                  {...formik.getFieldProps('receivedBy')}
                  error={
                    formik.touched.receivedBy && formik.errors.receivedBy
                      ? formik.errors.receivedBy
                      : ''
                  }
                ></Controls.Input>
              </Grid>
              <Grid item xs={12}>
                <Card>
                  {inputFields.map((inputField, index) => {
                    return (
                      <div style={{ display: 'flex', gap: '10px' }}>
                        <TextField
                          select
                          name="itemId"
                          label="Item Description"
                          variant="outlined"
                          value={inputField.itemId}
                          onChange={(event) =>
                            onHandleChangeInput(index, event, 'itemId')
                          }
                        >
                          {itemOptions.map((item: any) => (
                            <MenuItem key={item.id} value={item.id}>
                              {item.name}
                            </MenuItem>
                          ))}
                        </TextField>
                        <TextField
                          name="quantity"
                          label="Quantity"
                          variant="outlined"
                          required
                          value={inputField.quantity}
                          onChange={(event) =>
                            onHandleChangeInput(index, event, 'quantity')
                          }
                        />

                        <TextField
                          name="distributorUnitPrice"
                          label="Distributor Unit Price"
                          variant="outlined"
                          required
                          value={inputField.distributorUnitPrice}
                          onChange={(event) =>
                            onHandleChangeInput(
                              index,
                              event,
                              'distributorUnitPrice'
                            )
                          }
                        />
                        <TextField
                          name="distributorTotalPrice"
                          label="Distributor Total Price"
                          variant="outlined"
                          required
                          value={inputField.distributorTotalPrice}
                          onChange={(event) =>
                            onHandleChangeInput(
                              index,
                              event,
                              'distributorTotalPrice'
                            )
                          }
                        />
                        <TextField
                          name="remarks"
                          label="Remarks"
                          variant="outlined"
                          required
                          value={inputField.remarks}
                          onChange={(event) =>
                            onHandleChangeInput(index, event, 'remarks')
                          }
                        />
                        <IconButton
                          disabled={inputFields.length < 2}
                          onClick={() => onHandleRemoveInput(index)}
                        >
                          <RemoveIcon />
                        </IconButton>
                        <IconButton
                          disabled={inputFields.length > 11}
                          onClick={() => onHandleAddInput(index)}
                        >
                          <AddIcon />
                        </IconButton>
                      </div>
                    )
                  })}
                </Card>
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
            </Grid>
          </Form>
        </Grid>
      </Card>
      <Notification notify={notify} setNotify={setNotify} />
    </div>
  )
}

const mapStateToProps = (state: any) => ({
  salesonconsignmentstate:
    state.SELS_ON_CONSIGNMENT_REDUCER.salesonconsignmentstate,
  salesonconsignmentnamestate:
    state.SELS_ON_CONSIGNMENT_REDUCER.salesonconsignmentnamestate,
})

const mapActionsToProps = {
  createSalesonConsignment: actionCreators.create,
  updateSalesonConsignment: actionCreators.update,
}

export default connect(
  mapStateToProps,
  mapActionsToProps
)(CreateSalesonConsignment as any)
