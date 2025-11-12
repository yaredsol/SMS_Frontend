import React, { useState, useEffect } from 'react'
import { Grid, Button } from '@mui/material'
import { Form } from '../../../../uicontrols/commonFormControls/Form'
import { makeStyles } from 'tss-react/mui'
import { connect } from 'react-redux'
import Controls from '../../../../uicontrols/commonFormControls/Controls'
import { Card } from 'antd'
import { CloseCircleOutlined } from '@ant-design/icons'
import { useFormik } from 'formik'
import * as Yup from 'yup'
import Notification from '../../../../uicontrols/Notification'
import * as actionCreators from '../../../../state/actionCreators/taskAction_Actions'

interface CONTROL_STATE {
  actionName: string
  actionDesciption: string
}

const initialFieldValues: CONTROL_STATE = {
  actionName: '',
  actionDesciption: '',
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

const CreateTaskAction = ({ ...props }) => {
  const [viewMode, setViewMode] = useState('new')
  const [selectedTaskAction, setselectedTaskAction] = useState<any>(
    props.selectedTaskAction
  )
  const { classes, cx } = useStyles({})
  const { className } = props

  useEffect(() => {
    setViewMode(props.viewMode)
    setselectedTaskAction(props.selectedTaskAction)
    if (props.viewMode === 'new') {
      formik.resetForm({
        values: initialFieldValues,
      })
    }
  }, [props.viewMode, props.selectedTaskAction])

  const [notify, setNotify] = useState({
    isOpen: false,
    message: '',
    type: '',
  })
  const onCreateSuccess = () => {
    setNotify({
      isOpen: true,
      message: 'Success Alert:- Action has been successfully Created.',
      type: 'primary',
    })
    setTimeout(() => {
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
  const onUpdateSuccess = () => {
    setNotify({
      isOpen: true,
      message: 'Success Alert:- Action has been successfully Updated!',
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

  const stringRegExp = /^[a-zA-Z-_ /]*$/
  const validationSchema = Yup.object().shape({
    actionName: Yup.string()
      .required('Action is required')
      .matches(stringRegExp, 'Please insert the correct input'),
  })

  const formik = useFormik({
    initialValues: selectedTaskAction,
    onSubmit: (values) => {
      if (props.viewMode === 'new')
        props.createTaskAction(values, onCreateSuccess, onCreateError)
      else
        props.updateTaskAction(
          selectedTaskAction.id,
          values,
          onUpdateSuccess,
          onUpdateError
        )
    },
    validationSchema: validationSchema,
  })

  return (
    <div className="insidefrontcontainer">
      <Card
        title={viewMode === 'new' ? 'Create Action' : 'Update Action'}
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
                <Controls.Input
                  variant="outlined"
                  label="Action"
                  {...formik.getFieldProps('actionName')}
                  error={
                    formik.touched.actionName && formik.errors.actionName
                      ? formik.errors.actionName
                      : ''
                  }
                ></Controls.Input>

                <Controls.Input
                  variant="outlined"
                  label="Description"
                  multiline
                  {...formik.getFieldProps('actionDesciption')}
                  error={
                    formik.touched.actionDesciption &&
                    formik.errors.actionDesciption
                      ? formik.errors.actionDesciption
                      : ''
                  }
                ></Controls.Input>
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
                    onClick={() => {
                      formik.resetForm({
                        values: initialFieldValues,
                      })
                    }}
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
                    onClick={() => {
                      formik.resetForm({
                        values: initialFieldValues,
                      })
                    }}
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
  taskactionstate: state.TASKACTION_REDUCER.taskactionstate,
})

const mapActionsToProps = {
  createTaskAction: actionCreators.create,
  updateTaskAction: actionCreators.update,
}

export default connect(
  mapStateToProps,
  mapActionsToProps
)(CreateTaskAction as any)
