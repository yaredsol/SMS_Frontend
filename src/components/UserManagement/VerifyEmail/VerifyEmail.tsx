import React, { useState, useEffect } from 'react'
import { Link, useNavigate, useLocation } from 'react-router-dom'
import { Grid, Button, Paper } from '@mui/material'
import queryString from 'query-string'
import { userServiceOther } from '../../../_services/userService'
import { alertService } from '../../../_services/alertService'
import userPhoto from '../../../shared/UserPhotos/KDHLogo.jpg'
import Avatar from '@mui/material/Avatar'
const VerifyEmail = ({}) => {
  const EmailStatus = {
    Verifying: 'Verifying',
    Failed: 'Failed',
  }

  const navigate = useNavigate()
  const location = useLocation()
  const [emailStatus, setEmailStatus] = useState(EmailStatus.Verifying)

  function onSubmit() {
    navigate('/')
  }

  useEffect(() => {
    const { token } = queryString.parse(location.search)

    const { from } = location.state || {
      from: { pathname: '/' },
    }

    userServiceOther
      .verifyEmail(token)
      .then(() => {
        alertService.success('Verification successful, you can now login', {
          keepAfterRouteChange: true,
        })
        navigate(from, { replace: true })
      })
      .catch(() => {
        setEmailStatus(EmailStatus.Failed)
      })
  }, [])

  function getBody() {
    switch (emailStatus) {
      case EmailStatus.Verifying:
        return <div>Verifying...</div>
      case EmailStatus.Failed:
        return (
          <div className="forgpascontainer">
            <Paper elevation={12} className="forgpaspaper">
              <Avatar className="achprlogofpas" alt="SMS " src={userPhoto} />
              <div className="typography">
                Verification failed, check your Network connection then register
                again!
              </div>
            </Paper>
          </div>
        )
    }
  }

  return (
    <div>
      <h3 className="card-header">Verify Email</h3>
      <div className="card-body">{getBody()}</div>
    </div>
  )
}

export { VerifyEmail }
