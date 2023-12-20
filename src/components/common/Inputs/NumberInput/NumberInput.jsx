import React from 'react';
import { Form } from 'react-bootstrap';

const NumberInput = (props) => {
  return (
    <Form.Control
      className={props.className}
      type='text'
      placeholder={props.placeholder}
      readOnly={props.readOnly}
      value={props.value}
      {...props.registerConfig}
      autoComplete='off'
    />
  );
};

export default NumberInput;
