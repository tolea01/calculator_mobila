import React from 'react';
import { Form } from 'react-bootstrap';
import { Controller } from 'react-hook-form';

const TextInput = ({
  control,
  name,
  className,
  placeholder,
  onKeyPress,
  readOnly,
  defaultValue,
  label,
}) => {
  return (
    <Controller
      control={control}
      name={name}
      defaultValue={defaultValue}
      rules={{
        required: true,
        pattern: {
          value: /^[a-zA-ZăâîșțĂÂÎȘȚ]{2}/,
        },
        minLength: 3,
      }}
      render={({ field: { onChange, onBlur, value, ref } }) => (
        <Form.Group>
          <Form.Label>{label}</Form.Label>
          <Form.Control
            type='text'
            className={className}
            placeholder={placeholder}
            onBlur={onBlur}
            onChange={onChange}
            value={value}
            onKeyPress={onKeyPress}
            readOnly={readOnly}
            autoComplete='off'
            ref={ref}
          />
        </Form.Group>
      )}
    />
  );
};

export default TextInput;
