import React from 'react';
import NumberInput from '../../../components/common/inputs/number_input/NumberInput';
import TextInput from '../../../components/common/inputs/text_input/TextInput';
import SelectInput from '../../../components/common/inputs/select_input/SelectInput';

const InputTemplate = ({ control }) => {
  return (
    <>
      <TextInput control={control} />
      <SelectInput control={control} />
      <NumberInput control={control} />
    </>
  );
};

export default InputTemplate;
