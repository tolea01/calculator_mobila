import React from 'react';
import TextInput from '../../../components/common/inputs/text_input/TextInput';
import SelectInput from '../../../components/common/inputs/select_input/SelectInput';
import NumberInput from '../../../components/common/inputs/number_input/NumberInput';

const InputValidation = (props) => {
  return (
    <>
      <TextInput
        className={'mb-3'}
        placeholder={'Material'}
        onInput={props.handleInputChange}
        registerConfig={props.register('material', {
          required: true,
          pattern: {
            value: /^[a-zA-Z]{2}/,
          },
          minLength: 3,
        })}
      />
      <SelectInput
        className={'mb-3'}
        measureUnit={true}
        registerConfig={props.register('measure_unit', {
          maxLength: 8,
        })}
      />
      <NumberInput
        className={'mb-3'}
        placeholder={'Preț(1)'}
        registerConfig={props.register('price', {
          required: true,
          min: { value: 1 },
          pattern: {
            value: /^\d+\.\d{2}$/,
          },
        })}
      />
    </>
  );
};

export default InputValidation;
