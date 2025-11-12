import React, { useState, useEffect } from 'react'
import { Grid, Paper } from '@mui/material'
import { connect } from 'react-redux'
import { Card, Tabs } from 'antd'
import { useNavigate } from 'react-router-dom'
import { userStorageService } from '../../../shared/service/user-storage-services'
import { BreadCrumb } from '../../../uicontrols/BreadCrumb'
import IconDashboard from '@mui/icons-material/Dashboard'
import EngineeringIcon from '@mui/icons-material/Engineering'
import TaskAction from '../../RoleManagement/TaskAction/View'
import TaskController from '../../RoleManagement/TaskController/View'
import PermissionCatagory from '../../RoleManagement/PermissionCatagory/View'
import Permission from '../../RoleManagement/Permission/View'
import Role from '../../RoleManagement/Role/View'
import Company from '../../Company/View'
import Department from '../../Department/View'
import AccountNumber from '../../AccountNumber/View'
import TermandCondition from '../../TermandCondition/View'
import Note from '../../Notes/View'

const { TabPane } = Tabs

const breadcrumpdata = [
  {
    urllink: '/home',
    icon: <IconDashboard />,
    label: 'Home',
  },
  {
    icon: <EngineeringIcon />,
    label: 'User Management',
  },
  {
    icon: '',
    label: 'System Configuration',
  },
]

interface CONTROL_STATE {}

const initialFieldValues: CONTROL_STATE = {}

const SystemConfiguration = ({ ...props }) => {
  const [viewMode, setViewMode] = useState('list')
  return (
    <div className="appcontainer">
      {userStorageService.currentUserPermission('View System Configuration') ==
        true && (
        <Grid container spacing={0}>
          <div className="row">
            <div className="pull-right">
              {/* BreadCrumpdata */}
              <Paper elevation={8} className="breadcrump">
                <BreadCrumb data={breadcrumpdata} />
              </Paper>
            </div>
          </div>

          <Grid item xs={12} sm={12}>
            <Paper elevation={8} className="viewholder">
              {viewMode == 'list' && (
                <Card>
                  <Tabs tabBarGutter={40} size="small">
                    <TabPane tab="Action" key="1">
                      <TaskAction />
                    </TabPane>
                    <TabPane tab="Controller" key="2">
                      <TaskController />
                    </TabPane>
                    <TabPane tab="Permission Category" key="3">
                      <PermissionCatagory />
                    </TabPane>
                    <TabPane tab="Permission" key="4">
                      <Permission />
                    </TabPane>
                    <TabPane tab="Role" key="5">
                      <Role />
                    </TabPane>

                    <TabPane tab="Company" key="6">
                      <Company />
                    </TabPane>
                    <TabPane tab="Department" key="7">
                      <Department />
                    </TabPane>
                    <TabPane tab="Company Account" key="8">
                      <AccountNumber />
                    </TabPane>
                    <TabPane tab="Term and Condition" key="9">
                      <TermandCondition />
                    </TabPane>
                    <TabPane tab="Note" key="10">
                      <Note />
                    </TabPane>
                  </Tabs>
                </Card>
              )}
            </Paper>
          </Grid>
        </Grid>
      )}
    </div>
  )
}

export default connect()(SystemConfiguration as any)
