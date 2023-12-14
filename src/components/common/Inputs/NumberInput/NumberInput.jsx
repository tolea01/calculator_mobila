import React from 'react';
import { Form } from 'react-bootstrap';

const NumberInput = (props) => {
  return (
    <Form.Control
      className={props.className}
      type='number'
      placeholder={props.placeholder}
      readOnly={props.readOnly}
      min={0}
      value={props.value}
      {...props.registerConfig}
    />
  );
};

export default NumberInput;
