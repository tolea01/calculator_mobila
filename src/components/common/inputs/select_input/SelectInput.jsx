import React from 'react';
import { Form } from 'react-bootstrap';
import { Controller } from 'react-hook-form';

const SelectInput = ({
  control,
  name,
  className,
  defaultValue,
  measureUnit,
  options,
}) => {
  const measureUnitOptions = ['Selectați unitatea de măsură', 'm2', 'm3', 'l', 'bucată'];
  return (
    <Controller
      control={control}
      name={name}
      rules={{
        required: true,
        maxLength: 8,
      }}
      render={({ field: { onChange, onBlur, value } }) => (
        <Form.Select className={className} onChange={onChange}>
          {defaultValue && <option value={defaultValue}>{defaultValue}</option>}

          {(measureUnit ? measureUnitOptions : options).map((value, index) => (
            <option key={index} value={value}>
              {value}
            </option>
          ))}
        </Form.Select>
      )}
    />
  );
};

export default SelectInput;
