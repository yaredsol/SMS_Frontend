import AppRoute from './app-routing'
import { userServiceOther } from './_services/userService'
import { useEffect, useState } from 'react'
import { useIdleTimer } from 'react-idle-timer'
import React from 'react'
import './styles/main.css'
import './assets/css/style.css'
import './css/watermark.css'
import { Link, useNavigate } from 'react-router-dom'
import axios from 'axios'
import { appUrl } from './AppURI'
import { userService } from './shared/auth/user-services'

const App = () => {
  const timeout: any = 5 * 60 * 1000 // 5 minutes
  const [state, setState] = useState<string>('Active')
  const [remaining, setRemaining] = useState<number>(0)
  const navigate = useNavigate()
  const [remainingref, setRemainingref] = useState(6 * 60) // Start with 6 minutes (360 seconds)

  const handleLogOut = () => {
    if (userServiceOther.userValue != null) {
      userServiceOther.logout()
      localStorage.removeItem('user')
      localStorage.removeItem('refreshToken')
      localStorage.removeItem('token')
      navigate('/')
    }
  }

  const handleOnIdle = () => {
    setState('Idle')
    handleLogOut()
  }

  const handleOnActive = () => {
    setState('Active')
  }

  const { getRemainingTime } = useIdleTimer({
    timeout,
    onActive: handleOnActive,
    onIdle: handleOnIdle,
    crossTab: true,
  })

  const request = () => {
    if (userServiceOther.userValue != null) {
      const token = localStorage.getItem('refreshToken')
      userServiceOther.refreshToken(token)
    }
  }

  useEffect(() => {
    console.log('Component mounted, checking user service...') // Debugging log to check mount
    if (userServiceOther.userValue != null) {
      // Log when interval starts
      console.log('Setting interval to refresh token every 6 minutes...')

      // Set interval to send request every 6 minutes (360,000 ms)
      const requestInterval = setInterval(
        () => {
          console.log('Sending refresh token request...') // Debugging: Check if this is logged every 6 minutes
          request() // Call the request function to refresh the token

          // Reset the remaining time back to 6 minutes (360 seconds) after sending the request
          setRemainingref(6 * 60) // Reset countdown timer
        },
        6 * 60 * 1000
      ) // 6-minute interval

      // Set interval to update the remaining time every second (1000ms)
      const countdownInterval = setInterval(() => {
        setRemainingref((prevRemaining) => {
          if (prevRemaining > 0) {
            return prevRemaining - 1
          } else {
            clearInterval(countdownInterval)
            return 0
          }
        })
      }, 1000) // Update every second

      // Cleanup both intervals when the component unmounts
      return () => {
        clearInterval(requestInterval) // Clear the request interval
        clearInterval(countdownInterval) // Clear the countdown interval
      }
    }
  }, []) // Empty dependency array, so it only runs once when the component mounts

  useEffect(() => {
    if (userServiceOther.userValue != null) {
      const getCheckCurrentTime = (url: string = appUrl + 'UserAccounts') => {
        axios
          .create({
            headers: {
              Authorization: `Bearer ${userService.token}`,
            },
          })
          .get(url + '/check-session-time')
          .then((rowdata) => {
            const value = rowdata.data
            if (value == true) {
              userServiceOther.logout()
              localStorage.removeItem('user')
              localStorage.removeItem('refreshToken')
              localStorage.removeItem('token')
            }
          })
          .catch((err) => console.log(err))
        return
      }
      getCheckCurrentTime()
    }
  }, [])

  return (
    <>
      <AppRoute />
    </>
  )
}

export default App
