import React from 'react';
import { Form } from 'react-bootstrap';

const TextInput = (props) => {
  return (
    <Form.Control
      className={props.className}
      type='text'
      placeholder={props.placeholder}
      readOnly={props.readOnly}
    />
  );
};

export default TextInput;
