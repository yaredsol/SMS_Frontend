import React, { useState } from 'react'
import { Grid } from '@mui/material'
import { Form } from '../../../uicontrols/commonFormControls/Form'
import { connect } from 'react-redux'
import Controls from '../../../uicontrols/commonFormControls/Controls'
import { Card } from 'antd'
import { CloseCircleOutlined } from '@ant-design/icons'

const DetailNotes = ({ ...props }) => {
  const [selectedNote, setselectedNote] = useState<any>(
    props.selectedNote
  )
  return (
    <div className="insidefrontcontainer">
      <Card
        title="Detail for Note"
        extra={
          <a onClick={props.closeedit}>
            <CloseCircleOutlined translate={undefined} />
          </a>
        }
      >
        <Grid alignItems="left">
          <Form autoComplete="off" noValidate>
            <Grid container>
              <Grid item xs={12}>
                <Controls.Input
                  disabled
                  variant="outlined"
                  label="Note"
                  value={selectedNote.note}
                ></Controls.Input>
                
              </Grid>
            </Grid>
          </Form>
        </Grid>
      </Card>
    </div>
  )
}

export default connect()(DetailNotes as any)
