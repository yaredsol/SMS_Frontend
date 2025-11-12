import { Grid, Typography, Paper, CardContent } from '@mui/material'
import React, { useState, useEffect } from 'react'
import { connect } from 'react-redux'
import Cards from '../../uicontrols/Card'
import { userService } from '../auth/user-services'
import { appUrl } from '../../AppURI'
import { Avatar, Card, Divider, List } from 'antd'
import axios from 'axios'
import Inventory from '@mui/icons-material/Inventory'
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Tooltip,
  Legend,
  XAxis,
  YAxis,
  CartesianGrid,
  ResponsiveContainer,
  Cell,
} from 'recharts'
import AttachMoney from '@mui/icons-material/AttachMoney'
import PublishedWithChangesIcon from '@mui/icons-material/PublishedWithChanges'
import Warning from '@mui/icons-material/Warning'
import Loading from './Loading'

interface StockItem {
  id: number
  name: string
}

const Dashboard = ({ ...props }) => {
  const user = userService.currentUser
  let passedUser = undefined

  const [open, setOpen] = React.useState(true)
  const toggleDrawer = () => {
    setOpen(!open)
  }
  const [grnPerMonty, setgrnPerMonth] = useState<any>([])
  const [stockBalanceSummery, setStockBalanceSummery] = useState<any>([])
  const [noOfStockItems, setNoOfStockItems] = useState<any>([])
  const [noOfStockValue, setNoOfStockValue] = useState<any>([])
  const [noOutOfStockItems, setNoOutOfStockItems] = useState<any>([])
  const [noOfPerforma, setNoOfPerforma] = useState<any>([])
  const [noOfProject, setNoOfProject] = useState<any>([])
  const [noOfClients, setNoOfClients] = useState<any>([])
  const [noOfPurchaseRequest, setNoOfPurchaseRequest] = useState<any>([])
  const [noOfLowStockItem, setNoOfLowStockItem] = useState<StockItem[]>([])
  const [noOfAcceptedPerforma, setNoOfAcceptedPerforma] = useState<any>([])
  const [performaInvoiceSummery, setPerformaInvoiceSummery] = useState<any>([])
  const [storeIssuevsStockValueSummery, setStoreIssuevsStockValueSummery] =
    useState<any>([])
  const [storeIssueVsSRN, setStoreIssueVsSRN] = useState<any>([])
  const [grnVsSiv, setgrnVsSiv] = useState<any>([])
  const [doSummery, setDoSummery] = useState<any>([])

  // *********** Code Started For:- No of Items in stock  ***********
  useEffect(() => {
    const getoutofstockitems = (url: string = appUrl + 'DashBoards') => {
      axios
        .create({
          headers: {
            Authorization: `Bearer ${userService.token}`,
          },
        })
        .get(url + '/get-stock-out-item')
        .then((rowdata: any) => setNoOfLowStockItem(rowdata.data))
      return
    }
    getoutofstockitems()
  }, [])
  // *********** Code Ended For:- No of Items in stock ***********
  // *********** Code Started For:- No of Items in stock  ***********
  useEffect(() => {
    const getnopurchaserequest = (url: string = appUrl + 'DashBoards') => {
      axios
        .create({
          headers: {
            Authorization: `Bearer ${userService.token}`,
          },
        })
        .get(url + '/count-no-ofpurchaserequest')
        .then((rowdata: any) => setNoOfPurchaseRequest(rowdata.data))
      return
    }
    getnopurchaserequest()
  }, [])
  // *********** Code Ended For:- No of Items in stock ***********
  // *********** Code Started For:- No of Items in stock  ***********
  useEffect(() => {
    const getnoofclients = (url: string = appUrl + 'DashBoards') => {
      axios
        .create({
          headers: {
            Authorization: `Bearer ${userService.token}`,
          },
        })
        .get(url + '/count-no-ofclient')
        .then((rowdata: any) => setNoOfClients(rowdata.data))
      return
    }
    getnoofclients()
  }, [])
  // *********** Code Ended For:- No of Items in stock ***********

  // *********** Code Started For:- No of Items in stock  ***********
  useEffect(() => {
    const getnoofproject = (url: string = appUrl + 'DashBoards') => {
      axios
        .create({
          headers: {
            Authorization: `Bearer ${userService.token}`,
          },
        })
        .get(url + '/count-no-project')
        .then((rowdata: any) => setNoOfProject(rowdata.data))
      return
    }
    getnoofproject()
  }, [])
  // *********** Code Ended For:- No of Items in stock ***********

  // *********** Code Started For:- No of Items in stock  ***********
  useEffect(() => {
    const getnoofperformainvoiceaccepted = (
      url: string = appUrl + 'DashBoards'
    ) => {
      axios
        .create({
          headers: {
            Authorization: `Bearer ${userService.token}`,
          },
        })
        .get(url + '/count-accepted-order')
        .then((rowdata: any) => setNoOfAcceptedPerforma(rowdata.data))
      return
    }
    getnoofperformainvoiceaccepted()
  }, [])
  // *********** Code Ended For:- No of Items in stock ***********
  // *********** Code Started For:- No of Items in stock  ***********
  useEffect(() => {
    const getnoofperformainvoice = (url: string = appUrl + 'DashBoards') => {
      axios
        .create({
          headers: {
            Authorization: `Bearer ${userService.token}`,
          },
        })
        .get(url + '/count-pending-order')
        .then((rowdata: any) => setNoOfPerforma(rowdata.data))
      return
    }
    getnoofperformainvoice()
  }, [])
  // *********** Code Ended For:- No of Items in stock ***********

  // *********** Code Started For:- No of Items in stock  ***********
  useEffect(() => {
    const getnoofoutofstockitems = (url: string = appUrl + 'DashBoards') => {
      axios
        .create({
          headers: {
            Authorization: `Bearer ${userService.token}`,
          },
        })
        .get(url + '/count-total-out-item')
        .then((rowdata: any) => setNoOutOfStockItems(rowdata.data))
      return
    }
    getnoofoutofstockitems()
  }, [])
  // *********** Code Ended For:- No of Items in stock ***********

  // *********** Code Started For:- No of Items in stock  ***********
  useEffect(() => {
    const getnoofstockitems = (url: string = appUrl + 'DashBoards') => {
      axios
        .create({
          headers: {
            Authorization: `Bearer ${userService.token}`,
          },
        })
        .get(url + '/count-no-of-items-in-stock')
        .then((rowdata: any) => setNoOfStockItems(rowdata.data))
      return
    }
    getnoofstockitems()
  }, [])
  // *********** Code Ended For:- No of Items in stock ***********

  // *********** Code Started For:- No of   stock  value ***********
  useEffect(() => {
    const getnoofstockvalue = (url: string = appUrl + 'DashBoards') => {
      axios
        .create({
          headers: {
            Authorization: `Bearer ${userService.token}`,
          },
        })
        .get(url + '/count-stock-value')
        .then((rowdata: any) => setNoOfStockValue(rowdata.data))
      return
    }
    getnoofstockvalue()
  }, [])
  // *********** Code Ended For:- No of stock value ***********

  // *********** Code Started For:- useEffect Function to  GRN per month  using direct api.***********
  useEffect(() => {
    const getGrnPerMonty = (url: string = appUrl + 'DashBoards') => {
      axios
        .create({
          headers: {
            Authorization: `Bearer ${userService.token}`,
          },
        })
        .get(url + '/grn-summery')
        .then((rowdata: any) => setgrnPerMonth(rowdata.data))
      return
    }
    getGrnPerMonty()
  }, [])
  // *********** Code Ended For:- useEffect Function to fetch  GRN per month row data using direct api.***********

  // *********** Code Started For:- useEffect Function to  stockbalance summery  using direct api.***********
  useEffect(() => {
    const getStockBalanceSummery = (url: string = appUrl + 'DashBoards') => {
      axios
        .create({
          headers: {
            Authorization: `Bearer ${userService.token}`,
          },
        })
        .get(url + '/Stockbalance-summery')
        .then((rowdata: any) => setStockBalanceSummery(rowdata.data))
      return
    }
    getStockBalanceSummery()
  }, [])
  // *********** Code Ended For:- useEffect Function to fetch  Stock Balance Summery row data using direct api.***********

  // *********** Code Started For:- useEffect Function to  performa Invoice  summery  using direct api.***********

  useEffect(() => {
    const getPerformaInvoiceSummery = (url: string = appUrl + 'DashBoards') => {
      axios
        .create({
          headers: {
            Authorization: `Bearer ${userService.token}`,
          },
        })
        .get(url + '/performa-summery')
        .then((rowdata: any) => setPerformaInvoiceSummery(rowdata.data))
      return
    }
    getPerformaInvoiceSummery()
  }, [])
  // *********** Code Ended For:- useEffect Function to fetch   performa Invoice Summery row data using direct api.***********

  // *********** Code Started For:- useEffect Function to   store issue vs stockvalue  summery  using direct api.***********

  useEffect(() => {
    const getstockissuevsstockvalue = (url: string = appUrl + 'DashBoards') => {
      axios
        .create({
          headers: {
            Authorization: `Bearer ${userService.token}`,
          },
        })
        .get(url + '/SIV-stockvalue-Summery')
        .then((rowdata: any) => setStoreIssuevsStockValueSummery(rowdata.data))
      return
    }
    getstockissuevsstockvalue()
  }, [])
  // *********** Code Ended For:- useEffect Function to fetch   store issue vs stockvalue Summery row data using direct api.***********

  // *********** Code Started For:- useEffect Function to   store issue vs srn  summery  using direct api.***********

  useEffect(() => {
    const getsivvssrn = (url: string = appUrl + 'DashBoards') => {
      axios
        .create({
          headers: {
            Authorization: `Bearer ${userService.token}`,
          },
        })
        .get(url + '/SRN-SIV-Summery')
        .then((rowdata: any) => setStoreIssueVsSRN(rowdata.data))
      return
    }
    getsivvssrn()
  }, [])
  // *********** Code Ended For:- useEffect Function to fetch   store issue vs srn Summery row data using direct api.***********

  // *********** Code Started For:- useEffect Function to   GRN vs SIV  summery  using direct api.***********

  useEffect(() => {
    const getgrnvssiv = (url: string = appUrl + 'DashBoards') => {
      axios
        .create({
          headers: {
            Authorization: `Bearer ${userService.token}`,
          },
        })
        .get(url + '/GRN-SIV-Summery')
        .then((rowdata: any) => setgrnVsSiv(rowdata.data))
      return
    }
    getgrnvssiv()
  }, [])
  // *********** Code Ended For:- useEffect Function to fetch   GRN vs SIV Summery row data using direct api.***********

  // *********** Code Started For:- useEffect Function to  DO  summery  using direct api.***********

  useEffect(() => {
    const getdosummery = (url: string = appUrl + 'DashBoards') => {
      axios
        .create({
          headers: {
            Authorization: `Bearer ${userService.token}`,
          },
        })
        .get(url + '/DO-Summery')
        .then((rowdata: any) => setDoSummery(rowdata.data))
      return
    }
    getdosummery()
  }, [])
  // *********** Code Ended For:- useEffect Function to fetch   DO Summery row data using direct api.***********

  const sivData = [
    { name: 'Jan', QuantityIssued: 400, QuantityReceived: 500 },
    { name: 'Feb', QuantityIssued: 300, QuantityReceived: 700 },
    { name: 'Mar', QuantityIssued: 500, QuantityReceived: 600 },
    { name: 'Apr', QuantityIssued: 700, QuantityReceived: 800 },
  ]

  const deliveryOrderData = [
    { name: 'Jan', Deliveries: 50 },
    { name: 'Feb', Deliveries: 75 },
    { name: 'Mar', Deliveries: 60 },
    { name: 'Apr', Deliveries: 90 },
  ]

  const COLORS = ['#8884d8', '#82ca9d', '#ffc658']

  return (
    <>
      <Loading />
      <div className="appcontainer">
        <Grid container spacing={3}>
          <Grid item xs={3}>
            <Paper className="paper" elevation={8}>
              <Cards
                amount={noOfStockItems}
                // amount={dataCountCompliant}
                info={'Items Types'}
                desc={'Items Types in Stock'}
                icon={<Inventory />}
              />
            </Paper>
          </Grid>

          <Grid item xs={3}>
            <Paper className="paper" elevation={8}>
              <Cards
                amount={noOfStockValue}
                // amount={dataCountCompliant2}
                info={'Stock Value'}
                desc={'Total Stock Value'}
                icon={<AttachMoney />}
              />
            </Paper>
          </Grid>

          <Grid item xs={3}>
            <Paper className="paper" elevation={8}>
              <Cards
                amount={noOutOfStockItems}
                // amount={dataCountCompliant3}
                info={'Out-of-Stock '}
                desc={'Out-of-Stock Item Type'}
                icon={<Warning />}
              />
            </Paper>
          </Grid>

          <Grid item xs={3}>
            <Paper className="paper" elevation={8}>
              <Cards
                amount={noOfPerforma}
                // amount={dataCountCompliant4}
                info={'Pending'}
                desc={'Pending Performa Invoice'}
                icon={<PublishedWithChangesIcon />}
              />
            </Paper>
          </Grid>
          <Grid item xs={3}>
            <Paper className="paper" elevation={8}>
              <Cards
                amount={noOfAcceptedPerforma}
                // amount={dataCountCompliant4}
                info={'Accepted'}
                desc={'Accepted Performa Invoice'}
                icon={<PublishedWithChangesIcon />}
              />
            </Paper>
          </Grid>
          <Grid item xs={3}>
            <Paper className="paper" elevation={8}>
              <Cards
                amount={noOfProject}
                // amount={dataCountCompliant4}
                info={'Projects'}
                desc={'No of Active Projects'}
                icon={<PublishedWithChangesIcon />}
              />
            </Paper>
          </Grid>
          <Grid item xs={3}>
            <Paper className="paper" elevation={8}>
              <Cards
                amount={noOfClients}
                // amount={dataCountCompliant4}
                info={'Clients'}
                desc={'No of Clients'}
                icon={<PublishedWithChangesIcon />}
              />
            </Paper>
          </Grid>
          <Grid item xs={3}>
            <Paper className="paper" elevation={8}>
              <Cards
                amount={noOfPurchaseRequest}
                // amount={dataCountCompliant4}
                info={'Purchase Request'}
                desc={'Pending Purchase Request'}
                icon={<PublishedWithChangesIcon />}
              />
            </Paper>
          </Grid>
        </Grid>
        <Grid container spacing={3}>
          {/* Stock Out Items  */}
          <Grid item xs={12} md={6}>
            <Card>
              <CardContent
                style={{
                  height: '300px', // Set a fixed height
                  overflowY: 'auto', // Enable vertical scrolling
                }}
              >
                <Typography variant="h6" gutterBottom>
                  Stock Out Items
                </Typography>
                <ResponsiveContainer width="100%" height={300}>
                  <List
                    itemLayout="horizontal"
                    dataSource={noOfLowStockItem}
                    renderItem={(
                      item: StockItem,
                      index // Explicitly type 'item'
                    ) => (
                      <List.Item key={index}>
                        <List.Item.Meta title={item.name} />{' '}
                        {/* Use item.name */}
                      </List.Item>
                    )}
                  />
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </Grid>

          {/* Goods Receiving Note */}
          <Grid item xs={12} md={6}>
            <Card>
              <CardContent>
                <Typography variant="h6" gutterBottom>
                  Goods Receiving Note (GRN)
                </Typography>
                <ResponsiveContainer width="100%" height={300}>
                  <BarChart data={grnPerMonty}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="month" />
                    <YAxis />
                    <Tooltip />
                    <Legend />
                    <Bar dataKey="quantity" fill="#8884d8" />
                    <Bar dataKey="totalPrice" fill="#82ca9d" />
                  </BarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </Grid>

          {/* Stock Balance Over Time */}
          <Grid item xs={12} md={6}>
            <Card>
              <CardContent>
                <Typography variant="h6" gutterBottom>
                  Stock Balance Over Time
                </Typography>
                <ResponsiveContainer width="100%" height={300}>
                  <LineChart data={stockBalanceSummery}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="month" />
                    <YAxis />
                    <Tooltip />
                    <Legend />
                    <Line type="monotone" dataKey="quantity" stroke="#8884d8" />
                  </LineChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </Grid>

          {/*Proforma Order Status */}
          <Grid item xs={12} md={6}>
            <Card>
              <CardContent>
                <Typography variant="h6" gutterBottom>
                  Proforma Order Status
                </Typography>
                <ResponsiveContainer width="100%" height={300}>
                  <PieChart>
                    <Pie
                      data={performaInvoiceSummery}
                      dataKey="count"
                      nameKey="status"
                      cx="50%"
                      cy="50%"
                      outerRadius={100}
                      fill="#0283c7"
                      label
                    >
                      {performaInvoiceSummery.map((entry: any, index: any) => (
                        <Cell
                          key={`cell-${index}`}
                          fill={COLORS[index % COLORS.length]}
                        />
                      ))}
                    </Pie>
                    <Tooltip />
                    <Legend />
                  </PieChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </Grid>

          {/* Store Issue Voucher */}
          <Grid item xs={12} md={6}>
            <Card>
              <CardContent>
                <Typography variant="h6" gutterBottom>
                  Store Issue Voucher (quantity) Vs Stock Value(stockQuantity)
                </Typography>
                <ResponsiveContainer width="100%" height={300}>
                  <BarChart data={storeIssuevsStockValueSummery}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="month" />
                    <YAxis />
                    <Tooltip />
                    <Legend />
                    <Bar dataKey="quantity" fill="#8884d8" />
                    <Bar dataKey="stockQuantity" fill="#82ca9d" />
                  </BarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </Grid>

          {/* Store Issue Voucher */}
          <Grid item xs={12} md={6}>
            <Card>
              <CardContent>
                <Typography variant="h6" gutterBottom>
                  SRV VS SIV Summery
                </Typography>
                <ResponsiveContainer width="100%" height={300}>
                  <BarChart data={storeIssueVsSRN}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="month" />
                    <YAxis />
                    <Tooltip />
                    <Legend />
                    <Bar dataKey="sivtotal" fill="#8884d8" />
                    <Bar dataKey="srvtotal" fill="#82ca9d" />
                  </BarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </Grid>
          {/* Store Issue Voucher */}
          <Grid item xs={12} md={6}>
            <Card>
              <CardContent>
                <Typography variant="h6" gutterBottom>
                  GRN VS SIV Summery
                </Typography>
                <ResponsiveContainer width="100%" height={300}>
                  <BarChart data={grnVsSiv}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="month" />
                    <YAxis />
                    <Tooltip />
                    <Legend />
                    <Bar dataKey="sivtotal" fill="#8884d8" />
                    <Bar dataKey="grntotal" fill="#82ca9d" />
                  </BarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </Grid>

          {/* Delivery Order  */}
          <Grid item xs={12} md={6}>
            <Card>
              <CardContent>
                <Typography variant="h6" gutterBottom>
                  Delivired Items using Delivery Order
                </Typography>
                <ResponsiveContainer width="100%" height={300}>
                  <LineChart data={doSummery}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="month" />
                    <YAxis />
                    <Tooltip />
                    <Legend />
                    <Line
                      type="monotone"
                      dataKey="deliveryOrders"
                      stroke="#82ca9d"
                    />
                  </LineChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </Grid>
        </Grid>
      </div>
    </>
  )
}

const mapStateToProps = (state: any) => ({})

const mapActionsToProps = {}
export default connect(mapStateToProps, mapActionsToProps)(Dashboard as any)
