import React from 'react';
import { Form } from 'react-bootstrap';
import { Controller } from 'react-hook-form';

const NumberInput = ({
  control,
  name,
  className,
  placeholder,
  onKeyPress,
  readOnly,
  defaultValue,
  label,
  disabled,
}) => {
  return (
    <Controller
      control={control}
      name={name}
      defaultValue={defaultValue}
      rules={{
        required: true,
        min: { value: 0 },
      }}
      render={({ field: { onChange, onBlur, value, ref } }) => (
        <Form.Group>
          {label && <Form.Label>{label}</Form.Label>}
          <Form.Control
            type='number'
            className={className}
            placeholder={placeholder}
            onBlur={onBlur}
            onChange={onChange}
            value={value}
            onKeyPress={onKeyPress}
            readOnly={readOnly}
            autoComplete='off'
            ref={ref}
            disabled={disabled}
          />
        </Form.Group>
      )}
    />
  );
};

export default NumberInput;
