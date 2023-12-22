import React from 'react';
import { Form } from 'react-bootstrap';

const TextInput = (props) => {
  return (
    <Form.Control
      className={props.className}
      type='text'
      placeholder={props.placeholder}
      onInput={props.onInput}
      onChange={props.onChange}
      onKeyPress={props.onKeyPress}
      readOnly={props.readOnly}
      value={props.value}
      {...props.registerConfig}
      autoComplete='off'
    />
  );
};

export default TextInput;
