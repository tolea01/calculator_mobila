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
        min: { value: 0 },
        pattern: {
          value: /^\d+(\.\d{1,2})?$/,
        },
      }}
      render={({ field }) => (
        <Form.Group>
          {label && <Form.Label>{label}</Form.Label>}
          <Form.Control
            type='number'
            className={className}
            placeholder={placeholder}
            onKeyPress={onKeyPress}
            readOnly={readOnly}
            autoComplete='off'
            disabled={disabled}
            min={0}
            {...field}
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
