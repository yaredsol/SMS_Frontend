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
import * as actionCreators from '../../../state/actionCreators/purchaseReqAction'
import { Card, Col, List, Row } from 'antd'
import Controls from '../../../uicontrols/commonFormControls/Controls'
import * as Yup from 'yup'
import { useFormik } from 'formik'
import { Form } from '../../../uicontrols/commonFormControls/Form'
import { appUrl } from '../../../AppURI'
import axios from 'axios'
import { userService } from '../../../auth/user-services'

interface CONTROL_STATE {
  mainPurchaseRequisitionId: any
  mergePurchaseRequisitionId: any
  mergePurchaseRequisition: any
}

const initialFieldValues: CONTROL_STATE = {
  mainPurchaseRequisitionId: '',
  mergePurchaseRequisitionId: '',
  mergePurchaseRequisition: '',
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

const MergePurchaseReq = ({ ...props }) => {
  const [viewMode, setViewMode] = useState('mergeRequest')
  const [isDisabled, setIsDisabled] = useState(false)
  const [selectedPurchaseReq, setselectedPurchaseReq] = useState<any>(
    props.selectedPurchaseReq
  )
  const [selectedRowKeys, setSelectedRowKeys] = useState<any>(
    props.selectedRowKeys
  )
  const { className } = props

  const { classes, cx } = useStyles({})

  const [notify, setNotify] = useState({
    isOpen: false,
    message: '',
    type: '',
  })
  // Get Items
  const [MergOptions, setMergOptions] = useState([])
  useEffect(() => {
    const getMergeOption = (url: string = appUrl + 'PurchaseRequisitions') => {
      axios
        .create({
          headers: {
            Authorization: `Bearer ${userService.token}`,
          },
        })
        .get(
          url + `/get-approved-purchaseRequisition?Id=${selectedPurchaseReq.id}`
        )
        .then((rowdata) => setMergOptions(rowdata.data))
        .catch((err) => console.log(err))
      return
    }
    getMergeOption()
  }, [])

  const mergeOptions = MergOptions.map((item: any) => ({
    id: item.id,
    name: item.name,
  }))

  const getSelectedMergPurchaseRequisition = (value: string) =>
    mergeOptions.find((option: { name: string }) => option.name === value)

  const onMergSuccess = () => {
    setNotify({
      isOpen: true,
      message: 'Success Alert:- Request is successfully merged !',
      type: 'primary',
    })
    setTimeout(() => {
      setIsDisabled(false)
      window.location.reload()
    }, 2000)
  }

  const onMergError = (action: any) => {
    setIsDisabled(false)
    setNotify({
      isOpen: true,
      message: action,
      type: 'error',
    })
  }
  const validationSchema = Yup.object().shape({
    mergePurchaseRequisitionId: Yup.string().required(
      'Merge purchase requisition is required !'
    ),
  })

  const formik = useFormik({
    initialValues: initialFieldValues,
    onSubmit: (values) => {
      setIsDisabled(true)
      values.mainPurchaseRequisitionId = selectedPurchaseReq.id
      props.mergRequest(values, onMergSuccess, onMergError)
    },
    validationSchema: validationSchema,
  })

  return (
    <div>
      <Grid item xs={12}>
        <Paper elevation={4} className="viewholder">
          <Card className="viewholder">
            <Form autoComplete="off" noValidate onSubmit={formik.handleSubmit}>
              <Grid>
                <Row gutter={[16, 16]}>
                  <Col xs={24} sm={12} md={12} lg={8}>
                    <Controls.AutocompleteComponent
                      name="mergePurchaseRequisitionId"
                      label="Merge Purchase Requisition"
                      value={formik.values.mergePurchaseRequisition}
                      onChange={(value: string) => {
                        const selectedOption =
                          getSelectedMergPurchaseRequisition(value)
                        formik.setFieldValue(
                          'mergePurchaseRequisitionId',
                          selectedOption?.id || ''
                        )
                        formik.setFieldValue('name', selectedOption?.name || '')
                      }}
                      error={
                        formik.touched.mergePurchaseRequisitionId &&
                        formik.errors.mergePurchaseRequisitionId
                          ? formik.errors.mergePurchaseRequisitionId
                          : null
                      }
                      options={mergeOptions}
                    />
                  </Col>
                </Row>
              </Grid>
              <Grid item xs={12} className="buttonholderform">
                <Button
                  variant="contained"
                  color="primary"
                  type="submit"
                  className={classes.smMargin}
                  disabled={isDisabled}
                >
                  {isDisabled ? 'Merging...' : 'Merg'}
                </Button>
                <Button
                  variant="contained"
                  color="error"
                  onClick={props.closeedit}
                >
                  Cancel
                </Button>
              </Grid>
            </Form>
          </Card>
        </Paper>
      </Grid>
      <Notification notify={notify} setNotify={setNotify} />
    </div>
  )
}

const mapStateToProps = (state: any) => ({
  purchasereqstate: state.PURCHASEREQ_REDUCER.purchasereqstate,
})

const mapActionsToProps = {
  mergRequest: actionCreators.mergRequest,
}

export default connect(
  mapStateToProps,
  mapActionsToProps
)(MergePurchaseReq as any)
