import React from 'react';
import NumberInput from '../../../components/common/inputs/number_input/NumberInput';
import TextInput from '../../../components/common/inputs/text_input/TextInput';
import SelectInput from '../../../components/common/inputs/select_input/SelectInput';

const InputTemplate = ({ control }) => {
  const selectInputOptions = ['m2', 'm3', 'l', 'bucata', 'm/l'];
  return (
    <>
      <TextInput
        control={control}
        name='material'
        placeholder='Denumirea materialului'
        defaultValue=''
        label='Introduceți denumirea materialului'
      />
      <SelectInput
        control={control}
        name='measure_unit'
        defaultValue='Alege unitatea de măsură'
        options={selectInputOptions}
        label='Selectați unitatea de măsură'
      />
      <NumberInput
        control={control}
        name='price'
        placeholder='Prețul materialului'
        defaultValue=''
        label='Introduceți prețul materialului'
      />
    </>
  );
};

export default InputTemplate;
