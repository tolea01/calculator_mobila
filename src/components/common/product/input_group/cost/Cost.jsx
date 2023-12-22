import React from 'react';
import { Col, Row, Form } from 'react-bootstrap';
import SelectInput from '../../../inputs/select_input/SelectInput';
import NumberInput from '../../../inputs/number_input/NumberInput';
import { useFieldArray, useForm } from 'react-hook-form';
import AddButton from '../../../buttons/add_button/AddButton';
import RemoveButton from '../../../buttons/remove_button/RemoveButton';

const Cost = (props) => {
  const measureUnitSelect = ['m3', 'm2', 'bucată', 'litri'];
  const { register, handleSubmit, control } = useForm();
  const { fields, append, remove } = useFieldArray({
    control: control,
    name: 'costs',
  });

  return (
    <Form onSubmit={handleSubmit()}>
      <Row className='mb-3 g-2  border border-primary p-3 mt-4'>
        <div className='d-flex align-items-center mb-3 text-muted fs-4'>
          Cheltuieli
          <AddButton className='ms-2' size='sm' onClick={() => append({})} />
          <RemoveButton className='ms-2' size='sm' onClick={() => remove(0)} />
        </div>

        {fields.map((field, index) => (
          <Row key={field.id} className='g-2'>
            <Col xs={6} md={4} lg={2}>
              <SelectInput
                options={measureUnitSelect}
                defaultValue={'Cheltuieli'}
                registerConfig={register(`costs[${index}].cost`)}
              />
            </Col>
            <Col xs={6} md={4} lg={2}>
              <NumberInput
                placeholder={'Unități'}
                registerConfig={register(`costs[${index}].units`)}
              />
            </Col>
            <Col xs={6} md={4} lg={2}>
              <NumberInput
                placeholder={'Cantitate(1)'}
                registerConfig={register(`costs[${index}].quantity_1`)}
              />
            </Col>
            <Col xs={6} md={4} lg={2}>
              <NumberInput
                placeholder={'Cantitate(total)'}
                registerConfig={register(`costs[${index}].quantity_total`)}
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
      </Row>
    </Form>
  );
};

export default Cost;
