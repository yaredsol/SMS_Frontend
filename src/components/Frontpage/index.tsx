import React, { useEffect, useState } from 'react'
import { Link, useNavigate, useLocation, Outlet } from 'react-router-dom'
import { connect } from 'react-redux'
import Typography from '@mui/material/Typography'
import Navbar from '../../uicontrols/NavBar'

const Frontpage = ({ ...props }) => {
  const [isLoading, setIsLoading] = useState(false)
  const [notify, setNotify] = useState({
    isOpen: false,
    message: '',
    type: '',
  })

  return (
    <div className="frontpageholder">
      <Navbar />

      <div>
        <Outlet />
      </div>
      <div className="footerholder">
        <div className="row">
          <div className="col-sm-4 quicklinsk">
            <Typography
              variant="h6"
              className="footabout"
              gutterBottom
              component="div"
            >
              Quick Links
            </Typography>
            <p>
              <a href="https://www.KDH-engineering.com" target="_blank">
                Official Website
              </a>
            </p>
          </div>
          <div className="col-sm-4 footabout">
            <Typography
              variant="h6"
              className="footabout"
              gutterBottom
              component="div"
            >
              KDH Engineering PLC
            </Typography>
            <b>Mission</b>
            <Typography variant="body1" gutterBottom>
              KDH Engineering PLC
            </Typography>
            <b>Vision</b>
            <Typography variant="body1" gutterBottom></Typography>
          </div>

          <div className="col-sm-4 contactus">
            <Typography
              variant="h6"
              className="footabout"
              gutterBottom
              component="div"
            >
              Contact Us
            </Typography>
            <div className="footercontactus">
              <p>Tel: +251116675878</p>
              <p>Email: info@KDH-engineering.com</p>
            </div>
          </div>
        </div>
      </div>
      <div className="copyrightholder">
        <p>KDH Engineering PLC. All rights reserved. Copy Rights. @2024</p>
      </div>
    </div>
  )
}

export default connect()(Frontpage as any)
