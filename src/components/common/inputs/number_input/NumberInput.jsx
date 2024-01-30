import React, { useRef } from 'react';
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
  const inputRef = useRef(null);

  const handleFocus = () => {
    if (inputRef.current) {
      inputRef.current.select();
    }
  };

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
            onFocus={handleFocus}
            ref={inputRef}
            disabled={disabled}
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
