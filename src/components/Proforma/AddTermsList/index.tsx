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
import * as actionCreators from '../../../state/actionCreators/performaAction'
import * as actionTerm from '../../../state/actionCreators/termAndConditionAction'
import { CollectionQuery } from '../../../shared/collection-query/collection.model'

interface CONTROL_STATE {
  termandConditionId: any
}

const initialFieldValues: CONTROL_STATE = {
  termandConditionId: '',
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

const AddTermsList = ({ ...props }) => {
  const [pageSize, setPageSize] = useState(10)
  const [pageNumber, setPageNumber] = useState(5)
  const [viewModeList, setViewModeList] = useState('newTerm')
  const [selectedProformaList, setselectedProformaList] = useState<any>(
    props.selectedProformaList
  )
  const [selectedProforma, setselectedProforma] = useState<any>(
    props.selectedProforma
  )
  const { classes, cx } = useStyles({})
  const { className } = props
  const [isLoading, setIsLoading] = useState(false)
  const [request, setRequest] = useState<CollectionQuery>({
    pageNumber: 1,
    pageSize: 5,
    filters: [],
  })
  useEffect(() => {
    setViewModeList(props.viewModeList)
    setselectedProformaList(props.selectedProformaList)
    if (props.viewModeList === 'newTerm') {
      formik.resetForm({
        values: initialFieldValues,
      })
    }
  }, [props.viewModeList, props.selectedProformaList])
  // fetch terms
  const onFetchAllSuccess = () => {
    setIsLoading(false)
  }

  const onFetchAllError = () => {
    setIsLoading(false)
  }

  useEffect(() => {
    setIsLoading(true)
    props.fetchAllTerms(onFetchAllSuccess, onFetchAllError, request)
  }, [request])

  const termOptions = props.termandconditionstate.map((item: any) => ({
    id: item.id,
    term: item.term,
    condition: item.condition,
    name: `${item.term}: ${item.condition}`, // Create a display string
  }))
  const getSelectedTerm = (value: string) =>
    termOptions.find((option: { name: string }) => option.name === value)

  const [notify, setNotify] = useState({
    isOpen: false,
    message: '',
    type: '',
  })

  const onUpdateSuccess = () => {
    setNotify({
      isOpen: true,
      message: 'Success Alert:- Proforma Term is Updated successfully !',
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
      message: 'Success Alert:- Proforma Term is Created Successfully !',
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
  const validationSchema = Yup.object().shape({
    term: Yup.string().required('Term is required !'),
    condition: Yup.string().required('Condition is required !'),
  })

  const formik = useFormik({
    initialValues: selectedProformaList,
    onSubmit: (values) => {
      values.performaInvoiceId = selectedProforma.id
      if (props.viewModeList === 'newTerm') {
        props.addTermsList(values, onCreateSuccess, onCreateError)
      } else {
        props.updatePerformaTerms(
          selectedProformaList.id,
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
  }
  return (
    <div className="insidefrontcontainer">
      <Card
        title={
          viewModeList == 'newTerm'
            ? 'Add Proforma Term and Condition List'
            : 'Update Proforma Term and Condition List'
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
            <Controls.AutocompleteComponent
              style={{ flex: 5 }}
              name="termandConditionId"
              label="Term and Condition"
              value={formik.values || null}
              onChange={(value: string) => {
                const selectedOption = getSelectedTerm(value)
                formik.setFieldValue(
                  'termandConditionId',
                  selectedOption?.id || ''
                )
              }}
              error={
                formik.touched.termandConditionId &&
                formik.errors.termandConditionId
                  ? formik.errors.termandConditionId
                  : null
              }
              options={termOptions}
            />

            <Grid item xs={6} className="buttonholderform">
              {viewModeList === 'newTerm' && (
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
              {viewModeList === 'editTerm' && (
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
  performatermsstate: state.PERFORMA_REDUCER.performatermsstate,
  termandconditionstate: state.TERMANDCONDITION_REDUCER.termandconditionstate,
})

const mapActionsToProps = {
  addTermsList: actionCreators.createPerformaTerms,
  updatePerformaTerms: actionCreators.updatePerformaTerms,
  fetchAllTerms: actionTerm.fetchAll,
}

export default connect(mapStateToProps, mapActionsToProps)(AddTermsList as any)
