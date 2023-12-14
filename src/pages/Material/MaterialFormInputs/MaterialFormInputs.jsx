import React from 'react';
import { Button, Form } from 'react-bootstrap';
import TextInput from '../../../components/common/Inputs/TextInput/TextInput';
import SelectInput from '../../../components/common/Inputs/SelectInput/SelectInput';
import NumberInput from '../../../components/common/Inputs/NumberInput/NumberInput';
import { useForm } from 'react-hook-form';
import { FaSave } from 'react-icons/fa';

const MaterialFormInputs = (props) => {
  const { register, handleSubmit, formState: { errors } } = useForm();

  const onSubmit = (data) => {
    alert(`Material: ${data.material}`);
  };

  return (
    <Form onSubmit={handleSubmit(onSubmit)}>
      <h1>{props.test}</h1>
      <TextInput
        className={'mb-3'}
        placeholder={'Material'}
        registerConfig={register('material', { required: true, minLength: 3 })}

      />
      <SelectInput className={'mb-3'} measureUnit={true} />
      <NumberInput
        className={'mb-3'}
        placeholder={'Preț(1)'}
        registerConfig={register('price', { required: true, min: { value: 1 } })}
      />

      {Object.keys(errors).length > 0 &&
        <div className='mb-3 text-danger'>Verificați corectitudinea datelor introduse</div>
      }
      <Button
        type='submit'
        className='d-flex align-items-center mx-auto'
        variant='success'
        onClick={props.handleClose}>
        Salvează <FaSave className='ms-1'
      />
      </Button>
    </Form>
  );
};

export default MaterialFormInputs;