import React, { useState, useEffect } from 'react'
import { Grid, Button, TextField, IconButton } from '@mui/material'
import { Form } from '../../../uicontrols/commonFormControls/Form'
import { makeStyles } from 'tss-react/mui'
import { connect } from 'react-redux'
import Controls from '../../../uicontrols/commonFormControls/Controls'
import { Card, Col, Row } from 'antd'
import { CloseCircleOutlined } from '@ant-design/icons'
import { useFormik } from 'formik'
import * as Yup from 'yup'
import Notification from '../../../uicontrols/Notification'
import * as actionCreators from '../../../state/actionCreators/termAndConditionAction'
import RemoveIcon from '@material-ui/icons/Remove'
import AddIcon from '@material-ui/icons/Add'

interface CONTROL_STATE {
  termAndConditionstRequests: string
}

const initialFieldValues: CONTROL_STATE = {
  termAndConditionstRequests: '',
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

const CreateTermandCondition = ({ ...props }) => {
  const [viewMode, setViewMode] = useState('new')
  const [selectedTermandCondition, setselectedTermandCondition] = useState<any>(
    props.selectedTermandCondition
  )
  const { classes, cx } = useStyles({})
  const { className } = props
  const [isLoading, setIsLoading] = useState(false)
  const [resetKey, setResetKey] = React.useState(0)
  const [isSubmitting, setIsSubmitting] = useState(false)

  useEffect(() => {
    setViewMode(props.viewMode)
    setselectedTermandCondition(props.selectedTermandCondition)
    if (props.viewMode === 'new') {
      formik.resetForm({
        values: initialFieldValues,
      })
    }
  }, [props.viewMode, props.selectedTermandCondition])

  const [notify, setNotify] = useState({
    isOpen: false,
    message: '',
    type: '',
  })
  const onCreateSuccess = () => {
    setNotify({
      isOpen: true,
      message: 'Success Alert:- Term and Condition is Created Successfully !',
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
  }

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

  const [inputFieldsTerm, setInputFieldsTerm] = useState([
    {
      term: '',
      condition: '',
    },
  ])

  const onHandleChangeInput2 = (index: number, event: any, name?: any) => {
    let values = [...inputFieldsTerm]
    const field: 'term' | 'condition' = name
    values[index][field] = event.target.value
    setInputFieldsTerm(values)
  }
  const onHandleAddInput2 = (index: any) => {
    if (
      inputFieldsTerm[index].term == '' ||
      inputFieldsTerm[index].condition == ''
    ) {
      onValidListError()
    } else {
      setInputFieldsTerm([
        ...inputFieldsTerm,
        {
          term: '',
          condition: '',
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
  const formik = useFormik({
    initialValues: selectedTermandCondition,
    onSubmit: (values) => {
      setIsSubmitting(true)
      let isAllTermListValid = true

      for (let index = 0; index < inputFieldsTerm.length; index++) {
        if (
          inputFieldsTerm[index].term == '' ||
          inputFieldsTerm[index].condition == ''
        ) {
          isAllTermListValid = false
        }
      }

      if (isAllTermListValid == false) {
        onValidTermListError()
        setIsSubmitting(false)
      } else {
        values.termAndConditionstRequests = inputFieldsTerm
        props.createTermandCondition(values, onCreateSuccess, onCreateError)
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
        title={'Create Term and Condition'}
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
            <Grid item xs={12}>
              <Card title={'Add List of Term and Conditions'}>
                {inputFieldsTerm.map((inputField, index) => {
                  return (
                    <div style={{ display: 'flex', gap: '10px' }}>
                      <TextField
                        name="term"
                        label="Term"
                        variant="outlined"
                        multiline
                        required
                        value={inputField.term}
                        onChange={(event) =>
                          onHandleChangeInput2(index, event, 'term')
                        }
                      />
                      <TextField
                        name="condition"
                        label="Condition"
                        variant="outlined"
                        multiline
                        required
                        value={inputField.condition}
                        onChange={(event) =>
                          onHandleChangeInput2(index, event, 'condition')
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
  termandconditionstate: state.TERMANDCONDITION_REDUCER.termandconditionstate,
})

const mapActionsToProps = {
  createTermandCondition: actionCreators.create,
  updateTermandCondition: actionCreators.update,
}

export default connect(
  mapStateToProps,
  mapActionsToProps
)(CreateTermandCondition as any)
