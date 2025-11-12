import * as React from 'react';
import Box from '@mui/material/Box';
import InputLabel from '@mui/material/InputLabel';
import MenuItem from '@mui/material/MenuItem';
import FormControl from '@mui/material/FormControl';
import Select, { SelectChangeEvent } from '@mui/material/Select';
import Chip from '@mui/material/Chip';
import OutlinedInput from '@mui/material/OutlinedInput';
import { Theme, useTheme } from '@mui/material/styles';

interface SelectboxProps {
    labelid: string;
    selectboxid: string;
    data: {id:number; name: string;}[];
}
 export const Selectbox: React.FC<SelectboxProps> = ({ labelid,selectboxid, data}) => {
    const [Data, setData] = React.useState('');

    const handleChange = (event: SelectChangeEvent) => {
      setData(event.target.value as string);
    };

  return (
    <Box>
      <FormControl fullWidth>
        <InputLabel id={labelid}>{labelid}</InputLabel>
        <Select //first display content
          labelId={labelid}
          id={selectboxid}
          value={Data}
          label={labelid}
          onChange={handleChange}
        >   {data.map((datafrom) =>(
          <MenuItem value={datafrom.id}>{datafrom.name}</MenuItem> 
        ))}
          {/* need to dispaly by for loop using the data array key to be saved length  */}
        </Select>
      </FormControl>
    </Box>
  );
}
const ITEM_HEIGHT = 48;
const ITEM_PADDING_TOP = 8;
const MenuProps = {
  PaperProps: {
    style: {
      maxHeight: ITEM_HEIGHT * 4.5 + ITEM_PADDING_TOP,
      width: 250,
    },
  },
};
function getStyles(name: string, personName: readonly string[], theme: Theme) {
  return {
    fontWeight:
      personName.indexOf(name) === -1
        ? theme.typography.fontWeightRegular
        : theme.typography.fontWeightMedium,
  };
}
export const MultipleSelectChip: React.FC<SelectboxProps> = ({ labelid,selectboxid, data}) =>{
  const theme = useTheme();
  const [personName, setPersonName] = React.useState<string[]>([]);
  const handleChange = (event: SelectChangeEvent<typeof personName>) => {
    const {
      target: { value },
    } = event;
    setPersonName(
      // On autofill we get a stringified value.
      typeof value === 'string' ? value.split(',') : value,
    );
  };

  return (
    <div>
      <FormControl margin="normal" className="selectboxwidth" >
        <InputLabel id={selectboxid} >{labelid}</InputLabel>
        <Select
          labelId={labelid}
          id={selectboxid}
          multiple
          value={personName}
          onChange={handleChange}
          input={<OutlinedInput id={selectboxid} label={labelid} />}
          renderValue={(selected) => (
            <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 0.5 }}>
              {selected.map((value) => (
                <Chip key={value} label={value} />
              ))}
            </Box>
          )}
          MenuProps={MenuProps}
        >
          {data.map((data) => (
            <MenuItem
              key={data.id}
              value={data.name}
              style={getStyles(data.name, personName, theme)}
            >
              {data.name}
            </MenuItem>
          ))}
        </Select>
      </FormControl>
    </div>
  );
}