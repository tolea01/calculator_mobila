import React from 'react';
import { Button, Form } from 'react-bootstrap';
import TextInput from '../../../components/common/Inputs/TextInput/TextInput';
import SelectInput from '../../../components/common/Inputs/SelectInput/SelectInput';
import NumberInput from '../../../components/common/Inputs/NumberInput/NumberInput';
import { useForm } from 'react-hook-form';
import { FaSave } from 'react-icons/fa';

const MaterialFormInputs = (props) => {
  const { register, handleSubmit } = useForm();
  return (
    <Form>
      <h1>{props.test}</h1>
      <TextInput className={'mb-3'} placeholder={'Material'} />
      <SelectInput className={'mb-3'} measureUnit={true} />
      <NumberInput className={'mb-3'} placeholder={'Preț(1)'} />
      <Button type='submit' className='d-flex align-items-center mx-auto' variant='success' onClick={props.handleClose}>
        Salvează <FaSave className='ms-1' />
      </Button>
    </Form>
  );
};

export default MaterialFormInputs;