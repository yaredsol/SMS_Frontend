import React, { useState, useEffect } from 'react'
import { Grid, Button, TextField, IconButton } from '@mui/material'
import { Form } from '../../../uicontrols/commonFormControls/Form'
import { makeStyles } from 'tss-react/mui'
import { connect } from 'react-redux'
import { Card, Col, Row } from 'antd'
import { CloseCircleOutlined } from '@ant-design/icons'
import { useFormik } from 'formik'
import Notification from '../../../uicontrols/Notification'
import * as actionCreators from '../../../state/actionCreators/perfromaNoteAction'
import RemoveIcon from '@material-ui/icons/Remove'
import AddIcon from '@material-ui/icons/Add'

interface CONTROL_STATE {
  notesRequests: string
}

const initialFieldValues: CONTROL_STATE = {
  notesRequests: '',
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

const CreateNotes = ({ ...props }) => {
  const [viewMode, setViewMode] = useState('new')
  const [selectedNote, setselectedNote] = useState<any>(props.selectedNote)
  const { classes, cx } = useStyles({})
  const { className } = props
  const [isLoading, setIsLoading] = useState(false)
  const [resetKey, setResetKey] = React.useState(0)
  const [isSubmitting, setIsSubmitting] = useState(false)

  useEffect(() => {
    setViewMode(props.viewMode)
    setselectedNote(props.selectedNote)
    if (props.viewMode === 'new') {
      formik.resetForm({
        values: initialFieldValues,
      })
    }
  }, [props.viewMode, props.selectedNote])

  const [notify, setNotify] = useState({
    isOpen: false,
    message: '',
    type: '',
  })
  const onCreateSuccess = () => {
    setNotify({
      isOpen: true,
      message: 'Success Alert:- Notes is Created Successfully !',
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

  const [inputFieldsNotes, setinputFieldsNotes] = useState([
    {
      note: '',
    },
  ])

  const onHandleChangeInput2 = (index: number, event: any, name?: any) => {
    let values = [...inputFieldsNotes]
    const field: 'note' = name
    values[index][field] = event.target.value
    setinputFieldsNotes(values)
  }
  const onHandleAddInput2 = (index: any) => {
    if (inputFieldsNotes[index].note == '') {
      onValidListError()
    } else {
      setinputFieldsNotes([
        ...inputFieldsNotes,
        {
          note: '',
        },
      ])
    }
  }
  const onHandleRemoveInput2 = (index: number) => {
    const fields = [...inputFieldsNotes]
    fields.splice(index, 1)
    setinputFieldsNotes(fields)
  }
  const onValidNoteListError = () => {
    setNotify({
      isOpen: true,
      message: 'Failure Alert:- You have to insert Notes !',
      type: 'error',
    })
    setTimeout(() => {
      setIsSubmitting(false)
    }, 2000)
  }
  const formik = useFormik({
    initialValues: selectedNote,
    onSubmit: (values) => {
      setIsSubmitting(true)
      let isAllNoteListValid = true

      for (let index = 0; index < inputFieldsNotes.length; index++) {
        if (inputFieldsNotes[index].note == '') {
          isAllNoteListValid = false
        }
      }

      if (isAllNoteListValid == false) {
        onValidNoteListError()
        setIsSubmitting(false)
      } else {
        values.notesRequests = inputFieldsNotes
        props.createNote(values, onCreateSuccess, onCreateError)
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
        title={'Create Notes'}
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
              <Card title={'Add List of Notess'}>
                {inputFieldsNotes.map((inputField, index) => {
                  return (
                    <div style={{ display: 'flex', gap: '10px' }}>
                      <TextField
                        name="note"
                        label="Note"
                        variant="outlined"
                        multiline
                        required
                        value={inputField.note}
                        onChange={(event) =>
                          onHandleChangeInput2(index, event, 'note')
                        }
                      />

                      <IconButton
                        disabled={inputFieldsNotes.length < 2}
                        onClick={() => onHandleRemoveInput2(index)}
                      >
                        <RemoveIcon />
                      </IconButton>
                      <IconButton
                        disabled={inputFieldsNotes.length > 11}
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
  performanotestate: state.PERFORMA_NOTE_REDUCER.performanotestate,
})

const mapActionsToProps = {
  createNote: actionCreators.create,
}

export default connect(mapStateToProps, mapActionsToProps)(CreateNotes as any)
