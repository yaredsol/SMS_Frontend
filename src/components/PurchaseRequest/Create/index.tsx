import React, { useState, useEffect } from 'react'
import {
  Grid,
  Button,
  TextField,
  IconButton,
  MenuItem,
  Autocomplete,
} from '@mui/material'
import { Form } from '../../../uicontrols/commonFormControls/Form'
import { makeStyles } from 'tss-react/mui'
import { connect } from 'react-redux'
import Controls from '../../../uicontrols/commonFormControls/Controls'
import { Card, Col, DatePicker, Row } from 'antd'
import { CloseCircleOutlined } from '@ant-design/icons'
import { useFormik } from 'formik'
import * as Yup from 'yup'
import Notification from '../../../uicontrols/Notification'
import * as actionCreators from '../../../state/actionCreators/purchaseReqAction'
import * as actionItem from '../../../state/actionCreators/itemAction'
import RemoveIcon from '@material-ui/icons/Remove'
import AddIcon from '@material-ui/icons/Add'
import dayjs from 'dayjs'

interface CONTROL_STATE {
  name: string
  purchaseRequisitionLists: any
}

const initialFieldValues: CONTROL_STATE = {
  name: '',
  purchaseRequisitionLists: '',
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

const CreatePurchaseReq = ({ ...props }) => {
  const [viewMode, setViewMode] = useState('new')
  const [selectedPurchaseReq, setselectedPurchaseReq] = useState<any>(
    props.selectedPurchaseReq
  )
  const { classes, cx } = useStyles({})
  const { className } = props
  const [isLoading, setIsLoading] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)
  // *********** Code Started For:- select user and supplier.***********

  const onValidListError = () => {
    setNotify({
      isOpen: true,
      message: 'Please insert all fields to add another !',
      type: 'error',
    })
    setTimeout(() => {
      setIsSubmitting(false)
    }, 2000)
  }
  const itemOptions = props.itemnamestate.map((item: any) => ({
    id: item.id,
    name: item.name,
  }))

  const getSelectedItem = (value: string) =>
    itemOptions.find((option: { name: string }) => option.name === value)

  const [inputFields, setInputFields] = useState([
    {
      itemId: '',
      quantity: '',
    },
  ])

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

  const numberRegExp = /^\d+(\.\d{0,2})?$/

  const onHandleChangeInput = (index: number, event: any, name?: any) => {
    let values = [...inputFields]
    const field: 'itemId' | 'quantity' = name
    const value = event.target.value

    if (name == 'quantity') {
      if (value === '' || numberRegExp.test(value)) {
        values[index][field] = value
        setInputFields(values)
      } else {
        onValidInputError()
      }
    } else {
      values[index][field] = event.target.value
      setInputFields(values)
    }
  }

  const onHandleAddInput = (index: any) => {
    if (inputFields[index].itemId == '' || inputFields[index].quantity == '') {
      onValidListError()
    } else {
      setInputFields([
        ...inputFields,
        {
          itemId: '',
          quantity: '',
        },
      ])
    }
  }
  const onHandleRemoveInput = (index: number) => {
    const fields = [...inputFields]
    fields.splice(index, 1)
    setInputFields(fields)
  }
  const onValidPurchaseReqListError = () => {
    setNotify({
      isOpen: true,
      message:
        'Failure Alert:- You can not insert empty purchase request item list, please insert all fields !',
      type: 'error',
    })
    setTimeout(() => {
      setIsSubmitting(false)
    }, 2000)
  }

  useEffect(() => {
    props.fetchAllItem()
  }, [])

  useEffect(() => {
    setViewMode(props.viewMode)
    setselectedPurchaseReq(props.selectedPurchaseReq)
    if (props.viewMode === 'new') {
      formik.resetForm({
        values: initialFieldValues,
      })
    }
  }, [props.viewMode, props.selectedPurchaseReq])

  const [notify, setNotify] = useState({
    isOpen: false,
    message: '',
    type: '',
  })

  const onCreateSuccess = () => {
    setNotify({
      isOpen: true,
      message: 'Success Alert:- Purchase Request is Created Successfully !',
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
    name: Yup.string().required('Purchase Request Name is required !'),
  })

  const formik = useFormik({
    initialValues: initialFieldValues,
    onSubmit: (values) => {
      setIsSubmitting(true)
      let isAllPurchaseReqListValid = true
      for (let index = 0; index < inputFields.length; index++) {
        if (
          inputFields[index].itemId == '' ||
          inputFields[index].quantity == ''
        ) {
          isAllPurchaseReqListValid = false
        }
      }
      if (isAllPurchaseReqListValid == false) {
        onValidPurchaseReqListError()
      } else {
        values.purchaseRequisitionLists = inputFields
        props.createPurchaseReq(values, onCreateSuccess, onCreateError)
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
        title={'Create Purchase Request'}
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
                    label="Purchase Request Name"
                    required
                    {...formik.getFieldProps('name')}
                    error={
                      formik.touched.name && formik.errors.name
                        ? formik.errors.name
                        : ''
                    }
                  ></Controls.Input>
                </Row>
              </Grid>
              <Grid item xs={12}>
                <Card title={'Add List of Items'}>
                  {inputFields.map((inputField, index) => {
                    return (
                      <div
                        style={{
                          display: 'flex',
                          gap: '10px',
                          alignItems: 'center',
                        }}
                      >
                        <Autocomplete
                          style={{ flex: 3 }} // Adjust this value to allocate more space
                          options={itemOptions} // Array of item options
                          getOptionLabel={(option) => option.name || ''} // Specify what property to display
                          renderInput={(params) => (
                            <TextField
                              {...params}
                              label="Item Description"
                              variant="outlined"
                              name="itemId"
                            />
                          )}
                          value={
                            itemOptions.find(
                              (item: any) => item.id === inputField.itemId
                            ) || null
                          } // Set selected value
                          onChange={(event, newValue) => {
                            onHandleChangeInput(
                              index,
                              {
                                target: {
                                  name: 'itemId',
                                  value: newValue?.id || '',
                                },
                              },
                              'itemId'
                            )
                          }}
                          isOptionEqualToValue={(option, value) =>
                            option.id === value.id
                          } // Ensures matching options
                        />
                        <TextField
                          name="quantity"
                          label="Quantity"
                          variant="outlined"
                          required
                          value={inputField.quantity}
                          style={{ flex: 1 }}
                          onChange={(event) =>
                            onHandleChangeInput(index, event, 'quantity')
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
  purchasereqstate: state.PURCHASEREQ_REDUCER.purchasereqstate,
  itemnamestate: state.ITEM_REDUCER.itemnamestate,
})

const mapActionsToProps = {
  createPurchaseReq: actionCreators.create,
  updatePurchaseReq: actionCreators.update,
  fetchAllItem: actionItem.fetchItem,
}

export default connect(
  mapStateToProps,
  mapActionsToProps
)(CreatePurchaseReq as any)
