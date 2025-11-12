import React from 'react';
import { DatePicker as AntDatePicker, Form } from 'antd';
import moment from 'moment';

const DatePicker = ({ ...props }) => {
  const { onChange, value, error = null, name, label, ...other } = props;

  // Convert Formik value to moment if it's not null or undefined
  const selectedDate = value ? moment(value, 'YYYY-MM-DD') : null;

  const dateChangeValue = (date: any) => {
    if (onChange) {
      // Ensure that Formik gets the date in 'YYYY-MM-DD' format
      onChange(date ? date.format('YYYY-MM-DD') : null);
    }
  };

  return (
    <Form.Item
      label={label}
      validateStatus={error ? 'error' : ''}
      help={error}
    >
      <AntDatePicker
        format="YYYY-MM-DD"  // Show date in desired format
        value={selectedDate}  // Ensure date picker gets a moment object
        onChange={dateChangeValue}  // Send formatted date back to Formik
        {...other}
      />
    </Form.Item>
  );
};

export default DatePicker;
