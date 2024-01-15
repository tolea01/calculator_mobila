import React from 'react';
import NumberInput from '../../../components/common/inputs/number_input/NumberInput';
import TextInput from '../../../components/common/inputs/text_input/TextInput';
import SelectInput from '../../../components/common/inputs/select_input/SelectInput';

const InputTemplate = ({ control }) => {
  const selectInputOptions = ['m2', 'm3', 'l', 'bucată', 'm/l'];
  return (
    <>
      <TextInput
        control={control}
        name='service'
        placeholder='Denumirea serviciului'
        defaultValue=''
        label='Introduceți denumirea serviciului'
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
        placeholder='Prețul serviciului'
        defaultValue=''
        label='Introduceți prețul serviciului'
      />
    </>
  );
};

export default InputTemplate;
