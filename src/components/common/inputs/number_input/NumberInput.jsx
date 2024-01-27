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
  onInputChange,
}) => {
  return (
    <Controller
      control={control}
      name={name}
      defaultValue={defaultValue}
      rules={{
        required: true,
        pattern: {
          value: /^[\d+]*(\.\d+)?$/,
        },
      }}
      render={({ field }) => (
        <Form.Group>
          <Form.Label>{label}</Form.Label>
          <Form.Control
            type='text'
            className={className}
            placeholder={placeholder}
            onKeyPress={onKeyPress}
            readOnly={readOnly}
            autoComplete='off'
            {...field}
            disabled={disabled}
            onFocus={(e) => {
              const inputValue = parseFloat(e.target.value);
              if (inputValue === 0 || isNaN(inputValue)) {
                field.onChange('');
              }
            }}
            onBlur={(e) => {
              if (!e.target.value.trim()) {
                field.onChange('0');
              }
            }}
            onChange={(e) => {
              field.onChange(e);
              if (onInputChange) {
                onInputChange(e);
              }
            }}
          />
        </Form.Group>
      )}
    />
  );
};

export default NumberInput;
