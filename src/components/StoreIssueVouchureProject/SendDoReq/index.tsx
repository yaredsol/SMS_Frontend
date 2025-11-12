import React, { useState, useEffect } from 'react'
import {
  Grid,
  Button,
  Typography,
  FormControl,
  MenuItem,
  Paper,
} from '@mui/material'
import { makeStyles } from 'tss-react/mui'
import { connect } from 'react-redux'
import Notification from '../../../uicontrols/Notification'
import * as actionCreators from '../../../state/actionCreators/deliveryOrderAction'
import { Card, Col, List, Modal, Row } from 'antd'
import Controls from '../../../uicontrols/commonFormControls/Controls'
import * as Yup from 'yup'
import { useFormik } from 'formik'
import { Form } from '../../../uicontrols/commonFormControls/Form'
import * as actionUser from '../../../state/actionCreators/roleManagementActions'

interface CONTROL_STATE {
  receivedById: any
  storeIssueVoucherId: any
  isProjectRequest: any
  receivedByName: string
}

const initialFieldValues: CONTROL_STATE = {
  receivedById: '',
  receivedByName: '',
  storeIssueVoucherId: '',
  isProjectRequest: '',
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

const SendDORequest = ({ ...props }) => {
  const [isDisabled, setIsDisabled] = useState(false)
  const [selectedSIV, setselectedSIV] = useState<any>(props.selectedSIV)

  const { classes, cx } = useStyles({})

  const [notify, setNotify] = useState({
    isOpen: false,
    message: '',
    type: '',
  })
  // Get users
  useEffect(() => {
    props.fetchAllUser()
  }, [])
  const userOptions = Array.isArray(props.userState)
    ? props.userState.map((item: any) => ({
        id: item.id,
        name: item.fullName,
      }))
    : [] // Empty array in case userState is not an array

  const getSelectedUser = (value: string) =>
    userOptions.find((option: { name: string }) => option.name === value)

  const onCreateError = (action: any) => {
    setNotify({
      isOpen: true,
      message: action,
      type: 'error',
    })
    setTimeout(() => {
      setIsDisabled(false)
    }, 2000)
  }
  const onCreateSuccess = () => {
    setNotify({
      isOpen: true,
      message: 'Success Alert:- Delivery Order Request is send Successfully !',
      type: 'primary',
    })
    setTimeout(() => {
      setIsDisabled(false)
      window.location.reload()
    }, 2000)
  }
  const validationSchema = Yup.object().shape({
    receivedById: Yup.string().required('ReceivedBy is required !'),
  })

  const formik = useFormik({
    initialValues: initialFieldValues,
    onSubmit: (values) => {
      setIsDisabled(true)
      values.storeIssueVoucherId = selectedSIV.id
      values.isProjectRequest = true
      props.createDO(values, onCreateSuccess, onCreateError)
    },
    validationSchema: validationSchema,
  })

  return (
    <>
      <Modal
        title="Send DO Request"
        footer={null} // Hide default footer buttons
        width={600} // Adjust the width as needed
        visible={true}
        onCancel={props.closeedit}
      >
        <Card className="viewholder">
          <Form autoComplete="off" noValidate onSubmit={formik.handleSubmit}>
            <Row>
              <Controls.AutocompleteComponent
                name="receivedById"
                label="Received By"
                value={formik.values.receivedByName || ''}
                onChange={(value: string) => {
                  // Handle selection change by updating Formik's field value
                  const selectedOption = getSelectedUser(value)
                  formik.setFieldValue('receivedById', selectedOption?.id || '')
                }}
                error={
                  formik.touched.receivedById && formik.errors.receivedById
                    ? formik.errors.receivedById
                    : null
                }
                options={userOptions} // List of users for the autocomplete
                required // Mark the field as required
              />
            </Row>
            <Row>
              <div className="pull-right viewbut">
                <Button
                  variant="contained"
                  color="primary"
                  type="submit"
                  className={classes.smMargin}
                  disabled={isDisabled}
                >
                  {isDisabled ? 'sending...' : 'Send'}
                </Button>
              </div>
            </Row>
          </Form>
        </Card>
      </Modal>
      <Notification notify={notify} setNotify={setNotify} />
    </>
  )
}

const mapStateToProps = (state: any) => ({
  deliveryorderstate: state.DELIVERYORDER_REDUCER.deliveryorderstate,
  storeissuevocstate: state.STOREISSUEVOC_REDUCER.storeissuevocstate,
  userState: state.ROLE_MANAGEMENT_REDUCER.userState,
})

const mapActionsToProps = {
  createDO: actionCreators.create,
  fetchAllUser: actionUser.GetAll,
}

export default connect(mapStateToProps, mapActionsToProps)(SendDORequest as any)
