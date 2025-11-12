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
import CircularProgress from '@mui/material/CircularProgress'

// Define interfaces for input fields
interface InputField {
  itemId: string
  quantity: string
  unitPrice: string
  performaInvoiceAccessoryListRequest: AccessoryField[]
}

interface AccessoryField {
  name: string
  accessoryId: string
  afterVatAccessory: string
  beforeVatAccessory: string
  quantityAccessory: string
}

interface InputFieldsTerm {
  termandConditionId: string
}

interface InputFieldsNote {
  performaNoteId: string
}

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

// CSS styles using makeStyles
const useStyles = makeStyles<any>()((theme) => ({
  root: {
    '& .MuiTextField-root ': {
      margin: theme.spacing(1),
      width: '40%',
    },
  },
  smMargin: {
    margin: theme.spacing(1),
  },
  divcontiner: {},
}))

const CreateProforma = ({ ...props }) => {
  const [viewMode, setViewMode] = useState<'new' | 'edit'>('new')
  const [selectedProforma, setselectedProforma] = useState<any>(
    props.selectedProforma
  )
  const [pageSize, setPageSize] = useState<number>(10)
  const [pageNumber, setPageNumber] = useState<number>(5)
  const { classes, cx } = useStyles({})
  const { className } = props
  const [isLoading, setIsLoading] = useState<boolean>(false)
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false)
  const [resetKey, setResetKey] = React.useState<number>(0)
  const [request, setRequest] = useState<CollectionQuery>({
    pageNumber: 1,
    pageSize: 5,
    filters: [],
  })

  // Fetch items
  useEffect(() => {
    props.fetchItem()
  }, [])

  const itemOptions = props.itemnamestate.map((item: any) => ({
    id: item.id,
    name: item.name,
  }))

  // Fetch stock card items based on itemId from itemOptions
  useEffect(() => {
    props.fetchAllBincard()
  }, [])
  const stockOptions = props.bincardlistnamestate.map((item: any) => ({
    id: item.id,
    name: item.name,
    itemId: item.itemId,
    initialUnitPrice: item.initialUnitPrice,
  }))

  // Get Accessory Items
  const [accessoryItemOptions, setAccessoryItemOptions] = useState<any[]>([])
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    const getAccessoryItemOption = async () => {
      try {
        const response = await axios.get(
          `${appUrl}Items/get-items-accessory-item`,
          {
            headers: { Authorization: `Bearer ${userService.token}` },
          }
        )
        setAccessoryItemOptions(response.data)
      } catch (error) {
        console.error('Error fetching accessory items:', error)
      }
    }

    getAccessoryItemOption()
  }, [])

  // Fetch Notes
  useEffect(() => {
    props.fetchAllNotes()
  }, [])
  const noteOptions = props.performanotenamestate.map((item: any) => ({
    id: item.id,
    name: item.note,
  }))

  // Fetch terms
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

  const [inputFields, setInputFields] = useState<InputField[]>([
    {
      itemId: '',
      quantity: '',
      unitPrice: '',
      performaInvoiceAccessoryListRequest: [
        {
          name: '',
          accessoryId: '',
          afterVatAccessory: '',
          beforeVatAccessory: '',
          quantityAccessory: '',
        },
      ],
    },
  ])
  const [inputFieldsTerm, setInputFieldsTerm] = useState<InputFieldsTerm[]>([
    { termandConditionId: '' },
  ])
  const [inputFieldsNote, setInputFieldsNote] = useState<InputFieldsNote[]>([
    { performaNoteId: '' },
  ])

  const onValidInputError = () => {
    setNotify({
      isOpen: true,
      message: 'Please use numbers only!',
      type: 'error',
    })
    setTimeout(() => {
      setIsLoading(false)
    }, 2000)
  }

  const numberRegExp = /^\d+(\.\d{0,2})?$/
  const onHandleChangeInput = (
    index: number,
    event: { target: { value: string } },
    name:
      | 'itemId'
      | 'quantity'
      | 'unitPrice'
      | 'name'
      | 'accessoryId'
      | 'afterVatAccessory'
      | 'beforeVatAccessory'
      | 'quantityAccessory',
    accessoryIndex?: number
  ) => {
    const value = event.target.value

    setInputFields(
      (prevFields) =>
        prevFields.map((field, i) => {
          if (i !== index) return field
          if (name === 'itemId') {
            const existingItemIds = prevFields
              .map((f, idx) => idx !== index && f.itemId)
              .filter(Boolean)
            if (existingItemIds.includes(value)) {
              setNotify({
                isOpen: true,
                message: 'This item is already selected!',
                type: 'error',
              })
              return field
            }
            return { ...field, itemId: value }
          }
          if (
            name === 'quantity' ||
            name === 'unitPrice' ||
            name === 'afterVatAccessory' ||
            name === 'beforeVatAccessory' ||
            name === 'quantityAccessory'
          ) {
            if (value === '' || numberRegExp.test(value)) {
              if (accessoryIndex !== undefined) {
                // Update a specific accessory in the list
                return {
                  ...field,
                  performaInvoiceAccessoryListRequest:
                    field.performaInvoiceAccessoryListRequest.map(
                      (accessory, accIdx) =>
                        accIdx === accessoryIndex
                          ? { ...accessory, [name]: value }
                          : accessory
                    ),
                }
              }
              // Update the field with valid input
              return { ...field, [name]: value }
            } else {
              // Handle invalid input
              onValidInputError()
              return field // Keep the previous value
            }
          }

          if (
            (name === 'accessoryId' || name === 'name') &&
            accessoryIndex !== undefined
          ) {
            const currentAccessories = field.performaInvoiceAccessoryListRequest
            const existingAccessoryIds = currentAccessories
              .map((acc, idx) => idx !== accessoryIndex && acc.accessoryId)
              .filter(Boolean)
            if (existingAccessoryIds.includes(value)) {
              setNotify({
                isOpen: true,
                message: 'This accessory is already added for this item!',
                type: 'error',
              })
              return field
            }
            return {
              ...field,
              performaInvoiceAccessoryListRequest:
                field.performaInvoiceAccessoryListRequest.map(
                  (accessory, accIdx) =>
                    accIdx === accessoryIndex
                      ? { ...accessory, [name]: value }
                      : accessory
                ),
            }
          }

          return { ...field, [name]: value }
        })

      // return updatedFields
    )
  }

  const handleAccessoryChange = (
    event: any,
    newValue: string | { id: string; name: string } | null,
    index: number,
    accessoryIndex: number
  ) => {
    if (typeof newValue === 'string') {
      // Ensure the manually typed value is saved in "name"
      onHandleChangeInput(
        index,
        { target: { value: newValue } },
        'name',
        accessoryIndex
      )

      // Also, clear accessoryId since this is a new entry
      onHandleChangeInput(
        index,
        { target: { value: '' } },
        'accessoryId',
        accessoryIndex
      )
    } else if (newValue) {
      // Selected an existing item from the list
      onHandleChangeInput(
        index,
        { target: { value: newValue.id } },
        'accessoryId',
        accessoryIndex
      )
      onHandleChangeInput(
        index,
        { target: { value: newValue.name } },
        'name',
        accessoryIndex
      )
    }
  }

  const onHandleAddInput = (index: number): void => {
    if (index < 0 || index >= inputFields.length) {
      console.error('Invalid index passed to onHandleAddInput')
      return
    }

    if (
      inputFields[index].itemId === '' ||
      inputFields[index].quantity === ''
    ) {
      onValidListError()
      return
    }

    setInputFields((prevFields) => [
      ...prevFields,
      {
        itemId: '',
        quantity: '',
        unitPrice: '',
        performaInvoiceAccessoryListRequest: [
          {
            name: '',
            accessoryId: '',
            afterVatAccessory: '',
            beforeVatAccessory: '',
            quantityAccessory: '',
          },
        ],
      },
    ])
  }

  const onHandleRemoveInput = (index: number): void => {
    const fields = [...inputFields]
    fields.splice(index, 1)
    setInputFields(fields)
  }

  const onHandleAddInput4 = (index: number): void => {
    const values = [...inputFields]
    const currentAccessories = values[index].performaInvoiceAccessoryListRequest

    const lastAccessory = currentAccessories[currentAccessories.length - 1]
    if (!lastAccessory.accessoryId) {
      setNotify({
        isOpen: true,
        message: 'Please select an accessory before adding another!',
        type: 'error',
      })
      return
    }

    values[index].performaInvoiceAccessoryListRequest.push({
      name: '',
      accessoryId: '',
      afterVatAccessory: '',
      beforeVatAccessory: '',
      quantityAccessory: '',
    })
    setInputFields(values)
  }

  const onHandleRemoveInput4 = (
    index: number,
    accessoryIndex: number
  ): void => {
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
        'Failure Alert:- You have to insert Proforma List to Proforma Invoice!',
      type: 'error',
    })
    setTimeout(() => {
      setIsSubmitting(false)
    }, 2000)
  }

  const onHandleChangeInput2 = (
    index: number,
    event: { target: { value: string } },
    name?: any
  ): void => {
    const values = [...inputFieldsTerm]
    const field: 'termandConditionId' = name
    const value = event.target.value

    const existingTermIds = values
      .map((term, idx) => idx !== index && term.termandConditionId)
      .filter(Boolean)
    if (existingTermIds.includes(value)) {
      setNotify({
        isOpen: true,
        message: 'This term and condition is already selected!',
        type: 'error',
      })
      return
    }

    values[index][field] = value
    setInputFieldsTerm(values)
  }

  const onHandleAddInput2 = (index: number): void => {
    if (index < 0 || index >= inputFieldsTerm.length) {
      console.error('Invalid index passed to onHandleAddInput2')
      return
    }

    if (inputFieldsTerm[index].termandConditionId === '') {
      onValidListError()
      return
    }

    setInputFieldsTerm((prevFields) => [
      ...prevFields,
      { termandConditionId: '' },
    ])
  }

  const onHandleRemoveInput2 = (index: number): void => {
    const fields = [...inputFieldsTerm]
    fields.splice(index, 1)
    setInputFieldsTerm(fields)
  }

  const onValidTermListError = () => {
    setNotify({
      isOpen: true,
      message: 'Failure Alert:- You have to insert Term and Condition!',
      type: 'error',
    })
    setTimeout(() => {
      setIsSubmitting(false)
    }, 2000)
  }

  // Fetch client
  useEffect(() => {
    props.fetchClient()
  }, [])
  const clientOptions = props.clientnamestate.map((item: any) => ({
    id: item.id,
    name: item.name,
  }))

  const getSelectedClient = (value: string) =>
    clientOptions.find((option: { name: string }) => option.name === value)

  // Fetch account number
  useEffect(() => {
    props.fetchAccount()
  }, [])
  const accountNumOptions = props.accountnumnamestate.map((item: any) => ({
    id: item.id,
    name: item.bankAccountNumber,
  }))

  const getSelecteAccountNum = (value: string) =>
    accountNumOptions.find((option: { name: string }) => option.name === value)

  const onHandleChangeInput3 = (
    index: number,
    event: { target: { value: string } },
    name?: any
  ): void => {
    const values = [...inputFieldsNote]
    const field: 'performaNoteId' = name
    const value = event.target.value

    const existingNoteIds = values
      .map((note, idx) => idx !== index && note.performaNoteId)
      .filter(Boolean)
    if (existingNoteIds.includes(value)) {
      setNotify({
        isOpen: true,
        message: 'This note is already selected!',
        type: 'error',
      })
      return
    }

    values[index][field] = value
    setInputFieldsNote(values)
  }

  const onHandleAddInput3 = (index: number): void => {
    if (index < 0 || index >= inputFieldsNote.length) {
      console.error('Invalid index passed to onHandleAddInput3')
      return
    }

    if (inputFieldsNote[index].performaNoteId === '') {
      onValidListError()
      return
    }

    setInputFieldsNote((prevFields) => [...prevFields, { performaNoteId: '' }])
  }

  const onHandleRemoveInput3 = (index: number): void => {
    const fields = [...inputFieldsNote]
    fields.splice(index, 1)
    setInputFieldsNote(fields)
  }

  const onValidNoteListError = () => {
    setNotify({
      isOpen: true,
      message: 'Failure Alert:- You have to insert Note!',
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
      message: 'Please insert all fields to add another!',
      type: 'error',
    })
    setTimeout(() => {
      setIsSubmitting(false)
    }, 2000)
  }

  const onCreateSuccess = () => {
    setNotify({
      isOpen: true,
      message: 'Success Alert:- Proforma Invoice is Created Successfully!',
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
    clientId: Yup.string().required('Client is required!'),
    accountNumberId: Yup.string().required('Account Number is required!'),
    address: Yup.string().required('Address is required!'),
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
          inputFields[index].itemId === '' ||
          inputFields[index].quantity === ''
        ) {
          isAllProformaListValid = false
        }
      }
      for (let index = 0; index < inputFieldsTerm.length; index++) {
        if (inputFieldsTerm[index].termandConditionId === '') {
          isAllTermListValid = false
        }
      }
      for (let index = 0; index < inputFieldsNote.length; index++) {
        if (inputFieldsNote[index].performaNoteId === '') {
          isAllNoteListValid = false
        }
      }
      if (!isAllProformaListValid) {
        onValidProformaListError()
      } else if (!isAllTermListValid) {
        onValidTermListError()
      } else if (!isAllNoteListValid) {
        onValidNoteListError()
      } else {
        values.performaInvoiceListRequest = inputFields
        values.vatPercentage = 15
        values.performaInvoiceTermAndConditionstRequests = inputFieldsTerm
        values.performaInvoiceNoteRequests = inputFieldsNote
        props.createProforma(values, onCreateSuccess, onCreateError)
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
          viewMode === 'new'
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
                  />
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
                      padding: '5px',
                      border: '1px solid #ccc',
                      borderRadius: '8px',
                    }}
                  >
                    <div
                      style={{
                        display: 'flex',
                        gap: '10px',
                        alignItems: 'center',
                      }}
                    >
                      <Autocomplete
                        style={{ flex: 5 }}
                        options={itemOptions}
                        getOptionLabel={(option) => option.name || ''}
                        freeSolo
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
                        }
                        onChange={(event, newValue) => {
                          if (newValue) {
                            const selectedStock = stockOptions.find(
                              (stock: any) => stock.itemId === newValue.id
                            )
                            onHandleChangeInput(
                              index,
                              { target: { value: newValue.id } },
                              'itemId'
                            )
                            onHandleChangeInput(
                              index,
                              {
                                target: {
                                  value: selectedStock?.initialUnitPrice || '0',
                                },
                              },
                              'unitPrice'
                            )
                          } else {
                            // Clear the itemId and unitPrice when the field is cleared (X button or backspace)
                            onHandleChangeInput(
                              index,
                              { target: { value: '' } },
                              'itemId'
                            )
                            onHandleChangeInput(
                              index,
                              { target: { value: '' } },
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

                    {inputField.performaInvoiceAccessoryListRequest.map(
                      (accessory, accessoryIndex) => (
                        <div
                          key={`accessory-${index}-${accessoryIndex}`}
                          style={{
                            display: 'flex',
                            gap: '10px',
                            alignItems: 'center',
                          }}
                        >
                          <Autocomplete
                            style={{ flex: 5 }}
                            options={accessoryItemOptions}
                            getOptionLabel={(option) =>
                              typeof option === 'string' ? option : option.name
                            }
                            freeSolo
                            renderInput={(params) => (
                              <TextField
                                {...params}
                                label="Accessory Item"
                                variant="outlined"
                                name="accessoryId"
                                disabled={loading}
                              />
                            )}
                            inputValue={
                              inputFields[index]
                                .performaInvoiceAccessoryListRequest[
                                accessoryIndex
                              ]?.name || ''
                            }
                            onInputChange={(event, newInputValue) => {
                              onHandleChangeInput(
                                index,
                                { target: { value: newInputValue } },
                                'name',
                                accessoryIndex
                              )
                            }}
                            value={
                              accessoryItemOptions.find(
                                (item) => item.id === accessory.accessoryId
                              ) ||
                              accessory.name ||
                              null
                            }
                            onChange={(event, newValue) =>
                              handleAccessoryChange(
                                event,
                                newValue,
                                index,
                                accessoryIndex
                              )
                            }
                            isOptionEqualToValue={(option, value) =>
                              option.id === value.id
                            }
                          />

                          <TextField
                            name="afterVatAccessory"
                            label="After Vat Price"
                            variant="outlined"
                            required
                            value={accessory.afterVatAccessory}
                            disabled={accessory.beforeVatAccessory !== ''} // Disable only if beforeVatAccessory has a value
                            style={{ flex: 1 }}
                            onChange={(event) =>
                              onHandleChangeInput(
                                index,
                                event,
                                'afterVatAccessory',
                                accessoryIndex
                              )
                            }
                          />

                          <TextField
                            name="beforeVatAccessory"
                            label="Before Vat Price"
                            variant="outlined"
                            required
                            value={accessory.beforeVatAccessory}
                            disabled={accessory.afterVatAccessory !== ''} // Disable only if afterVatAccessory has a value
                            style={{ flex: 1 }}
                            onChange={(event) =>
                              onHandleChangeInput(
                                index,
                                event,
                                'beforeVatAccessory',
                                accessoryIndex
                              )
                            }
                          />

                          <TextField
                            name="quantityAccessory"
                            label="Quantity"
                            variant="outlined"
                            required
                            value={accessory.quantityAccessory}
                            style={{ flex: 1 }}
                            onChange={(event) =>
                              onHandleChangeInput(
                                index,
                                event,
                                'quantityAccessory',
                                accessoryIndex
                              )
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
                {inputFieldsTerm.map((inputField, index) => (
                  <div style={{ display: 'flex', gap: '10px' }} key={index}>
                    <Autocomplete
                      style={{ flex: 10 }}
                      options={termOptions}
                      getOptionLabel={(option) =>
                        `${option.term}: ${option.condition}`
                      }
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
                      }
                      onChange={(event, newValue) => {
                        onHandleChangeInput2(
                          index,
                          { target: { value: newValue?.id || '' } },
                          'termandConditionId'
                        )
                      }}
                      isOptionEqualToValue={(option, value) =>
                        option.id === value.id
                      }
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
                ))}
              </Card>
            </Grid>
            <Grid item xs={12}>
              <Card title={'Add List of Notes'}>
                {inputFieldsNote.map((inputField, index) => (
                  <div key={index}>
                    <div
                      style={{
                        display: 'flex',
                        gap: '10px',
                        alignItems: 'center',
                      }}
                    >
                      <Autocomplete
                        style={{ flex: 10 }}
                        options={noteOptions}
                        getOptionLabel={(option) => option.name || ''}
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
                            (item: any) => item.id === inputField.performaNoteId
                          ) || null
                        }
                        onChange={(event, newValue) => {
                          onHandleChangeInput3(
                            index,
                            { target: { value: newValue?.id || '' } },
                            'performaNoteId'
                          )
                        }}
                        isOptionEqualToValue={(option, value) =>
                          option.id === value.id
                        }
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
                  </div>
                ))}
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
  itemstate: state.ITEM_REDUCER.itemstate,
  bincardlistnamestate: state.BINCARD_REDUCER.bincardlistnamestate,
  accessoryitemstate: state.ITEM_REDUCER.accessoryitemstate,
  performanotenamestate: state.PERFORMA_NOTE_REDUCER.performanotenamestate,
  termandconditionstate: state.TERMANDCONDITION_REDUCER.termandconditionstate,
  clientnamestate: state.CLIENT_REDUCER.clientnamestate,
  accountnumnamestate: state.ACCOUNT_NUM_REDUCER.accountnumnamestate,
})

const mapActionsToProps = {
  createItem: actionItem.create,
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
