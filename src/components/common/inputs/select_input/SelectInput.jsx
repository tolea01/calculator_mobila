import React from 'react';
import { Form } from 'react-bootstrap';
import { Controller } from 'react-hook-form';

const SelectInput = ({
  control,
  name,
  className,
  options,
  defaultValue,
  label,
  onSelectChange,
  disabled,
}) => {
  const measureUnitOptions = ['m2', 'm3', 'litri', 'bucata', 'm/l', 'km', 'kWh'];

  return (
    <Controller
      control={control}
      name={name}
      defaultValue={defaultValue}
      rules={{
        required: true,
        validate: (value) => value !== defaultValue,
      }}
      render={({ field }) => (
        <Form.Group>
          {label && <Form.Label>{label}</Form.Label>}
          <Form.Select
            className={className}
            {...field}
            disabled={disabled}
            onChange={(e) => {
              field.onChange(e);
              if (onSelectChange) {
                onSelectChange(e);
              }
            }}
          >
            <option value={defaultValue}>{defaultValue}</option>
            {(options ? options : measureUnitOptions).map((value, index) => (
              <option key={index} value={value}>
                {value}
              </option>
            ))}
          </Form.Select>
        </Form.Group>
      )}
    />
  );
};

export default SelectInput;
