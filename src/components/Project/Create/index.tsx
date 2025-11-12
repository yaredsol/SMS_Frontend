import React, { useState, useEffect } from 'react'
import {
  Grid,
  Button,
  TextField,
  Autocomplete,
  IconButton,
} from '@mui/material'
import { Form } from '../../../uicontrols/commonFormControls/Form'
import { makeStyles } from 'tss-react/mui'
import { connect } from 'react-redux'
import Controls from '../../../uicontrols/commonFormControls/Controls'
import { Card, Col, Row, DatePicker, Upload, Button as ButtonAnt } from 'antd'
import { CloseCircleOutlined, UploadOutlined } from '@ant-design/icons'
import { useFormik } from 'formik'
import * as Yup from 'yup'
import Notification from '../../../uicontrols/Notification'
import * as actionCreators from '../../../state/actionCreators/projectAction'
import * as actionClient from '../../../state/actionCreators/clientAction'
import * as actionItem from '../../../state/actionCreators/itemAction'
import dayjs from 'dayjs'
import RemoveIcon from '@material-ui/icons/Remove'
import AddIcon from '@material-ui/icons/Add'
import { appUrl } from '../../../AppURI'
import axios from 'axios'
import * as actionBincard from '../../../state/actionCreators/binCardAction'
import { userService } from '../../../auth/user-services'
interface CONTROL_STATE {
  clientId: any
  name: string
  description: string
  amount: string
  file: any
  startDate: any
  endDate: any
  projectItemCreateRequestForLists: any
  projectItemAccessoryListRequest: any
}

const initialFieldValues: CONTROL_STATE = {
  clientId: '',
  name: '',
  description: '',
  amount: '',
  file: '',
  startDate: '',
  endDate: '',
  projectItemCreateRequestForLists: '',
  projectItemAccessoryListRequest: '',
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

const CreateProject = ({ ...props }) => {
  const [viewMode, setViewMode] = useState('new')
  const [selectedProject, setselectedProject] = useState<any>(
    props.selectedProject
  )
  const { classes, cx } = useStyles({})
  const { className } = props
  const [isLoading, setIsLoading] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [fileList, setFileList] = useState<any[]>([])
  const [validFileFormat, setValidFileFormat] = useState(false)
  const [fileRequired, setFileRequired] = useState(false)
  const [resetKey, setResetKey] = React.useState(0)

  const clientOptions = props.clientnamestate.map((item: any) => ({
    id: item.id,
    name: item.name,
  }))
  const getSelectedClient = (value: string) =>
    clientOptions.find((option: { name: string }) => option.name === value)

  const itemOptions = props.itemnamestate.map((item: any) => ({
    id: item.id,
    name: item.name,
  }))

  const [inputFields, setInputFields] = useState([
    {
      itemId: '',
      itemQuantity: '',
      price: '',
      projectItemAccessoryListRequest: [
        {
          accessoryId: '',
        },
      ],
    },
  ])
  // fetch stock card items based on itemid from itemOptions
  useEffect(() => {
    props.fetchAllBincard()
  }, [])
  const stockOptions = props.bincardlistnamestate.map((item: any) => ({
    id: item.id,
    name: item.name,
    itemId: item.itemId,
    initialprice: item.initialUnitPrice,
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
  // Handle changes for items & accessories
  const onHandleChangeInput = (
    index: number,
    event: any,
    name: 'itemId' | 'itemQuantity' | 'price' | 'accessoryId',
    accessoryIndex?: number
  ) => {
    const value = event.target.value

    setInputFields((prevFields) =>
      prevFields.map((field, i) => {
        if (i !== index) return field // Keep other items unchanged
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
        // Validation for quantity & unitPrice
        if (name === 'itemQuantity' || name === 'price') {
          if (value === '' || numberRegExp.test(value)) {
            return { ...field, [name]: value } // Update only if valid
          } else {
            onValidInputError()
            return field // Keep previous value if invalid
          }
        }

        // Validation for accessoryId
        if (name === 'accessoryId' && accessoryIndex !== undefined) {
          const currentAccessories = field.projectItemAccessoryListRequest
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
            projectItemAccessoryListRequest:
              field.projectItemAccessoryListRequest.map((acc, accIdx) =>
                accIdx === accessoryIndex ? { ...acc, accessoryId: value } : acc
              ),
          }
        }

        // Default case for other fields (e.g., itemId)
        return { ...field, [name]: value }
      })
    )
  }
  const onValidProjectRequestListError = () => {
    setNotify({
      isOpen: true,
      message:
        'Failure Alert:- You have to insert Project Request List to ProjectRequest  !',
      type: 'error',
    })
    setTimeout(() => {
      setIsSubmitting(false)
    }, 2000)
  }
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
  const onHandleAddInput = (index: any) => {
    if (
      inputFields[index].itemId == '' ||
      inputFields[index].itemQuantity == '' ||
      inputFields[index].price == ''
    ) {
      onValidListError()
    } else {
      setInputFields([
        ...inputFields,
        {
          itemId: '',
          itemQuantity: '',
          price: '',
          projectItemAccessoryListRequest: [{ accessoryId: '' }],
        },
      ])
    }
  }
  const onHandleRemoveInput = (index: number) => {
    const fields = [...inputFields]
    fields.splice(index, 1)
    setInputFields(fields)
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
  const onHandleAddInput4 = (index: number) => {
    const values = [...inputFields]
    values[index].projectItemAccessoryListRequest.push({
      accessoryId: '',
    })
    setInputFields(values)
  }
  const onHandleRemoveInput4 = (index: number, accessoryIndex: any) => {
    const values = [...inputFields]
    if (values[index].projectItemAccessoryListRequest.length > 1) {
      values[index].projectItemAccessoryListRequest.splice(accessoryIndex, 1)
      setInputFields(values)
    }
  }
  const onCreateSuccess = () => {
    setNotify({
      isOpen: true,
      message: 'Success Alert:- Project is Created Successfully !',
      type: 'primary',
    })
    setTimeout(() => {
      setIsSubmitting(false)
      props.closeedit()
    }, 2000)
  }
  const onValid = () => {
    if (fileList.length > 0) {
      setFileRequired(false)
    } else {
      setFileRequired(true)
    }
  }
  const numberRegExp = /^\d+(\.\d{0,2})?$/
  const validationSchema = Yup.object().shape({
    name: Yup.string().required('Project is required !'),
    clientId: Yup.string().required('Client is required !'),
    startDate: Yup.string().required('Start date is required !'),
    endDate: Yup.string().required('End date is required !'),
    amount: Yup.string()
      .required('Amount is required !')
      .matches(numberRegExp, 'Please Insert The Correct Input '),
  })

  const formik = useFormik({
    initialValues: selectedProject,
    onSubmit: (values) => {
      setIsSubmitting(true)
      let isAllProjectListValid = true
      for (let index = 0; index < inputFields.length; index++) {
        const element = inputFields[index]
        if (
          element.itemId == '' ||
          element.itemQuantity == '' ||
          element.price == ''
        ) {
          isAllProjectListValid = false
        }
      }
      if (isAllProjectListValid == false) {
        onValidProjectRequestListError()
      } else {
        if (fileList.length === 0) {
          // Set error states if any file is missing or required
          if (fileList.length === 0) {
            setFileRequired(true) // Main file required
            setIsSubmitting(false)
          } else {
            setFileRequired(false)
          }
        } else {
          setIsSubmitting(true) // Enable submitting if the file format is invalid
          setValidFileFormat(false) // Set validFileFormat to false if not valid
          values.projectItemCreateRequestForLists = inputFields

          const formData = new FormData()

          for (
            let i = 0;
            i < values.projectItemCreateRequestForLists.length;
            i++
          ) {
            formData.append(
              `projectItemCreateRequestForLists[${i}].itemId`,
              values.projectItemCreateRequestForLists[i].itemId
            )
            formData.append(
              `projectItemCreateRequestForLists[${i}].itemQuantity`,
              values.projectItemCreateRequestForLists[i].itemQuantity
            )
            formData.append(
              `projectItemCreateRequestForLists[${i}].price`,
              values.projectItemCreateRequestForLists[i].price
            )

            for (
              let j = 0;
              j <
              values.projectItemCreateRequestForLists[i]
                .projectItemAccessoryListRequest.length;
              j++
            ) {
              formData.append(
                `projectItemCreateRequestForLists[${i}].projectItemAccessoryListRequest[${j}].accessoryId`,
                values.projectItemCreateRequestForLists[i]
                  .projectItemAccessoryListRequest[j].accessoryId
              )
            }
          }

          fileList.forEach((file: any) => {
            formData.append('fileAttachement', file)
          })
          formData.append('clientId', values.clientId)
          formData.append('name', values.name)
          formData.append('description', values.description)
          formData.append('amount', values.amount)
          formData.append('startDate', values.startDate)
          formData.append('endDate', values.endDate)
          if (props.viewMode === 'new') {
            props.createProject(formData, onCreateSuccess, onCreateError)
          }
        }
      }
    },
    validationSchema: validationSchema,
  })
  useEffect(() => {
    setViewMode(props.viewMode)
    setselectedProject(props.selectedProject)
    if (props.viewMode === 'new') {
      formik.resetForm({
        values: initialFieldValues,
      })
    }
  }, [props.viewMode, props.selectedProject])

  useEffect(() => {
    props.fetchClient()
  }, [])
  useEffect(() => {
    props.fetchItem()
  }, [])
  const [notify, setNotify] = useState({
    isOpen: false,
    message: '',
    type: '',
  })

  const onReset = () => {
    formik.resetForm({
      values: initialFieldValues,
    })
    setFileRequired(false)
    setResetKey((prevKey) => prevKey + 1)
  }
  const ValidFile = () => {
    if (fileList.length > 0) {
      setFileRequired(false)
    } else {
      setFileRequired(true)
    }
  }

  const beforeUpload = (file: any): boolean => {
    setFileList([])
    if (file.type === 'application/pdf') {
      setFileList((prev) => {
        return [...prev, file]
      })
      setValidFileFormat(false)
      return false
    } else {
      setValidFileFormat(true)
      return true
    }
  }

  return (
    <div className="insidefrontcontainer">
      <Card
        title={'Create Project'}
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
                <Row gutter={[16, 16]} justify="start">
                  <Controls.Input
                    variant="outlined"
                    label="Project Name"
                    required
                    {...formik.getFieldProps('name')}
                    error={
                      formik.touched.name && formik.errors.name
                        ? formik.errors.name
                        : ''
                    }
                  ></Controls.Input>

                  <Col span={8}>
                    <Controls.AutocompleteComponent
                      key={resetKey}
                      name="clientId"
                      label="Client Name"
                      value={formik.values.clientName}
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
                  <Controls.Input
                    variant="outlined"
                    label="Amount"
                    multiline
                    {...formik.getFieldProps('amount')}
                    error={
                      formik.touched.amount && formik.errors.amount
                        ? formik.errors.amount
                        : ''
                    }
                  ></Controls.Input>
                </Row>
                <Row gutter={[16, 16]} justify="start">
                  <Col xs={24} sm={12} md={8}>
                    <DatePicker
                      format="YYYY-MM-DD"
                      required
                      placeholder="Start Date"
                      value={
                        formik.values.startDate
                          ? dayjs(formik.values.startDate, 'YYYY-MM-DD')
                          : null
                      }
                      onChange={(date) =>
                        formik.setFieldValue(
                          'startDate',
                          date ? date.format('YYYY-MM-DD') : ''
                        )
                      }
                      onBlur={formik.handleBlur}
                      style={{
                        width: '99%', // Full width for responsiveness
                        height: '52px',
                        margin: ' 7px 0px',
                      }}
                    />
                    {formik.touched.startDate && formik.errors.startDate && (
                      <div style={{ color: 'red' }}>
                        {typeof formik.errors.startDate === 'string'
                          ? formik.errors.startDate
                          : 'Invalid input'}
                      </div>
                    )}
                  </Col>
                  <Col xs={24} sm={12} md={8}>
                    <DatePicker
                      format="YYYY-MM-DD"
                      required
                      placeholder="End Date"
                      value={
                        formik.values.endDate
                          ? dayjs(formik.values.endDate, 'YYYY-MM-DD')
                          : null
                      }
                      onChange={(date) =>
                        formik.setFieldValue(
                          'endDate',
                          date ? date.format('YYYY-MM-DD') : ''
                        )
                      }
                      onBlur={formik.handleBlur}
                      style={{
                        width: '100%', // Full width for responsiveness
                        height: '52px',
                        margin: ' 7px 0px',
                      }}
                    />
                    {formik.touched.endDate && formik.errors.endDate && (
                      <div style={{ color: 'red' }}>
                        {typeof formik.errors.endDate === 'string'
                          ? formik.errors.endDate
                          : 'Invalid input'}
                      </div>
                    )}
                  </Col>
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
                  ></Controls.Input>
                </Row>
              </Grid>
            </Grid>
            <Grid>
              <Upload
                defaultFileList={[...fileList]}
                beforeUpload={beforeUpload}
                className="upload-list-inline"
                maxCount={1}
              >
                <ButtonAnt icon={<UploadOutlined translate={undefined} />}>
                  Project Agreements
                </ButtonAnt>
                <br />
                {fileRequired ? (
                  <span className="text-danger"> Project File is Required</span>
                ) : null}

                {validFileFormat ? (
                  <span className="text-danger">
                    Invalid file format, Only PDF format Allowed!
                  </span>
                ) : null}
              </Upload>
            </Grid>
            <br></br>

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

                            // Set price from stockOptions if found, otherwise set it to 0
                            onHandleChangeInput(
                              index,
                              {
                                target: {
                                  name: 'price',
                                  value: selectedStock?.initialprice || '0',
                                },
                              },
                              'price'
                            )
                          }
                        }}
                        isOptionEqualToValue={(option, value) =>
                          option.id === value.id
                        }
                      />
                      <TextField
                        name="price"
                        label="Unit Price"
                        variant="outlined"
                        required
                        value={inputField.price}
                        style={{ flex: 1 }}
                        onChange={(event) =>
                          onHandleChangeInput(index, event, 'price')
                        }
                      />

                      <TextField
                        name="quantity"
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

                    {/* Accessory Selection */}
                    {inputField.projectItemAccessoryListRequest.map(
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
                              inputField.projectItemAccessoryListRequest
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
                              inputField.projectItemAccessoryListRequest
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

            <Grid item xs={6} className="buttonholderform">
              {viewMode === 'new' && (
                <>
                  <Button
                    variant="contained"
                    color="primary"
                    type="submit"
                    className={classes.smMargin}
                    onClick={ValidFile}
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
  projectstate: state.PROJECT_REDUCER.projectstate,
  itemnamestate: state.ITEM_REDUCER.itemnamestate,
  clientnamestate: state.CLIENT_REDUCER.clientnamestate,
  bincardlistnamestate: state.BINCARD_REDUCER.bincardlistnamestate,
})

const mapActionsToProps = {
  createProject: actionCreators.create,
  fetchClient: actionClient.fetchClient,
  fetchItem: actionItem.fetchItem,
  fetchAllBincard: actionBincard.fetchBINCARDList,
}

export default connect(mapStateToProps, mapActionsToProps)(CreateProject as any)
