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
import { Card, Col, Row } from 'antd'
import { CloseCircleOutlined } from '@ant-design/icons'
import { useFormik } from 'formik'
import * as Yup from 'yup'
import Notification from '../../../uicontrols/Notification'
import * as actionCreators from '../../../state/actionCreators/performaAction'
import * as actionNote from '../../../state/actionCreators/perfromaNoteAction'
import * as actionAccount from '../../../state/actionCreators/accountNumAction'
import * as actionBincard from '../../../state/actionCreators/binCardAction'
import * as actionItem from '../../../state/actionCreators/itemAction'
import * as actionTerm from '../../../state/actionCreators/termAndConditionAction'
import * as actionClient from '../../../state/actionCreators/clientAction'
import RemoveIcon from '@material-ui/icons/Remove'
import AddIcon from '@material-ui/icons/Add'
import { fetchAll } from '../../../state/actionCreators/employeeAction'
import { appUrl } from '../../../AppURI'
import axios from 'axios'
import { userService } from '../../../auth/user-services'
import { CollectionQuery } from '../../../shared/collection-query/collection.model'

interface CONTROL_STATE {
  clientId: any
  clientName: string
  bankAccountNumber: string
  address: string
  performaInvoiceNoteRequests: any
  performaInvoiceListRequest: any
  performaInvoiceTermAndConditionstRequests: any
  vatPercentage: any
  status: any
  accountNumberId: any
  performaInvoiceAccessoryListRequest: any
}
const initialFieldValues: CONTROL_STATE = {
  clientId: '',
  clientName: '',
  address: '',
  bankAccountNumber: '',
  performaInvoiceNoteRequests: '',
  performaInvoiceListRequest: '',
  performaInvoiceTermAndConditionstRequests: '',
  vatPercentage: '',
  status: '',
  accountNumberId: '',
  performaInvoiceAccessoryListRequest: '',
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

const CreateProforma = ({ ...props }) => {
  const [viewMode, setViewMode] = useState('new')
  const [selectedProforma, setselectedProforma] = useState<any>(
    props.selectedProforma
  )
  const [pageSize, setPageSize] = useState(10)
  const [pageNumber, setPageNumber] = useState(5)
  const { classes, cx } = useStyles({})
  const { className } = props
  const [isLoading, setIsLoading] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [resetKey, setResetKey] = React.useState(0)
  const [request, setRequest] = useState<CollectionQuery>({
    pageNumber: 1,
    pageSize: 5,
    filters: [],
  })
  // fetch items
  useEffect(() => {
    props.fetchItem()
  }, [])

  const itemOptions = props.itemnamestate.map((item: any) => ({
    id: item.id,
    name: item.name,
  }))
  // fetch stock card items based on itemid from itemOptions
  useEffect(() => {
    props.fetchAllBincard()
  }, [])
  const stockOptions = props.bincardlistnamestate.map((item: any) => ({
    id: item.id,
    name: item.name,
    itemId: item.itemId,
    initialUnitPrice: item.initialUnitPrice,
  }))

  // Get Acceessory Items
  const [accessoryItemOptions, setAccessoryItemOptions] = useState([])
  useEffect(() => {
    const getAccessoryItemOption = (url: string = appUrl + 'Items') => {
      axios
        .create({
          headers: {
            Authorization: `Bearer ${userService.token}`,
          },
        })
        .get(url + `/get-items-accessory-item`)
        .then((rowdata) => setAccessoryItemOptions(rowdata.data))
        .catch((err) => console.log(err))
      return
    }
    getAccessoryItemOption()
  }, [])
  const accessoryItem = accessoryItemOptions.map((item: any) => ({
    id: item.id,
    name: item.name,
  }))

  // fetch Notes
  useEffect(() => {
    props.fetchAllNotes()
  }, [])
  const noteOptions = props.performanotenamestate.map((item: any) => ({
    id: item.id,
    name: item.note,
  }))

  // fetch terms
  const onFetchAllSuccess = () => {
    setIsLoading(false)
  }

  const onFetchAllError = () => {
    setIsLoading(false)
  }

  useEffect(() => {
    setIsLoading(true)
    props.fetchAllTerms(onFetchAllSuccess, onFetchAllError, request)
  }, [request])
  const termOptions = props.termandconditionstate.map((item: any) => ({
    id: item.id,
    term: item.term,
    condition: item.condition,
  }))

  const [inputFields, setInputFields] = useState([
    {
      itemId: '',
      quantity: '',
      unitPrice: '',
      performaInvoiceAccessoryListRequest: [
        {
          accessoryId: '',
        },
      ],
    },
  ])
  const [inputFieldsTerm, setInputFieldsTerm] = useState([
    {
      termandConditionId: '',
    },
  ])
  const [inputFieldsNote, setInputFieldsNote] = useState([
    {
      performaNoteId: '',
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

  // const onHandleChangeInput = (index: number, event: any, name?: any) => {
  //   let values = [...inputFields]
  //   const field: 'itemId' | 'quantity' | 'unitPrice' = name
  //   const value = event.target.value

  // if (name == 'quantity') {
  //   if (value === '' || numberRegExp.test(value)) {
  //     values[index][field] = value
  //     setInputFields(values)
  //   } else {
  //     onValidInputError()
  //   }
  // } else if (name == 'unitPrice') {
  //   if (value === '' || numberRegExp.test(value)) {
  //     values[index][field] = value
  //     setInputFields(values)
  //   } else {
  //     onValidInputError()
  //   }
  // } else {
  //   values[index][field] = event.target.value
  //   setInputFields(values)
  // }
  // }

  // Handle changes for items & accessories
  const onHandleChangeInput = (
    index: number,
    event: any,
    name: 'itemId' | 'quantity' | 'unitPrice' | 'accessoryId',
    accessoryIndex?: number
  ) => {
    const value = event.target.value

    setInputFields((prevFields) =>
      prevFields.map((field, i) => {
        if (i !== index) return field // Keep other items unchanged

        // Validation for quantity & unitPrice
        if (name === 'quantity' || name === 'unitPrice') {
          if (value === '' || numberRegExp.test(value)) {
            return { ...field, [name]: value } // Update only if valid
          } else {
            onValidInputError()
            return field // Keep previous value if invalid
          }
        }

        // Validation for accessoryId
        if (name === 'accessoryId' && accessoryIndex !== undefined) {
          return {
            ...field,
            performaInvoiceAccessoryListRequest:
              field.performaInvoiceAccessoryListRequest.map((acc, accIdx) =>
                accIdx === accessoryIndex ? { ...acc, accessoryId: value } : acc
              ),
          }
        }

        // Default case for other fields (e.g., itemId)
        return { ...field, [name]: value }
      })
    )
  }

  const onHandleAddInput = (index: number) => {
    if (index < 0 || index >= inputFields.length) {
      console.error('Invalid index passed to onHandleAddInput')
      return
    }
    if (inputFields[index].itemId == '' || inputFields[index].quantity == '') {
      onValidListError()
      return
    }

    setInputFields((prevFields) => [
      ...prevFields,
      {
        itemId: '',
        quantity: '',
        unitPrice: '',
        performaInvoiceAccessoryListRequest: [{ accessoryId: '' }],
      },
    ])
  }

  const onHandleRemoveInput = (index: number) => {
    const fields = [...inputFields]
    fields.splice(index, 1)
    setInputFields(fields)
  }
  const onHandleAddInput4 = (index: number) => {
    const values = [...inputFields]
    values[index].performaInvoiceAccessoryListRequest.push({
      accessoryId: '',
    })
    setInputFields(values)
  }

  const onHandleRemoveInput4 = (index: number, accessoryIndex: any) => {
    const values = [...inputFields]
    if (values[index].performaInvoiceAccessoryListRequest.length > 1) {
      values[index].performaInvoiceAccessoryListRequest.splice(
        accessoryIndex,
        1
      )
      setInputFields(values)
    }
  }

  const onValidProformaListError = () => {
    setNotify({
      isOpen: true,
      message:
        'Failure Alert:- You have to insert Proforma List to Proforma Invoice !',
      type: 'error',
    })
    setTimeout(() => {
      setIsSubmitting(false)
    }, 2000)
  }

  const onHandleChangeInput2 = (index: number, event: any, name?: any) => {
    let values = [...inputFieldsTerm]
    const field: 'termandConditionId' = name
    values[index][field] = event.target.value
    setInputFieldsTerm(values)
  }
  const onHandleAddInput2 = (index: any) => {
    if (inputFieldsTerm[index].termandConditionId == '') {
      onValidListError()
    } else {
      setInputFieldsTerm([
        ...inputFieldsTerm,
        {
          termandConditionId: '',
        },
      ])
    }
  }
  const onHandleRemoveInput2 = (index: number) => {
    const fields = [...inputFieldsTerm]
    fields.splice(index, 1)
    setInputFieldsTerm(fields)
  }
  const onValidTermListError = () => {
    setNotify({
      isOpen: true,
      message: 'Failure Alert:- You have to insert Term and Condition !',
      type: 'error',
    })
    setTimeout(() => {
      setIsSubmitting(false)
    }, 2000)
  }
  // fetch client
  useEffect(() => {
    props.fetchClient()
  }, [])
  const clientOptions = props.clientnamestate.map((item: any) => ({
    id: item.id,
    name: item.name,
  }))

  const getSelectedClient = (value: string) =>
    clientOptions.find((option: { name: string }) => option.name === value)

  // start fetch account number
  useEffect(() => {
    props.fetchAccount()
  }, [])
  const accountNumOptions = props.accountnumnamestate.map((item: any) => ({
    id: item.id,
    name: item.bankAccountNumber,
  }))

  const getSelecteAccountNum = (value: string) =>
    accountNumOptions.find((option: { name: string }) => option.name === value)
  // end fetch account number

  const onHandleChangeInput3 = (index: number, event: any, name?: any) => {
    let values = [...inputFieldsNote]
    const field: 'performaNoteId' = name
    values[index][field] = event.target.value
    setInputFieldsNote(values)
  }
  const onHandleAddInput3 = (index: any) => {
    if (inputFieldsNote[index].performaNoteId == '') {
      onValidListError()
    } else {
      setInputFieldsNote([
        ...inputFieldsNote,
        {
          performaNoteId: '',
        },
      ])
    }
  }
  const onHandleRemoveInput3 = (index: number) => {
    const fields = [...inputFieldsNote]
    fields.splice(index, 1)
    setInputFieldsNote(fields)
  }
  const onValidNoteListError = () => {
    setNotify({
      isOpen: true,
      message: 'Failure Alert:- You have to insert Note !',
      type: 'error',
    })
    setTimeout(() => {
      setIsSubmitting(false)
    }, 2000)
  }

  useEffect(() => {
    setViewMode(props.viewMode)
    setselectedProforma(props.selectedProforma)
    if (props.viewMode === 'new') {
      formik.resetForm({
        values: initialFieldValues,
      })
    }
  }, [props.viewMode, props.selectedProforma])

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
      setIsSubmitting(false)
    }, 2000)
  }

  const onCreateSuccess = () => {
    setNotify({
      isOpen: true,
      message: 'Success Alert:- Proforma Invoice is Created Successfully !',
      type: 'primary',
    })
    setTimeout(() => {
      setIsSubmitting(false)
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
      setIsSubmitting(false)
    }, 2000)
  }
  const validationSchema = Yup.object().shape({
    clientId: Yup.string().required('Client is required !'),
    accountNumberId: Yup.string().required('Account Number is required !'),
    address: Yup.string().required('Address is required !'),
    // vatPercentage: Yup.string()
    //   .required('VAT Percentage  is required !')
    //   .matches(numberRegExp, 'Please Insert The Correct Input '),
  })

  const formik = useFormik({
    initialValues: initialFieldValues,
    onSubmit: (values) => {
      setIsSubmitting(true)
      let isAllProformaListValid = true
      let isAllTermListValid = true
      let isAllNoteListValid = true
      for (let index = 0; index < inputFields.length; index++) {
        if (
          inputFields[index].itemId == '' ||
          inputFields[index].quantity == ''
        ) {
          isAllProformaListValid = false
        }
      }
      for (let index = 0; index < inputFieldsTerm.length; index++) {
        if (inputFieldsTerm[index].termandConditionId == '') {
          isAllTermListValid = false
        }
      }
      for (let index = 0; index < inputFieldsNote.length; index++) {
        if (inputFieldsNote[index].performaNoteId == '') {
          isAllNoteListValid = false
        }
      }
      if (isAllProformaListValid == false) {
        onValidProformaListError()
      } else {
        if (isAllTermListValid == false) {
          onValidTermListError()
        } else {
          if (isAllNoteListValid == false) {
            onValidNoteListError()
          } else {
            values.performaInvoiceListRequest = inputFields
            values.vatPercentage = 15
            values.performaInvoiceTermAndConditionstRequests = inputFieldsTerm
            values.performaInvoiceNoteRequests = inputFieldsNote
            props.createProforma(values, onCreateSuccess, onCreateError)
          }
        }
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
        title={
          viewMode == 'new'
            ? 'Create Proforma Invoice'
            : 'Update Proforma Invoice'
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
                      name="clientId"
                      label="Client"
                      value={formik.values.clientName || null}
                      onChange={(value: string) => {
                        const selectedOption = getSelectedClient(value)
                        formik.setFieldValue(
                          'clientId',
                          selectedOption?.id || ''
                        )
                        formik.setFieldValue(
                          'clientName',
                          selectedOption?.name || ''
                        )
                      }}
                      error={
                        formik.touched.clientId && formik.errors.clientId
                          ? formik.errors.clientId
                          : null
                      }
                      options={clientOptions}
                    />
                  </Col>

                  <Col xs={24} sm={12} md={12} lg={8}>
                    <Controls.AutocompleteComponent
                      key={resetKey}
                      name="accountNumberId"
                      label="Account Number"
                      value={formik.values.bankAccountNumber || null}
                      onChange={(value: string) => {
                        const selectedOption = getSelecteAccountNum(value)
                        formik.setFieldValue(
                          'accountNumberId',
                          selectedOption?.id || ''
                        )
                        formik.setFieldValue(
                          'bankAccountNumber',
                          selectedOption?.name || ''
                        )
                      }}
                      error={
                        formik.touched.accountNumberId &&
                        formik.errors.accountNumberId
                          ? formik.errors.accountNumberId
                          : null
                      }
                      options={accountNumOptions}
                    />
                  </Col>

                  <Controls.Input
                    variant="outlined"
                    label="Address"
                    {...formik.getFieldProps('address')}
                    error={
                      formik.touched.address && formik.errors.address
                        ? formik.errors.address
                        : ''
                    }
                  ></Controls.Input>
                </Row>
              </Grid>
            </Grid>
            <Grid item xs={12}>
              <Card title={'Add List of Items'}>
                {inputFields.map((inputField, index) => (
                  <div
                    key={index}
                    style={{
                      marginBottom: '20px',
                      padding: '10px',
                      border: '1px solid #ccc',
                      borderRadius: '8px',
                    }}
                  >
                    {/* Item Selection */}
                    <div
                      style={{
                        display: 'flex',
                        gap: '10px',
                        alignItems: 'center',
                      }}
                    >
                      <Autocomplete
                        style={{ flex: 2 }}
                        options={itemOptions}
                        getOptionLabel={(option) => option.name || ''}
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
                            (item: { id: string }) =>
                              item.id === inputField.itemId
                          ) || null
                        }
                        onChange={(event, newValue) => {
                          if (newValue) {
                            // Find the corresponding stock item based on itemId
                            const selectedStock = stockOptions.find(
                              (stock: { itemId: string }) =>
                                stock.itemId === newValue.id
                            )

                            // Update itemId
                            onHandleChangeInput(
                              index,
                              {
                                target: { name: 'itemId', value: newValue.id },
                              },
                              'itemId'
                            )

                            // Set unitPrice from stockOptions if found, otherwise set it to 0
                            onHandleChangeInput(
                              index,
                              {
                                target: {
                                  name: 'unitPrice',
                                  value: selectedStock?.initialUnitPrice || '0',
                                },
                              },
                              'unitPrice'
                            )
                          }
                        }}
                        isOptionEqualToValue={(option, value) =>
                          option.id === value.id
                        }
                      />

                      <TextField
                        name="unitPrice"
                        label="Unit Price"
                        variant="outlined"
                        required
                        value={inputField.unitPrice}
                        style={{ flex: 1 }}
                        onChange={(event) =>
                          onHandleChangeInput(index, event, 'unitPrice')
                        }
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

                    {/* Accessory Selection */}
                    {inputField.performaInvoiceAccessoryListRequest.map(
                      (accessory, accessoryIndex) => (
                        <div
                          key={`accessory-${index}-${accessoryIndex}`}
                          style={{
                            display: 'flex',
                            gap: '50px',
                            alignItems: 'center',
                            marginTop: '10px',
                          }}
                        >
                          <Autocomplete
                            style={{ flex: 5 }}
                            options={accessoryItem}
                            getOptionLabel={(option) => option.name || ''}
                            renderInput={(params) => (
                              <TextField
                                {...params}
                                label="Accessory Item"
                                variant="outlined"
                                name="accessoryId"
                              />
                            )}
                            value={
                              accessoryItem.find(
                                (item) => item.id === accessory.accessoryId
                              ) || null
                            }
                            onChange={(event, newValue) => {
                              onHandleChangeInput(
                                index,
                                {
                                  target: {
                                    name: 'accessoryId',
                                    value: newValue?.id || '',
                                  },
                                },
                                'accessoryId',
                                accessoryIndex
                              )
                            }}
                            isOptionEqualToValue={(option, value) =>
                              option.id === value.id
                            }
                          />

                          <IconButton
                            disabled={
                              inputField.performaInvoiceAccessoryListRequest
                                .length < 2
                            }
                            onClick={() =>
                              onHandleRemoveInput4(index, accessoryIndex)
                            }
                          >
                            <RemoveIcon />
                          </IconButton>
                          <IconButton
                            disabled={
                              inputField.performaInvoiceAccessoryListRequest
                                .length > 11
                            }
                            onClick={() => onHandleAddInput4(index)}
                          >
                            <AddIcon />
                          </IconButton>
                        </div>
                      )
                    )}
                  </div>
                ))}
              </Card>
            </Grid>
            <Grid item xs={12}>
              <Card title={'Add List of Term and Conditions'}>
                {inputFieldsTerm.map((inputField, index) => {
                  return (
                    <div style={{ display: 'flex', gap: '10px' }}>
                      <Autocomplete
                        style={{ flex: 10 }} // Adjust this value to allocate more space
                        options={termOptions} // Array of item options
                        getOptionLabel={(option) =>
                          `${option.term}: ${option.condition}`
                        } // Specify what property to display
                        renderInput={(params) => (
                          <TextField
                            {...params}
                            label="Term and Condition"
                            variant="outlined"
                            name="termandConditionId"
                          />
                        )}
                        value={
                          termOptions.find(
                            (item: any) =>
                              item.id === inputField.termandConditionId
                          ) || null
                        } // Set selected value
                        onChange={(event, newValue) => {
                          onHandleChangeInput2(
                            index,
                            {
                              target: {
                                name: 'termandConditionId',
                                value: newValue?.id || '',
                              },
                            },
                            'termandConditionId'
                          )
                        }}
                        isOptionEqualToValue={(option, value) =>
                          option.id === value.id
                        } // Ensures matching options
                      />
                      <IconButton
                        disabled={inputFieldsTerm.length < 2}
                        onClick={() => onHandleRemoveInput2(index)}
                      >
                        <RemoveIcon />
                      </IconButton>
                      <IconButton
                        disabled={inputFieldsTerm.length > 11}
                        onClick={() => onHandleAddInput2(index)}
                      >
                        <AddIcon />
                      </IconButton>
                    </div>
                  )
                })}
              </Card>
            </Grid>
            <Grid item xs={12}>
              <Card title={'Add List of Notes'}>
                {inputFieldsNote.map((inputField, index) => {
                  return (
                    <>
                      <div
                        style={{
                          display: 'flex',
                          gap: '10px',
                          alignItems: 'center',
                        }}
                      >
                        <Autocomplete
                          style={{ flex: 10 }} // Adjust this value to allocate more space
                          options={noteOptions} // Array of item options
                          getOptionLabel={(option) => option.name || ''} // Specify what property to display
                          renderInput={(params) => (
                            <TextField
                              {...params}
                              label="Note"
                              variant="outlined"
                              name="performaNoteId"
                            />
                          )}
                          value={
                            noteOptions.find(
                              (item: any) =>
                                item.id === inputField.performaNoteId
                            ) || null
                          } // Set selected value
                          onChange={(event, newValue) => {
                            onHandleChangeInput3(
                              index,
                              {
                                target: {
                                  name: 'performaNoteId',
                                  value: newValue?.id || '',
                                },
                              },
                              'performaNoteId'
                            )
                          }}
                          isOptionEqualToValue={(option, value) =>
                            option.id === value.id
                          } // Ensures matching options
                        />
                      </div>
                      <IconButton
                        disabled={inputFieldsNote.length < 2}
                        onClick={() => onHandleRemoveInput3(index)}
                      >
                        <RemoveIcon />
                      </IconButton>
                      <IconButton
                        disabled={inputFieldsNote.length > 11}
                        onClick={() => onHandleAddInput3(index)}
                      >
                        <AddIcon />
                      </IconButton>
                    </>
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
              {viewMode === 'edit' && (
                <>
                  <Button
                    variant="contained"
                    color="primary"
                    type="submit"
                    className={classes.smMargin}
                    disabled={isSubmitting}
                  >
                    {isSubmitting ? 'Updating...' : 'Update'}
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
  performastate: state.PERFORMA_REDUCER.performastate,
  itemnamestate: state.ITEM_REDUCER.itemnamestate,
  bincardlistnamestate: state.BINCARD_REDUCER.bincardlistnamestate,

  accessoryitemstate: state.ITEM_REDUCER.accessoryitemstate,
  performanotenamestate: state.PERFORMA_NOTE_REDUCER.performanotenamestate,
  termandconditionstate: state.TERMANDCONDITION_REDUCER.termandconditionstate,
  clientnamestate: state.CLIENT_REDUCER.clientnamestate,
  accountnumnamestate: state.ACCOUNT_NUM_REDUCER.accountnumnamestate,
})

const mapActionsToProps = {
  createProforma: actionCreators.create,
  updateProforma: actionCreators.update,
  fetchItem: actionItem.fetchItem,
  fetchAccessoryItem: actionItem.fetchItem,
  fetchAllTerms: actionTerm.fetchAll,
  fetchClient: actionClient.fetchClient,
  fetchAllNotes: actionNote.fetchPerformaNotes,
  fetchAccount: actionAccount.fetchAccountNum,
  fetchAllBincard: actionBincard.fetchBINCARDList,
}

export default connect(
  mapStateToProps,
  mapActionsToProps
)(CreateProforma as any)
