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
import * as actionCreators from '../../../state/actionCreators/projectRequestAction'
import * as actionBincard from '../../../state/actionCreators/binCardAction'
import * as actionProject from '../../../state/actionCreators/projectRequestAction'
import RemoveIcon from '@material-ui/icons/Remove'
import AddIcon from '@material-ui/icons/Add'
import dayjs from 'dayjs'
// project request
// project request
interface CONTROL_STATE {
  projectId: any // changed to consignor is
  projectName: string
  // accountNumber: string
  address: string
  projectItemListRequest: any // removed
  date: any
}
const initialFieldValues: CONTROL_STATE = {
  projectId: '',
  projectName: '',
  address: '',
  // accountNumber: '',
  projectItemListRequest: '',
  date: '',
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

const ProjectRequestRequest = ({ ...props }) => {
  const [viewMode, setViewMode] = useState('new')
  const [selectedProjectRequest, setselectedProjectRequest] = useState<any>(
    props.selectedProjectRequest
  )
  const { classes, cx } = useStyles({})
  const { className } = props
  const [isLoading, setIsLoading] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [resetKey, setResetKey] = React.useState(0)
  const itemOptions = props.bincardlistnamestate.map((item: any) => ({
    id: item.id,
    name: item.name,
  }))

  const [inputFields, setInputFields] = useState([
    {
      stockCardListId: '',
      quantity: '',
      unitPrice: '',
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
    const field: 'stockCardListId' | 'quantity' | 'unitPrice' = name

    if (name == 'quantity') {
      if (!numberRegExp.test(event.target.value)) {
        onValidInputError()
      } else {
        values[index][field] = event.target.value
        setInputFields(values)
      }
    } else if (name == 'unitPrice') {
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
      inputFields[index].stockCardListId == '' ||
      inputFields[index].quantity == '' ||
      inputFields[index].unitPrice == ''
    ) {
      onValidListError()
    } else {
      setInputFields([
        ...inputFields,
        {
          stockCardListId: '',
          quantity: '',
          unitPrice: '',
        },
      ])
    }
  }
  const onHandleRemoveInput = (index: number) => {
    const fields = [...inputFields]
    fields.splice(index, 1)
    setInputFields(fields)
  }
  const onValidProjectRequestListError = () => {
    setNotify({
      isOpen: true,
      message:
        'Failure Alert:- You have to insert Project Request List to ProjectRequest  !',
      type: 'error',
    })
    setTimeout(() => {
      setIsLoading(false)
    }, 2000)
  }
  const projectOptions = props.projectnamestate.map((item: any) => ({
    id: item.id,
    name: item.name,
  }))

  const getSelectedProject = (value: string) =>
    projectOptions.find((option: { name: string }) => option.name === value)

  useEffect(() => {
    props.fetchAllBincard()
  }, [])
  useEffect(() => {
    props.fetchProject()
  }, [])
  useEffect(() => {
    setViewMode(props.viewMode)
    setselectedProjectRequest(props.selectedProjectRequest)
    if (props.viewMode === 'new') {
      formik.resetForm({
        values: initialFieldValues,
      })
    }
  }, [props.viewMode, props.selectedProjectRequest])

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
      message: 'Success Alert:- Project Request  is Created Successfully !',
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
    projectId: Yup.string().required('Project is required !'),
    address: Yup.string().required('Address is required !'),
    date: Yup.string().required('Date is required !'),
  })

  const formik = useFormik({
    initialValues: initialFieldValues,
    onSubmit: (values) => {
      setIsSubmitting(true)
      let isAllProjectRequestListValid = true

      for (let index = 0; index < inputFields.length; index++) {
        if (
          inputFields[index].stockCardListId == '' ||
          inputFields[index].quantity == '' ||
          inputFields[index].unitPrice == ''
        ) {
          isAllProjectRequestListValid = false
        }
      }

      if (isAllProjectRequestListValid == false) {
        onValidProjectRequestListError()
      } else {
        values.projectItemListRequest = inputFields
        props.createProjectRequest(values, onCreateSuccess, onCreateError)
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
            ? 'Create Project Request '
            : 'Update Project Request '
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
                      name="projectId"
                      label="Project"
                      value={formik.values.projectName || null}
                      onChange={(value: string) => {
                        const selectedOption = getSelectedProject(value)
                        formik.setFieldValue(
                          'projectId',
                          selectedOption?.id || ''
                        )
                        formik.setFieldValue(
                          'projectName',
                          selectedOption?.name || ''
                        )
                      }}
                      error={
                        formik.touched.projectId && formik.errors.projectId
                          ? formik.errors.projectId
                          : null
                      }
                      options={projectOptions}
                    />
                  </Col>
                  {/* <Controls.Input
                    variant="outlined"
                    label="Account Number"
                    {...formik.getFieldProps('accountNumber')}
                    error={
                      formik.touched.accountNumber &&
                      formik.errors.accountNumber
                        ? formik.errors.accountNumber
                        : ''
                    }
                  ></Controls.Input> */}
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
                <Row gutter={[16, 16]}>
                  <DatePicker
                    format="YYYY-MM-DD"
                    required
                    placeholder="Date of Project Request "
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
                {inputFields.map((inputField, index) => {
                  return (
                    <div style={{ display: 'flex', gap: '10px' }}>
                      <Autocomplete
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
                        variant="outlined"
                        required
                        value={inputField.quantity}
                        onChange={(event) =>
                          onHandleChangeInput(index, event, 'quantity')
                        }
                      />
                      <TextField
                        name="unitPrice"
                        label="Unit Price"
                        variant="outlined"
                        required
                        value={inputField.unitPrice}
                        onChange={(event) =>
                          onHandleChangeInput(index, event, 'unitPrice')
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
  projectrequeststate: state.PROJECT_REQUEST_REDUCER.projectrequeststate,
  bincardlistnamestate: state.BINCARD_REDUCER.bincardlistnamestate,
  projectnamestate: state.PROJECT_REDUCER.projectnamestate,
})

const mapActionsToProps = {
  createProjectRequest: actionCreators.create,
  updateProjectRequest: actionCreators.update,
  fetchAllBincard: actionBincard.fetchBINCARDList,
  fetchProject: actionProject.fetchProjectRequest,
}

export default connect(
  mapStateToProps,
  mapActionsToProps
)(ProjectRequestRequest as any)
