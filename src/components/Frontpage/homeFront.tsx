import React, { useEffect, useState } from 'react'
import { connect } from 'react-redux'
import { Grid, Button } from '@mui/material'
import Typography from '@mui/material/Typography'
import CardMedia from '@mui/material/CardMedia'
import LocalLibraryIcon from '@mui/icons-material/LocalLibrary'
import ScienceIcon from '@mui/icons-material/Science'
import AutoAwesomeMotionIcon from '@mui/icons-material/AutoAwesomeMotion'
import PermPhoneMsgIcon from '@mui/icons-material/PermPhoneMsg'
import * as actionPortalSetting from '../../state/actionCreators/portalSettingActions'
import { CollectionQuery } from '../../shared/collection-query/collection.model'
import AnnouncementIcon from '@mui/icons-material/Announcement'
import PersonAddIcon from '@mui/icons-material/PersonAdd'
import { appUrl } from '../../AppURI'

const HomeFront = ({ ...props }) => {
  const [isLoading, setIsLoading] = useState(false)
  const [notify, setNotify] = useState({
    isOpen: false,
    message: '',
    type: '',
  })

  const [request, setRequest] = useState<CollectionQuery>({
    pageNumber: 1,
    pageSize: 5,
    filters: [],
  })

  return (
    <div>
      <div className="bodyholder">
        <div className="slideholder">
          <div className="caption">
            <Typography
              variant="h6"
              gutterBottom
              component="div"
              className="desctithold"
            >
              KDH Engineering PLC SMS System
            </Typography>
            <Typography variant="body1" gutterBottom>
              The portal provide management service for all KDH Manufacturing &
              Trading PLC SMS System
            </Typography>
          </div>
        </div>

        <div className="aboutpagehome">
          <div className="row">
            <div style={{ width: '100%', height: 'auto' }}>
              <Grid item xs={12}>
                {/* <VideoOfResearch /> */}
              </Grid>
            </div>
            <div className="aboutHodler">
              <div className="imghod"></div>
              <div className="abtbong">
                <Typography variant="h6" gutterBottom component="div">
                  KDH Engineering PLC
                </Typography>
                <Typography variant="body1" gutterBottom></Typography>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

const mapStateToProps = (state: any) => ({})

const mapActionsToProps = {}

export default connect(mapStateToProps, mapActionsToProps)(HomeFront as any)
