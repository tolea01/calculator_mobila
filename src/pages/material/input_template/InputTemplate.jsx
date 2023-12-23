import React from 'react';
import NumberInput from '../../../components/common/inputs/number_input/NumberInput';
import TextInput from '../../../components/common/inputs/text_input/TextInput';
import SelectInput from '../../../components/common/inputs/select_input/SelectInput';

const InputTemplate = ({ control }) => {
  const selectInputOptions = ['m2', 'm3', 'l', 'bucată'];
  return (
    <>
      <TextInput
        control={control}
        name='material'
        placeholder='denumirea materialului'
        defaultValue=''
        label='Introuceți denumirea materialului'
      />
      <SelectInput
        control={control}
        name='measure_unit'
        defaultValue=''
        options={selectInputOptions}
        label='Selectați unitatea de măsură'
      />
      <NumberInput
        control={control}
        name='price'
        placeholder='prețul materialului'
        defaultValue=''
        label='Introduceți prețul materialului'
      />
    </>
  );
};

export default InputTemplate;
