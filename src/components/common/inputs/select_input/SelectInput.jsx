import React from 'react';
import { Form } from 'react-bootstrap';

const SelectInput = (props) => {
  const measureUnitOptions = ['Selectați unitatea de măsură', 'm2', 'm3', 'l', 'bucată'];
  return (
    <Form.Select
      className={props.className}
      {...props.registerConfig}
      onChange={props.onChange}
    >
      {props.defaultValue && (
        <option value={props.defaultValue}>{props.defaultValue}</option>
      )}

      {(props.measureUnit ? measureUnitOptions : props.options).map((value, index) => (
        <option key={index} value={value}>
          {value}
        </option>
      ))}
    </Form.Select>
  );
};

export default SelectInput;
