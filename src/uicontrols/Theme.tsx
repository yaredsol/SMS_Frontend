import * as React from 'react'
import { createTheme, ThemeProvider, styled } from '@mui/material/styles'
const Theme = createTheme({
  typography: {
    h2: {
      fontSize: 36,
    },
  },
  palette: {
    success: {
      main: '#0283c7',
      // main: "#17ad9c",
    },
    secondary: {
      // main: "#FF0000",
      main: '#b01a2b',
    },
    error: {
      main: '#dc3545',
    },
    background: {
      default: '#f4f5fd',
      // default: "#17ad9c",
    },
    // overrides: {
    //   MuiAppBar: {
    //     root: {
    //       transform: "translateZ(0)",
    //     },
    //   },
    // },
    // props: {
    //   MuiIconButton: {
    //     disableRipple: true,
    //   },
    // },
  },
})

export default Theme
