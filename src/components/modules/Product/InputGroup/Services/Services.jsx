import React from 'react';
import ServicesInputStyles from './Services.css';
import { Col, Row, Form } from 'react-bootstrap';
import { useFieldArray, useForm } from 'react-hook-form';
import SelectInput from '../../../../common/Inputs/SelectInput/SelectInput';
import NumberInput from '../../../../common/Inputs/NumberInput/NumberInput';
import AddButton from '../../../../common/Buttons/AddButton/AddButton';
import RemoveButton from '../../../../common/Buttons/RemoveButton/RemoveButton';

const Services = (props) => {
  const measureUnitSelect = ['m3', 'm2', 'bucată', 'litri'];
  const { register, handleSubmit, control } = useForm();
  const { fields, append, remove } = useFieldArray({
    control: control,
    name: 'services',
  });

  return (
    <Form>
      <Row className='mb-3 g-2  border border-primary p-3 mt-4'>
        <div className='d-flex align-items-center mb-3 text-muted fs-4'>
          Servicii
          <AddButton className='ms-2' size='sm' onClick={() => append({})} />
          <RemoveButton className='ms-2' size='sm' onClick={() => remove(0)} />
        </div>

        {fields.map((field, index) => (
          <Row key={field.id} className='g-2'>
            <Col xs={6} md={4} lg={2}>
              <SelectInput
                options={measureUnitSelect}
                defaultValue={'Serviciu'}
                registerConfig={register(`services[${index}].service`)}
              />
            </Col>
            <Col xs={6} md={4} lg={2}>
              <SelectInput
                options={measureUnitSelect}
                defaultValue={'Un.m'}
                registerConfig={register(`services[${index}].measure_unit`)}
              />
            </Col>
            <Col xs={6} md={4} lg={2}>
              <NumberInput
                placeholder={'L'}
                registerConfig={register(`services[${index}].L`)}
              />
            </Col>
            <Col xs={6} md={4} lg={2}>
              <NumberInput
                placeholder={'H'}
                registerConfig={register(`services[${index}].H`)}
              />
            </Col>
            <Col xs={6} md={4} lg={2}>
              <NumberInput
                placeholder={'Unități'}
                registerConfig={register(`services[${index}].units`)}
              />
            </Col>
            <Col xs={6} md={4} lg={2}>
              <NumberInput
                placeholder={'Cantitate(1)'}
                registerConfig={register(`services[${index}].quantity(1)`)}
              />
            </Col>
            <Col xs={6} md={4} lg={2}>
              <NumberInput
                placeholder={'Cantitate(total)'}
                registerConfig={register(`services[${index}].quantity(total)`)}
              />
            </Col>
            <Col xs={6} md={4} lg={2}>
              <NumberInput
                readOnly={true}
                placeholder={'Preț'}
                registerConfig={register(`services[${index}].price`)}
              />
            </Col>
            <Col xs={6} md={4} lg={2}>
              <NumberInput
                readOnly={true}
                placeholder={'Suma'}
                registerConfig={register(`services[${index}].amount`)}
              />
            </Col>
          </Row>
        ))}
        <h4 className='mt-4 text-end'>Total: 0</h4>
      </Row>
    </Form>
  );
};

export default Services;
