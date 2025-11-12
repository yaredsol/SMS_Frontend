import React, { useState, useEffect } from 'react'
import {
  Grid,
  Button,
  FormControl,
  MenuItem,
  IconButton,
  TextField,
  Autocomplete,
} from '@mui/material'
import { Form } from '../../../uicontrols/commonFormControls/Form'
import { makeStyles } from 'tss-react/mui'
import { connect } from 'react-redux'
import Controls from '../../../uicontrols/commonFormControls/Controls'
import { Card } from 'antd'
import { CloseCircleOutlined } from '@ant-design/icons'
import { useFormik } from 'formik'
import * as Yup from 'yup'
import Notification from '../../../uicontrols/Notification'
import * as actionCreators from '../../../state/actionCreators/fixedItemRequestAction'
import * as actionBincard from '../../../state/actionCreators/binCardAction'
import RemoveIcon from '@material-ui/icons/Remove'
import AddIcon from '@material-ui/icons/Add'

interface CONTROL_STATE {
  fixedItemRequestListRequests: any // removed
}
const initialFieldValues: CONTROL_STATE = {
  fixedItemRequestListRequests: '',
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

const FixedItemRequestRequest = ({ ...props }) => {
  const [viewMode, setViewMode] = useState('new')
  const [selectedFixedItemRequest, setselectedFixedItemRequest] = useState<any>(
    props.selectedFixedItemRequest
  )
  const { classes, cx } = useStyles({})
  const { className } = props
  const [isLoading, setIsLoading] = useState(false)
  const [resetKey, setResetKey] = React.useState(0)
  const itemOptions = props.bincardlistnamestate.map((item: any) => ({
    id: item.id,
    name: item.name,
  }))

  const [inputFields, setInputFields] = useState([
    {
      stockCardListId: '',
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
    const field: 'stockCardListId' | 'quantity' = name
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
    if (
      inputFields[index].stockCardListId == '' ||
      inputFields[index].quantity == ''
    ) {
      onValidListError()
    } else {
      setInputFields([
        ...inputFields,
        {
          stockCardListId: '',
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
  const onValidFixedItemRequestListError = () => {
    setNotify({
      isOpen: true,
      message:
        'Failure Alert:- You have to insert Fixed Item Request List to Fixed Item Request  !',
      type: 'error',
    })
    setTimeout(() => {
      setIsLoading(false)
    }, 2000)
  }

  useEffect(() => {
    props.fetchAllBincard()
  }, [])

  useEffect(() => {
    setViewMode(props.viewMode)
    setselectedFixedItemRequest(props.selectedFixedItemRequest)
    if (props.viewMode === 'new') {
      formik.resetForm({
        values: initialFieldValues,
      })
    }
  }, [props.viewMode, props.selectedFixedItemRequest])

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
  const onCreateSuccess = () => {
    setNotify({
      isOpen: true,
      message: 'Success Alert:- Fixed Item Request  is Created Successfully !',
      type: 'primary',
    })
    setTimeout(() => {
      setIsLoading(false)
      window.location.reload()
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

  const formik = useFormik({
    initialValues: initialFieldValues,
    onSubmit: (values) => {
      let isAllFixedItemRequestListValid = true
      for (let index = 0; index < inputFields.length; index++) {
        if (
          inputFields[index].stockCardListId == '' ||
          inputFields[index].quantity == ''
        ) {
          isAllFixedItemRequestListValid = false
        }
      }

      if (isAllFixedItemRequestListValid == false) {
      } else {
        values.fixedItemRequestListRequests = inputFields
        props.createFixedItemRequest(values, onCreateSuccess, onCreateError)
      }
    },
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
        title={
          viewMode == 'new'
            ? 'Create Fixed Item Request '
            : 'Update Fixed Item Request '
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
              <Grid item xs={12}></Grid>
            </Grid>
            <Grid item xs={12}>
              <Card title={'Add List of Items'}>
                {inputFields.map((inputField, index) => {
                  return (
                    <div style={{ display: 'flex', gap: '10px' }}>
                      <Autocomplete
                        style={{ flex: 3 }}
                        options={itemOptions} // Array of item options
                        getOptionLabel={(option) => option.name || ''} // Specify what property to display
                        renderInput={(params) => (
                          <TextField
                            {...params}
                            label="Item Description"
                            variant="outlined"
                            name="stockCardListId"
                          />
                        )}
                        value={
                          itemOptions.find(
                            (item: any) =>
                              item.id === inputField.stockCardListId
                          ) || null
                        } // Set selected value
                        onChange={(event, newValue) => {
                          onHandleChangeInput(
                            index,
                            {
                              target: {
                                name: 'stockCardListId',
                                value: newValue?.id || '',
                              },
                            },
                            'stockCardListId'
                          )
                        }}
                        isOptionEqualToValue={(option, value) =>
                          option.id === value.id
                        } // Ensures matching options
                      />
                      <TextField
                        name="quantity"
                        label="Quantity"
                        style={{ flex: 1 }}
                        variant="outlined"
                        required
                        value={inputField.quantity}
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
  fixeditemrequeststate: state.FIXED_ITEM_REQUEST_REDUCER.fixeditemrequeststate,
  bincardlistnamestate: state.BINCARD_REDUCER.bincardlistnamestate,
})

const mapActionsToProps = {
  createFixedItemRequest: actionCreators.create,
  updateFixedItemRequest: actionCreators.update,
  fetchAllBincard: actionBincard.fetchBINCARDListFixedItem,
}

export default connect(
  mapStateToProps,
  mapActionsToProps
)(FixedItemRequestRequest as any)
