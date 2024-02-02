import React from 'react';
import NumberInput from '../../../components/common/inputs/number_input/NumberInput';
import TextInput from '../../../components/common/inputs/text_input/TextInput';
import SelectInput from '../../../components/common/inputs/select_input/SelectInput';

const InputTemplate = ({ control }) => {
  const selectInputOptions = ['m2', 'm3', 'litri', 'bucata', 'm/l'];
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
        name='initial_price'
        placeholder='Prețul materialului'
        defaultValue={0}
        label='Introduceți prețul inițial al materialului'
      />
      <NumberInput
        control={control}
        name='employee_salary'
        placeholder='Salariu angajat'
        defaultValue={0}
        label='Introduceți venitul angajatului'
      />
      <NumberInput
        control={control}
        name='amortization'
        placeholder='Amortizarea'
        defaultValue={0}
        label='Introduceți amortizarea'
      />
      <NumberInput
        control={control}
        name='other'
        placeholder='Alte cheltuieli'
        defaultValue={0}
        label='Introduceți alte cheltuieli'
      />
      <NumberInput
        control={control}
        name='price'
        placeholder='Prețul total'
        defaultValue={0}
        disabled={true}
        label='Prețul total'
      />
    </>
  );
};

export default InputTemplate;
