import React from 'react';
import { Form } from 'react-bootstrap';

const SelectInput = (props) => {
  return (
    <Form.Select>
      <option>{props.defaultValue}</option>
      {props.options.map((value, index) => (
        <option key={index} value={value}>
          {value}
        </option>
      ))}
    </Form.Select>
  );
};

export default SelectInput;
