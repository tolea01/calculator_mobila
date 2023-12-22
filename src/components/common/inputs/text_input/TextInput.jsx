import React from 'react';
import { Form } from 'react-bootstrap';
import { Controller } from 'react-hook-form';

const TextInput = ({ control, name, className, placeholder, onKeyPress, readOnly }) => {
  return (
    <Controller
      control={control}
      name={name}
      rules={{
        required: true,
        pattern: {
          value: /^[a-zA-Z]{2}/,
        },
        minLength: 3,
      }}
      render={({ field: { onChange, onBlur, value } }) => (
        <Form.Control
          type='text'
          className={className}
          placeholder={placeholder}
          onBlur={onBlur}
          onChangeText={onChange}
          value={value}
          onKeyPress={onKeyPress}
          readOnly={readOnly}
          autoComplete='off'
        />
      )}
    />

    // <Form.Control
    //   className={props.className}
    //   type='text'
    //   placeholder={props.placeholder}
    //   onInput={props.onInput}
    //   onChange={props.onChange}
    //   onKeyPress={props.onKeyPress}
    //   readOnly={props.readOnly}
    //   value={props.value}
    //   {...props.registerConfig}
    //   autoComplete='off'
    // />
  );
};

export default TextInput;
