import React from 'react';
import { Form } from 'react-bootstrap';
import { Controller } from 'react-hook-form';

const NumberInput = ({ control, name, className, placeholder, onKeyPress, readOnly }) => {
  return (
    <Controller
      control={control}
      name={name}
      rules={{
        required: true,
        min: { value: 1 },
        pattern: {
          value: /^\d+\.\d{2}$/,
        },
      }}
      render={({ field: { onChange, onBlur, value } }) => (
        <Form.Control
          type='number'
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
  );
};

export default NumberInput;
