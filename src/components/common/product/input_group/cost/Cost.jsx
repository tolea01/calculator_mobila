import React from 'react';
import { Button, Col, Row } from 'react-bootstrap';
import SelectInput from '../../../inputs/select_input/SelectInput';
import NumberInput from '../../../inputs/number_input/NumberInput';
import { useFieldArray } from 'react-hook-form';
import { FaMinus, FaPlus } from 'react-icons/fa';

const Cost = ({ control }) => {
  const { fields, append, remove } = useFieldArray({
    control: control,
    name: 'costs',
  });

  return (
    <Row className='mb-3 g-2  border border-primary p-3 mt-4'>
      <div className='d-flex align-items-center mb-3 text-muted fs-4'>
        Cheltuieli
        <Button className='ms-2' variant='primary' onClick={() => append({})} size='sm'>
          <FaPlus />
        </Button>
        <Button className='ms-2' variant='danger' onClick={() => remove(0)} size='sm'>
          <FaMinus />
        </Button>
      </div>

      {fields.map((field, index) => (
        <Row key={field.id} className='g-3'>
          <Col xs={6} md={4} lg={2}>
            <SelectInput
              control={control}
              defaultValue={'Cheltuieli'}
              name={`costs[${index}].cost`}
            />
          </Col>
          <Col xs={6} md={4} lg={2}>
            <NumberInput
              control={control}
              placeholder={'Unități'}
              defaultValue={''}
              name={`costs[${index}].units`}
            />
          </Col>
          <Col xs={6} md={4} lg={2}>
            <NumberInput
              control={control}
              placeholder={'Cantitate(1)'}
              defaultValue={''}
              name={`costs[${index}].quantity_1`}
            />
          </Col>
          <Col xs={6} md={4} lg={2}>
            <NumberInput
              control={control}
              placeholder={'Cantitate(total)'}
              defaultValue={0}
              name={`costs[${index}].quantity_total`}
              readOnly={true}
            />
          </Col>
          <Col xs={6} md={4} lg={2}>
            <NumberInput
              control={control}
              placeholder={'Preț'}
              defaultValue={0}
              name={`costs[${index}].price`}
              readOnly={true}
            />
          </Col>
          <Col xs={6} md={4} lg={2}>
            <NumberInput
              control={control}
              readOnly={true}
              placeholder={'Suma'}
              defaultValue={0}
              name={`costs[${index}].sum`}
            />
          </Col>
        </Row>
      ))}
      <h4 className='mt-4 text-end'>Total: 0</h4>
    </Row>
  );
};

export default Cost;
