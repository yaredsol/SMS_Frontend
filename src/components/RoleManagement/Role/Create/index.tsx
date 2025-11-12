import React, { useState, useEffect } from 'react'
import { Grid, FormControl, MenuItem, Button } from '@mui/material'
import { Input, Table } from 'antd'
import { Form } from '../../../../uicontrols/commonFormControls/Form'
import { makeStyles } from 'tss-react/mui'
import { connect } from 'react-redux'
import Controls from '../../../../uicontrols/commonFormControls/Controls'
import { useFormik } from 'formik'
import { Card } from 'antd'
import * as Yup from 'yup'
import Notification from '../../../../uicontrols/Notification'
import * as actionCreators from '../../../../state/actionCreators/roleActions'
import * as actionPermission from '../../../../state/actionCreators/permissionActions'
import { CloseCircleOutlined } from '@ant-design/icons'
import { CollectionQuery } from '../../../../shared/collection-query/collection.model'
interface CONTROL_STATE {
  roleName: string
  roleDescription: any
  permissionIds: any
}

const initialFieldValues: CONTROL_STATE = {
  roleName: '',
  roleDescription: '',
  permissionIds: '',
}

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

const CreateRole = ({ ...props }) => {
  const [viewMode, setViewMode] = useState('new')
  const [selectedRole, setselectedRole] = useState<any>(props.selectedRole)
  const { className } = props
  const [isLoading, setIsLoading] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const { classes, cx } = useStyles({})
  const [value, setValue] = useState<any>([])
  const [seelctedPermission, setSelectedPermission] = useState<any>([])
  const [pageSize, setPageSize] = useState(10)
  const [pageNumber, setPageNumber] = useState(10)
  const [request, setRequest] = useState<CollectionQuery>({
    pageNumber: 1,
    pageSize: 5,
    filters: [],
  })

  useEffect(() => {
    setViewMode(props.viewMode)
    setselectedRole(props.selectedRole)
    if (props.viewMode === 'new') {
      formik.resetForm({
        values: initialFieldValues,
      })
    }
  }, [props.viewMode, props.selectedRole])

  const onFetchAllSuccess = () => {
    setIsLoading(false)
  }

  const onFetchAllError = () => {
    setIsLoading(false)
  }

  useEffect(() => {
    setIsLoading(false)
    props.fetchPermission(onFetchAllSuccess, onFetchAllError, request)
  }, [request])

  const onSearch = (query: string) => {
    setRequest((prev) => {
      return { ...prev, search: query }
    })
  }

  const [notify, setNotify] = useState({
    isOpen: false,
    message: '',
    type: '',
  })

  const onCreateSuccess = () => {
    setNotify({
      isOpen: true,
      message: 'Success Alert:- Role is Created Successfully !',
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
    setTimeout(() => {
      setIsLoading(false)
    }, 2000)
  }
  const onUpdateSuccess = () => {
    setNotify({
      isOpen: true,
      message: 'Success Alert:- Role is Updated Successfully !',
      type: 'primary',
    })
    setTimeout(() => {
      setIsLoading(false)
      props.closeedit()
    }, 2000)
  }
  const onUpdateError = (action: any) => {
    setNotify({
      isOpen: true,
      message: action,
      type: 'error',
    })
    setTimeout(() => {
      setIsLoading(false)
    }, 2000)
  }

  const onValidError = () => {
    setNotify({
      isOpen: true,
      message: 'Please select at least one Permission !',
      type: 'error',
    })
  }

  const stringRegExp = /^[a-zA-Z-_ /]*$/
  const validationSchema = Yup.object().shape({
    roleName: Yup.string()
      .required('Role is required')
      .matches(stringRegExp, 'Please insert the correct input'),
  })

  const formik = useFormik({
    initialValues: selectedRole,
    onSubmit: (values) => {
      if (props.viewMode === 'new') {
        if (selectedRowKeys.length == 0) {
          onValidError()
        } else {
          setIsSubmitting(true)
          values.permissionIds = selectedRowKeys
          props.createRole(values, onCreateSuccess, onCreateError)
        }
      } else
        props.updateRole(
          selectedRole.id,
          values,
          onUpdateSuccess,
          onUpdateError
        )
    },
    validationSchema: validationSchema,
  })
  const dataSource: any[] = props.permissionnamestate
  const columnsList: any = [
    {
      title: 'Permission',
      key: 'permissionTitle',
      dataIndex: 'permissionTitle',
      sorter: (record1: any, record2: any, type: any) => {
        if (type === 'descend')
          return record1.permissionTitle > record2.permissionTitle
        return record1.permissionTitle < record2.permissionTitle
      },
    },
  ]

  const [selectedRowKeys, setSelectedRowKeys] = useState<any[]>([])
  const onSelectChange = (newSelectedRowKeys: any[], selectedRows: any[]) => {
    setSelectedRowKeys(newSelectedRowKeys)
  }
  const rowSelection = {
    selectedRowKeys,
    onChange: onSelectChange,
    selections: [Table.SELECTION_ALL, Table.SELECTION_NONE],
  }

  const onReset = () => {
    formik.resetForm({
      values: initialFieldValues,
    })
    setSelectedRowKeys([])
  }

  return (
    <div className="insidefrontcontainer">
      <Card
        title={viewMode == 'new' ? 'Create Role' : 'Update Role'}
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
            <Grid container spacing={3}>
              <Grid item xs={12}>
                <Card>
                  <Controls.Input
                    variant="outlined"
                    label="Role"
                    required
                    {...formik.getFieldProps('roleName')}
                    error={
                      formik.touched.roleName && formik.errors.roleName
                        ? formik.errors.roleName
                        : ''
                    }
                  ></Controls.Input>

                  <Controls.Input
                    variant="outlined"
                    label="Description"
                    multiline
                    {...formik.getFieldProps('roleDescription')}
                    error={
                      formik.touched.roleDescription &&
                      formik.errors.roleDescription
                        ? formik.errors.roleDescription
                        : ''
                    }
                  ></Controls.Input>
                </Card>
              </Grid>

              {viewMode == 'new' && (
                <Grid item xs={12}>
                  <Card>
                    <Grid container spacing={2}>
                      <Grid item xs={12}>
                        <div className="flex">
                          <div className="pull-right search">
                            <div className="search-container">
                              <div className="search">
                                <Input
                                  placeholder="input search text"
                                  addonAfter="search"
                                  onKeyUp={(event: any) =>
                                    onSearch(event.target.value)
                                  }
                                />
                              </div>
                            </div>
                          </div>
                        </div>
                      </Grid>
                      <Grid item xs={12}>
                        <Table
                          rowKey={(obj) => obj.id}
                          size="small"
                          dataSource={dataSource}
                          columns={columnsList}
                          pagination={{
                            pageSize: pageSize,
                            total: props.total,
                            onChange: (pageNumber, pageSize) => {
                              setPageNumber(pageNumber)
                              setPageSize(pageSize)
                            },
                            defaultPageSize: 10,
                          }}
                          rowSelection={rowSelection}
                        />
                      </Grid>
                    </Grid>
                  </Card>
                </Grid>
              )}
            </Grid>

            <Grid item xs={12} className="buttonholderform">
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
  rolestate: state.ROLE_REDUCER.rolestate,
  permissionnamestate: state.PERMISSION_REDUCER.permissionnamestate,
})

const mapActionsToProps = {
  createRole: actionCreators.create,
  updateRole: actionCreators.update,
  fetchPermission: actionPermission.fetchPermission,
}

export default connect(mapStateToProps, mapActionsToProps)(CreateRole as any)
