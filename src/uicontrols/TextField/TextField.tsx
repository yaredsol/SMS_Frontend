import * as React from 'react';
import Box from '@mui/material/Box';
import TextField from '@mui/material/TextField';
interface TextfieldProps {
  Data:{
    id: string;
    label: string;
    data?: string;
  }[]
}
 export const Textfieldoutlined: React.FC<TextfieldProps> = ({Data}) => {
  return (
    <div>
  {Data.map(TextFieldLists=>{
    const {id,label,data}=TextFieldLists
  return (
    <Box>      
      <TextField id={id} label={label} variant="outlined" required fullWidth margin="normal" />
    </Box>
  );
  })}
    </div>
  );

}
export const Textfieldfilled: React.FC<TextfieldProps> = ({Data}) => {
  return (
    <div>
  {Data.map(TextFieldLists=>{
    const {id,label,data}=TextFieldLists
  return (
    <Box>      
      <TextField id={id} label={label} variant="filled" required value={data} fullWidth  margin="normal"/>
    </Box>
  );
})}
</div>
);

}
export const Textfieldstandard: React.FC<TextfieldProps> = ({ Data }) => {
  return (
    <div>
  {Data.map(TextFieldLists=>{
    const {id,label,data}=TextFieldLists
  return (
    <Box>      
      <TextField id={id} label={label} variant="standard" required fullWidth  margin="normal"/>
    </Box>
  );
})}
</div>
);

}
const Textfielddisabled: React.FC<TextfieldProps> = ({Data }) => {
  return (
    <div>
  {Data.map(TextFieldLists=>{
    const {id,label,data}=TextFieldLists
  return (
    <Box>   
      <TextField   className="textfield" disabled  id={id} label={label}  defaultValue={data} />   
    </Box>
  );
})}
</div>
);

}

export const Textfieldpassword: React.FC<TextfieldProps> = ({ Data}) => {
  return (
    <div>
  {Data.map(TextFieldLists=>{
    const {id,label,data}=TextFieldLists
  return (
    <Box>      
      <TextField id={id} label={label} variant="outlined" type="password" value='sdfsf' required  fullWidth  margin="normal"/>
    </Box>
  );
})}
</div>
);

}

export const Textfieldnumber: React.FC<TextfieldProps> = ({Data}) => {
  return (
    <div>
  {Data.map(TextFieldLists=>{
    const {id,label,data}=TextFieldLists
  return (
    <Box>      
      <TextField id={id} label={label} variant="outlined" required  type="number" value={data} fullWidth  margin="normal"/>
    </Box>
  );
})}
</div>
);

}


const Textfieldsearch: React.FC<TextfieldProps> = ({ Data }) => {
  return (
    <div>
  {Data.map(TextFieldLists=>{
    const {id,label,data}=TextFieldLists
  return (
    <Box>      
      <TextField id={id} type="search" label={label} variant="standard" value={data} fullWidth  margin="normal"/>
    </Box>
  );
})}
</div>
);

}

