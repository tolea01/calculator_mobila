import React from 'react';
import { Form } from 'react-bootstrap';
import { Controller } from 'react-hook-form';

const SelectInput = ({ control, name, className, options, defaultValue, label }) => {
  const measureUnitOptions = ['m2', 'm3', 'l', 'bucată'];
  return (
    <Controller
      control={control}
      name={name}
      defaultValue={defaultValue}
      rules={{
        required: true,
        validate: (value) => value !== defaultValue,
      }}
      render={({ field: { onChange, onBlur, value, ref } }) => (
        <Form.Group>
          {label && <Form.Label>{label}</Form.Label>}
          <Form.Select
            className={className}
            value={value}
            onChange={(e) => onChange(e.target.value)}
            onBlur={onBlur}
            ref={ref}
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
