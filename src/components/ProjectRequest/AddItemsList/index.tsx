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
import * as actionCreators from '../../../state/actionCreators/projectRequestAction'
import * as actionBincard from '../../../state/actionCreators/binCardAction'

interface CONTROL_STATE {
  projectRequestId: any
  stockCardListId: any
  unitPrice: any
  retailUnitPrice: any
  quantity: any
}

const initialFieldValues: CONTROL_STATE = {
  projectRequestId: '',
  stockCardListId: '',
  unitPrice: '',
  retailUnitPrice: '',
  quantity: '',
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

const AddItemsList = ({ ...props }) => {
  const [viewModeList, setViewModeList] = useState('new')
  const [selectedProjectRequestList, setselectedProjectRequestList] =
    useState<any>(props.selectedProjectRequestList)
  const [selectedProjectRequest, setselectedProjectRequest] = useState<any>(
    props.selectedProjectRequest
  )
  const [resetKey, setResetKey] = React.useState(0)
  const { classes, cx } = useStyles({})
  const { className } = props
  const [isLoading, setIsLoading] = useState(false)
  const itemOptions = props.bincardlistnamestate.map((item: any) => ({
    id: item.id,
    name: item.name,
  }))

  const getSelectedItem = (value: string) =>
    itemOptions.find((option: { name: string }) => option.name === value)

  useEffect(() => {
    setViewModeList(props.viewModeList)
    setselectedProjectRequestList(props.selectedProjectRequestList)
    if (props.viewModeList === 'new') {
      formik.resetForm({
        values: initialFieldValues,
      })
    }
  }, [props.viewModeList, props.selectedProjectRequestList])

  const [notify, setNotify] = useState({
    isOpen: false,
    message: '',
    type: '',
  })

  const onUpdateSuccess = () => {
    setNotify({
      isOpen: true,
      message: 'Success Alert:- ProjectRequest is Updated successfully !',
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
  const onCreateSuccess = () => {
    setNotify({
      isOpen: true,
      message: 'Success Alert:- Item is Created Successfully !',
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
  const numberRegExp = /^\d+(\.\d{0,2})?$/
  const validationSchema = Yup.object().shape({
    quantity: Yup.string()
      .required('Quantity is required !')
      .matches(numberRegExp, 'Please Insert The Correct Input '),
    unitPrice: Yup.string()
      .required('Unit Price is required !')
      .matches(numberRegExp, 'Please Insert The Correct Input '),
  })
  useEffect(() => {
    props.fetchAllBincard()
  }, [])
  const formik = useFormik({
    initialValues: selectedProjectRequestList,
    onSubmit: (values) => {
      values.projectRequestId = selectedProjectRequest.id
      if (props.viewModeList === 'new') {
        props.addItemsList(values, onCreateSuccess, onCreateError)
      } else {
        props.updateProjectRequestItem(
          selectedProjectRequestList.id,
          values,
          onUpdateSuccess,
          onUpdateError
        )
      }
    },
    // validationSchema: validationSchema,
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
          viewModeList == 'new'
            ? 'Create Project Item List'
            : 'Update Project Item List'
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
            <Row>
              <Col xs={10}>
                {viewModeList == 'new' && (
                  <Controls.AutocompleteComponent
                    key={resetKey}
                    name="stockCardListId"
                    label="Item Description"
                    value={formik.values}
                    onChange={(value: string) => {
                      const selectedOption = getSelectedItem(value)
                      formik.setFieldValue(
                        'stockCardListId',
                        selectedOption?.id || ''
                      )
                      formik.setFieldValue(
                        'stockCardListId',
                        selectedOption?.name || ''
                      )
                    }}
                    error={
                      formik.touched.stockCardListId &&
                      formik.errors.stockCardListId
                        ? formik.errors.stockCardListId
                        : null
                    }
                    options={itemOptions}
                  />
                )}
              </Col>

              <Controls.Input
                variant="outlined"
                label="Quantity"
                {...formik.getFieldProps('quantity')}
                error={
                  formik.touched.quantity && formik.errors.quantity
                    ? formik.errors.quantity
                    : ''
                }
              ></Controls.Input>
              <Controls.Input
                variant="outlined"
                label="Unit Price"
                {...formik.getFieldProps('unitPrice')}
                error={
                  formik.touched.unitPrice && formik.errors.unitPrice
                    ? formik.errors.unitPrice
                    : ''
                }
              ></Controls.Input>
            </Row>

            <Grid item xs={6} className="buttonholderform">
              {viewModeList === 'new' && (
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
              {viewModeList === 'edit' && (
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
  projectrequestitemsstate:
    state.PROJECT_REQUEST_REDUCER.projectrequestitemsstate,
  bincardlistnamestate: state.BINCARD_REDUCER.bincardlistnamestate,
})

const mapActionsToProps = {
  addItemsList: actionCreators.createProjectRequestItem,
  updateProjectRequestItem: actionCreators.updateProjectRequestItem,
  fetchAllBincard: actionBincard.fetchBINCARDList,
}

export default connect(mapStateToProps, mapActionsToProps)(AddItemsList as any)
