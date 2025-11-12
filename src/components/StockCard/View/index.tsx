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
import ItemBalance from '../ItemBalance'
import BinCards from '../../BinCard/View'
import GradingIcon from '@mui/icons-material/Grading'

const { TabPane } = Tabs

const breadcrumpdata = [
  {
    urllink: '/home',
    icon: <IconDashboard />,
    label: 'Home',
  },
  {
    icon: <GradingIcon />,
    label: 'Stock',
  },
  {
    icon: '',
    label: 'Bin Card/Store Card',
  },
]

interface CONTROL_STATE {}

const initialFieldValues: CONTROL_STATE = {}

const BinCard = ({ ...props }) => {
  const [viewMode, setViewMode] = useState('list')
  return (
    <div className="appcontainer">
     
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
                    
                    <TabPane tab="Item Balance" key="1">
                      <ItemBalance />
                    </TabPane>
                     <TabPane tab="Bin Card" key="2">
                      <BinCards />
                    </TabPane>
                  </Tabs>
                </Card>
              )}
            </Paper>
          </Grid>
        </Grid>
      
    </div>
  )
}

export default connect()(BinCard as any)
