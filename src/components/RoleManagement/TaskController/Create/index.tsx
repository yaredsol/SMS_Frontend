import React, { useState, useEffect, useReducer } from 'react'
import { Grid, Button } from '@mui/material'
import { Checkbox, Col, Input, Row, Select } from 'antd'
import { Form } from '../../../../uicontrols/commonFormControls/Form'
import { makeStyles } from 'tss-react/mui'
import { connect } from 'react-redux'
import Controls from '../../../../uicontrols/commonFormControls/Controls'
import { useFormik } from 'formik'
import { Card } from 'antd'
import * as Yup from 'yup'
import Notification from '../../../../uicontrols/Notification'
import * as actionCreators from '../../../../state/actionCreators/taskControllerActions'
import * as actionAction from '../../../../state/actionCreators/taskAction_Actions'
import { CloseCircleOutlined } from '@ant-design/icons'

interface CONTROL_STATE {
  routingController: string
  displayController: string
  controllerDesciption: any
  actionIds: any
}

const initialFieldValues: CONTROL_STATE = {
  routingController: '',
  displayController: '',
  controllerDesciption: '',
  actionIds: '',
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

const CreateTaskController = ({ ...props }) => {
  const [viewMode, setViewMode] = useState('new')
  const [selectedTaskController, setselectedTaskController] = useState<any>(
    props.selectedTaskController
  )
  const { classes, cx } = useStyles({})
  const { className } = props
  const action: any[] = props.taskactionnamestate
  const [selectedActionIds, setSelectedActionId] = useState<any>([])
  const { Option } = Select
  const [indeterminate, setIndeterminate] = useState(false)
  const [checkAll, setCheckAll] = useState(false)
  const CheckboxGroup = Checkbox.Group

  useEffect(() => {
    setViewMode(props.viewMode)
    setselectedTaskController(props.selectedTaskController)
    if (props.viewMode === 'new') {
      formik.resetForm({
        values: initialFieldValues,
      })
    }
  }, [props.viewMode, props.selectedTaskController])

  useEffect(() => {
    props.fetchTaskAction()
  }, [])

  const [notify, setNotify] = useState({
    isOpen: false,
    message: '',
    type: '',
  })
  const onCreateSuccess = () => {
    setNotify({
      isOpen: true,
      message: 'Success Alert:- Contorller has been successfully Created.',
      type: 'primary',
    })
    // setTimeout(() => {
    //   props.closeedit();
    // }, 2000);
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
      message: 'Success Alert:- Contorller has been successfully Updated!',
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

  const stringRegExp = /^[a-zA-Z_& ]*$/
  const spaceRegExp = /^[a-zA-Z]*$/
  const validationSchema = Yup.object().shape({
    routingController: Yup.string()
      .required('Route Controller is required')
      .matches(
        spaceRegExp,
        "Please insert the correct input. Don't Insert White Space"
      ),
    displayController: Yup.string()
      .required('Display Controller is required')
      .matches(stringRegExp, 'Please insert the correct input'),
  })

  const handleChange = (value: any) => {
    const result: any[] = value
    setSelectedActionId(result)
  }

  const actions: React.ReactNode[] = []
  action.map((item: any) => {
    return actions.push(<Option key={item.id}>{item.name}</Option>)
  })

  const onCheckAllChange = (e: any) => {
    const values = props.taskactionnamestate.map((record: any) => record.id)
    setSelectedActionId(e.target.checked == true ? values : [])
    setIndeterminate(false)
    setCheckAll(e.target.checked)
  }

  const formik = useFormik({
    initialValues: selectedTaskController,
    onSubmit: (values) => {
      if (props.viewMode === 'new') {
        values.actionIds = selectedActionIds
        props.createTaskController(values, onCreateSuccess, onCreateError)
      } else {
        props.updateTaskController(
          selectedTaskController.id,
          values,
          onUpdateSuccess,
          onUpdateError
        )
      }
    },
    validationSchema: validationSchema,
  })

  return (
    <div className="insidefrontcontainer">
      <Card
        title={viewMode === 'new' ? 'Create Controller' : 'Update Controller'}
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
                  label="Route Controller"
                  {...formik.getFieldProps('routingController')}
                  error={
                    formik.touched.routingController &&
                    formik.errors.routingController
                      ? formik.errors.routingController
                      : ''
                  }
                ></Controls.Input>

                <Controls.Input
                  variant="outlined"
                  label="Dispaly Controller"
                  {...formik.getFieldProps('displayController')}
                  error={
                    formik.touched.displayController &&
                    formik.errors.displayController
                      ? formik.errors.displayController
                      : ''
                  }
                ></Controls.Input>
              </Grid>

              <Grid item xs={12}>
                <Controls.Input
                  variant="outlined"
                  multiline
                  label="Description"
                  {...formik.getFieldProps('controllerDesciption')}
                  error={
                    formik.touched.controllerDesciption &&
                    formik.errors.controllerDesciption
                      ? formik.errors.controllerDesciption
                      : ''
                  }
                ></Controls.Input>

                {viewMode == 'new' && (
                  <Card
                    title="Controller Actons"
                    extra={
                      <Checkbox
                        indeterminate={indeterminate}
                        onChange={onCheckAllChange}
                        checked={checkAll}
                      >
                        Check all
                      </Checkbox>
                    }
                  >
                    <Card
                      style={{
                        maxHeight: 200,
                        overflow: 'auto',
                      }}
                    ></Card>
                  </Card>
                )}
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
  taskcontrollerstate: state.TASKCONTROLLER_REDUCER.taskcontrollerstate,
  taskactionnamestate: state.TASKACTION_REDUCER.taskactionnamestate,
})

const mapActionsToProps = {
  createTaskController: actionCreators.create,
  updateTaskController: actionCreators.update,
  fetchTaskAction: actionAction.fetchActionName,
}

export default connect(
  mapStateToProps,
  mapActionsToProps
)(CreateTaskController as any)
