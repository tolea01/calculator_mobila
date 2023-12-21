import React from 'react';
import { Col, Row, Form } from 'react-bootstrap';
import SelectInput from '../../../../common/Inputs/SelectInput/SelectInput';
import NumberInput from '../../../../common/Inputs/NumberInput/NumberInput';
import MaterialsInputStyles from './Materials.css';
import { useFieldArray, useForm } from 'react-hook-form';
import AddButton from '../../../../common/Buttons/AddButton/AddButton';
import RemoveButton from '../../../../common/Buttons/RemoveButton/RemoveButton';

const Materials = (props) => {
  const measureUnitSelect = ['m3', 'm2', 'bucată', 'litri'];
  const { register, handleSubmit, control } = useForm();
  const { fields, append, remove } = useFieldArray({
    control: control,
    name: 'materials',
  });

  const handleOnSubmit = (data) => {
    console.log(data);
  };

  return (
    <Form onSubmit={handleSubmit(handleOnSubmit)}>
      <Row className='mb-3 g-2  border border-primary p-3 mt-4'>
        <div className='d-flex align-items-center mb-3 text-muted fs-4'>
          Materiale
          <AddButton className='ms-2' size='sm' onClick={() => append({})} />
          <RemoveButton className='ms-2' size='sm' onClick={() => remove(0)} />
        </div>

        {fields.map((field, index) => (
          <Row key={field.id} className='g-2'>
            <Col xs={6} md={4} lg={2}>
              <SelectInput
                options={measureUnitSelect}
                defaultValue={'Material'}
                registerConfig={register(`materials[${index}].material`)}
              />
            </Col>
            <Col xs={6} md={4} lg={2}>
              <SelectInput
                options={measureUnitSelect}
                defaultValue={'Detaliu'}
                registerConfig={register(`materials[${index}].detail`)}
              />
            </Col>
            <Col xs={6} md={4} lg={2}>
              <SelectInput
                options={measureUnitSelect}
                defaultValue={'Un.m'}
                registerConfig={register(`materials[${index}].measure_unit`)}
              />
            </Col>
            <Col xs={6} md={4} lg={2}>
              <NumberInput
                placeholder={'L'}
                registerConfig={register(`materials[${index}].L`)}
              />
            </Col>
            <Col xs={6} md={4} lg={2}>
              <NumberInput
                placeholder={'H'}
                registerConfig={register(`materials[${index}].H`)}
              />
            </Col>
            <Col xs={6} md={4} lg={2}>
              <NumberInput
                placeholder={'Unități'}
                registerConfig={register(`materials[${index}].units`)}
              />
            </Col>
            <Col xs={6} md={4} lg={2}>
              <NumberInput
                placeholder={'Cantitate(1)'}
                registerConfig={register(`materials[${index}].quantity_1`)}
              />
            </Col>
            <Col xs={6} md={4} lg={2}>
              <NumberInput
                placeholder={'Cantitate(total)'}
                registerConfig={register(`materials[${index}].quantity_total`)}
              />
            </Col>
            <Col xs={6} md={4} lg={2}>
              <NumberInput readOnly={true} placeholder={'Preț'} />
            </Col>
            <Col xs={6} md={4} lg={2}>
              <NumberInput readOnly={true} placeholder={'Suma'} />
            </Col>
          </Row>
        ))}

        <h4 className='mt-4 text-end'>Total: 0</h4>
        {/* <button type='submit'>click me</button> */}
      </Row>
    </Form>
  );
};

export default Materials;
