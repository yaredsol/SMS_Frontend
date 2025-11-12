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
import { Card, Col, DatePicker, Row } from 'antd'
import { CloseCircleOutlined } from '@ant-design/icons'
import { useFormik } from 'formik'
import * as Yup from 'yup'
import Notification from '../../../uicontrols/Notification'
import * as actionCreators from '../../../state/actionCreators/consignerRequestAction'
import * as actionBincard from '../../../state/actionCreators/binCardAction'
import * as actionConsigner from '../../../state/actionCreators/consignorAction'
import RemoveIcon from '@material-ui/icons/Remove'
import AddIcon from '@material-ui/icons/Add'
import dayjs from 'dayjs'
import axios from 'axios'
import { appUrl } from '../../../AppURI'
import { userService } from '../../../auth/user-services'

interface CONTROL_STATE {
  consignorId: any
  consignor: string
  date: any
  consignorRequestListRequests: any
  vatPercentage: any
}

const initialFieldValues: CONTROL_STATE = {
  consignorId: '',
  consignor: '',
  date: '',
  consignorRequestListRequests: '',
  vatPercentage: '',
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

const CreateConsignerRequest = ({ ...props }) => {
  const [viewMode, setViewMode] = useState('new')
  const [selectedConsignerRequest, setselectedConsignerRequest] = useState<any>(
    props.selectedConsignerRequest
  )
  const { classes, cx } = useStyles({})
  const { className } = props
  const [isLoading, setIsLoading] = useState(false)

  const [resetKey, setResetKey] = React.useState(0)
  const [isSubmitting, setIsSubmitting] = useState(false)

  const itemOptions = props.bincardlistnamestate.map((item: any) => ({
    id: item.id,
    name: item.name,
    itemId: item.itemId,
    initialUnitPrice: item.initialUnitPrice,
  }))
  // Fetch stock card items based on itemId from itemOptions
  useEffect(() => {
    props.fetchAllBincard()
  }, [])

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

  const [inputFields, setInputFields] = useState([
    {
      stockCardListId: '',
      itemQuantity: '',
      unitPrice: '',
      retailUnitPrice: '',
      consignorAccessoryListRequest: [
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

  const onHandleChangeInput = (
    index: number,
    event: { target: { value: string } },
    name:
      | 'stockCardListId'
      | 'itemQuantity'
      | 'unitPrice'
      | 'retailUnitPrice'
      | 'name'
      | 'accessoryId'
      | 'afterVatAccessory'
      | 'beforeVatAccessory'
      | 'quantityAccessory',
    accessoryIndex?: number
  ) => {
    const value = event.target.value

    setInputFields((prevFields) =>
      prevFields.map((field, i) => {
        if (i !== index) return field

        if (name === 'stockCardListId') {
          const existingstockCardListIds = prevFields
            .map((f, idx) => idx !== index && f.stockCardListId)
            .filter(Boolean)
          if (existingstockCardListIds.includes(value)) {
            setNotify({
              isOpen: true,
              message: 'This item is already selected!',
              type: 'error',
            })
            return field
          }
          return { ...field, stockCardListId: value }
        }

        if (
          name === 'itemQuantity' ||
          name === 'unitPrice' ||
          name == 'retailUnitPrice' ||
          name === 'afterVatAccessory' ||
          name === 'beforeVatAccessory' ||
          name === 'quantityAccessory'
        ) {
          if (value === '' || numberRegExp.test(value)) {
            if (accessoryIndex !== undefined) {
              // Update a specific accessory in the list
              return {
                ...field,
                consignorAccessoryListRequest:
                  field.consignorAccessoryListRequest.map(
                    (accessory, accIdx) =>
                      accIdx === accessoryIndex
                        ? { ...accessory, [name]: value }
                        : accessory
                  ),
              }
            }
            return { ...field, [name]: value }
          } else {
            onValidInputError()
            return field
          }
        }

        if (
          (name === 'accessoryId' || name === 'name') &&
          accessoryIndex !== undefined
        ) {
          const currentAccessories = field.consignorAccessoryListRequest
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
            consignorAccessoryListRequest:
              field.consignorAccessoryListRequest.map((accessory, accIdx) =>
                accIdx === accessoryIndex
                  ? { ...accessory, [name]: value }
                  : accessory
              ),
          }
        }

        return field
      })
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

  const onHandleAddInput = (index: any) => {
    if (
      inputFields[index].stockCardListId == '' ||
      inputFields[index].itemQuantity == '' ||
      inputFields[index].unitPrice == ''
    ) {
      onValidListError()
    } else {
      setInputFields([
        ...inputFields,
        {
          stockCardListId: '',
          itemQuantity: '',
          unitPrice: '',
          retailUnitPrice: '',
          consignorAccessoryListRequest: [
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
  }
  const onHandleRemoveInput = (index: number) => {
    const fields = [...inputFields]
    fields.splice(index, 1)
    setInputFields(fields)
  }

  const onValidConsignerRequestListError = () => {
    setNotify({
      isOpen: true,
      message:
        'Failure Alert:- You have to insert Consigner Request List to ConsignerRequest  !',
      type: 'error',
    })
    setTimeout(() => {
      setIsLoading(false)
    }, 2000)
  }
  const onHandleAddInput4 = (index: number): void => {
    const values = [...inputFields]
    const currentAccessories = values[index].consignorAccessoryListRequest

    const lastAccessory = currentAccessories[currentAccessories.length - 1]
    if (!lastAccessory.accessoryId) {
      setNotify({
        isOpen: true,
        message: 'Please select an accessory before adding another!',
        type: 'error',
      })
      return
    }

    values[index].consignorAccessoryListRequest.push({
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
    if (values[index].consignorAccessoryListRequest.length > 1) {
      values[index].consignorAccessoryListRequest.splice(accessoryIndex, 1)
      setInputFields(values)
    }
  }
  const consignerOptions = props.consignornamestate.map((item: any) => ({
    id: item.id,
    name: item.name,
  }))

  const getSelectedConsigner = (value: string) =>
    consignerOptions.find((option: { name: string }) => option.name === value)

  useEffect(() => {
    props.fetchConsigner()
  }, [])
  useEffect(() => {
    setViewMode(props.viewMode)
    setselectedConsignerRequest(props.selectedConsignerRequest)
    if (props.viewMode === 'new') {
      formik.resetForm({
        values: initialFieldValues,
      })
    }
  }, [props.viewMode, props.selectedConsignerRequest])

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
      message: 'Success Alert:- Consignor Request  is Created Successfully !',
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
      setIsSubmitting(false)
    }, 2000)
  }
  const validationSchema = Yup.object().shape({
    consignorId: Yup.string().required('Consignor is required !'),
    date: Yup.string().required('Date is required !'),
  })

  const formik = useFormik({
    initialValues: initialFieldValues,
    onSubmit: (values) => {
      setIsSubmitting(true)
      let isAllConsignerRequestListValid = true
      for (let index = 0; index < inputFields.length; index++) {
        if (
          inputFields[index].stockCardListId == '' ||
          inputFields[index].itemQuantity == '' ||
          inputFields[index].unitPrice == ''
        ) {
          isAllConsignerRequestListValid = false
        }
      }

      if (isAllConsignerRequestListValid == false) {
        onValidConsignerRequestListError()
        setIsSubmitting(false)
      } else {
        values.vatPercentage = 15
        values.consignorRequestListRequests = inputFields
        props.createConsignerRequest(values, onCreateSuccess, onCreateError)
      }
    },
    validationSchema: validationSchema,
  })

  return (
    <div className="insidefrontcontainer">
      <Card
        title={'Create Consignor Request '}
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
                      name="consignorId"
                      label="Consignor"
                      value={formik.values}
                      onChange={(value: string) => {
                        const selectedOption = getSelectedConsigner(value)
                        formik.setFieldValue(
                          'consignorId',
                          selectedOption?.id || ''
                        )
                      }}
                      error={
                        formik.touched.consignorId && formik.errors.consignorId
                          ? formik.errors.consignorId
                          : null
                      }
                      options={consignerOptions}
                    />
                  </Col>

                  <DatePicker
                    format="YYYY-MM-DD"
                    required
                    placeholder="Valid Date for Consignor Request "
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
                            name="stockCardListId"
                          />
                        )}
                        value={
                          itemOptions.find(
                            (item: any) =>
                              item.id === inputField.stockCardListId
                          ) || null
                        }
                        onChange={(event, newValue) => {
                          if (newValue) {
                            const selectedStock = itemOptions.find(
                              (stock: any) =>
                                stock.stockCardListId === newValue.id
                            )
                            onHandleChangeInput(
                              index,
                              { target: { value: newValue.id } },
                              'stockCardListId'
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
                            // Clear the stockCardListId and unitPrice when the field is cleared (X button or backspace)
                            onHandleChangeInput(
                              index,
                              { target: { value: '' } },
                              'stockCardListId'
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
                        name="retailUnitPrice"
                        label="Retail Unit Price"
                        style={{ flex: 1 }}
                        variant="outlined"
                        value={inputField.retailUnitPrice}
                        onChange={(event) =>
                          onHandleChangeInput(index, event, 'retailUnitPrice')
                        }
                      />
                      <TextField
                        name="itemQuantity"
                        label="Quantity"
                        variant="outlined"
                        required
                        value={inputField.itemQuantity}
                        style={{ flex: 1 }}
                        onChange={(event) =>
                          onHandleChangeInput(index, event, 'itemQuantity')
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

                    {inputField.consignorAccessoryListRequest.map(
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
                              inputFields[index].consignorAccessoryListRequest[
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
                              inputField.consignorAccessoryListRequest.length <
                              2
                            }
                            onClick={() =>
                              onHandleRemoveInput4(index, accessoryIndex)
                            }
                          >
                            <RemoveIcon />
                          </IconButton>
                          <IconButton
                            disabled={
                              inputField.consignorAccessoryListRequest.length >
                              11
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
  consignerrequeststate: state.CONSIGNER_REQUEST_REDUCER.consignerrequeststate,
  bincardlistnamestate: state.BINCARD_REDUCER.bincardlistnamestate,
  consignornamestate: state.CONSIGNOR_REDUCER.consignornamestate,
})

const mapActionsToProps = {
  createConsignerRequest: actionCreators.create,
  fetchAllBincard: actionBincard.fetchBINCARDList,
  fetchConsigner: actionConsigner.fetchConsignor,
}

export default connect(
  mapStateToProps,
  mapActionsToProps
)(CreateConsignerRequest as any)
