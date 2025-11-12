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
import * as actionCreators from '../../../state/actionCreators/accountNumAction'

interface CONTROL_STATE {
  bankAccountNumber: any
}

const initialFieldValues: CONTROL_STATE = {
  bankAccountNumber: '',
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

const CreateAccountNum = ({ ...props }) => {
  const [viewMode, setViewMode] = useState('new')
  const [selectedAccountNumber, setselectedAccountNumber] = useState<any>(
    props.selectedAccountNumber
  )
  const { classes, cx } = useStyles({})
  const { className } = props
  const [isLoading, setIsLoading] = useState(false)
  const [resetKey, setResetKey] = React.useState(0)

  useEffect(() => {
    setViewMode(props.viewMode)
    setselectedAccountNumber(props.selectedAccountNumber)
    if (props.viewMode === 'new') {
      formik.resetForm({
        values: initialFieldValues,
      })
    }
  }, [props.viewMode, props.selectedAccountNumber])

  const [notify, setNotify] = useState({
    isOpen: false,
    message: '',
    type: '',
  })

  const onUpdateSuccess = () => {
    setNotify({
      isOpen: true,
      message: 'Success Alert:- Account Number is Updated successfully !',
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
      message: 'Success Alert:- Account Number is Created Successfully !',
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
  }
  const stringRegExp = /^[a-z-A-Z-\_\,-\/\&\ ]*$/
  const validationSchema = Yup.object().shape({
    bankAccountNumber: Yup.string().required('Bank Name is required !'),
  })

  const formik = useFormik({
    initialValues: selectedAccountNumber,
    onSubmit: (values) => {
      if (props.viewMode === 'new') {
        props.createAccountNumber(values, onCreateSuccess, onCreateError)
      } else {
        props.updateAccountNumber(
          selectedAccountNumber.id,
          values,
          onUpdateSuccess,
          onUpdateError
        )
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
            ? 'Create Bank Account  Number'
            : 'Update Bank Account Number'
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
                <Row>
                  <Controls.Input
                    variant="outlined"
                    label="Account Number"
                    helperText="Bank Account Number like 	CBE: 1000******34"
                    multiline
                    {...formik.getFieldProps('bankAccountNumber')}
                    error={
                      formik.touched.bankAccountNumber &&
                      formik.errors.bankAccountNumber
                        ? formik.errors.bankAccountNumber
                        : ''
                    }
                  ></Controls.Input>
                </Row>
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
  accountnumstate: state.ACCOUNT_NUM_REDUCER.accountnumstate,
})

const mapActionsToProps = {
  createAccountNumber: actionCreators.create,
  updateAccountNumber: actionCreators.update,
}

export default connect(
  mapStateToProps,
  mapActionsToProps
)(CreateAccountNum as any)
