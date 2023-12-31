import React, { useEffect } from 'react';
import ServicesInputStyles from './Service.css';
import { Button, Col, Row } from 'react-bootstrap';
import { useFieldArray } from 'react-hook-form';
import SelectInput from '../../../inputs/select_input/SelectInput';
import NumberInput from '../../../inputs/number_input/NumberInput';
import { FaMinus, FaPlus } from 'react-icons/fa';
import useAxios from '../../../../../utils/hooks/useAxios';

const Service = ({ control }) => {
  const { fetchData, error, dataFromResponse } = useAxios();
  const SERVER_URL = process.env.REACT_APP_SERVER_URL;
  const { fields, append, remove } = useFieldArray({
    control: control,
    name: 'services',
  });

  // useEffect(() => {
  //   fetchData(`${SERVER_URL}/materials`);
  // }, []);
  //
  // console.log(dataFromResponse?.data);
  //
  // if (error) {
  //   return <div className='text-danger'>Eroare la primirea datelor!</div>;
  // }

  return (
    <Row className='mb-3 g-2  border border-primary p-3 mt-4'>
      <div className='d-flex align-items-center mb-3 text-muted fs-4'>
        Servicii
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
              defaultValue={'Serviciu'}
              name={`services[${index}].service`}
            />
          </Col>
          <Col xs={6} md={4} lg={2}>
            <SelectInput
              control={control}
              defaultValue={'Un.m'}
              name={`services[${index}].measure_unit`}
            />
          </Col>
          <Col xs={6} md={4} lg={2}>
            <NumberInput
              control={control}
              placeholder={'L'}
              defaultValue={''}
              name={`services[${index}].L`}
            />
          </Col>
          <Col xs={6} md={4} lg={2}>
            <NumberInput
              control={control}
              placeholder={'H'}
              defaultValue={''}
              name={`services[${index}].H`}
            />
          </Col>
          <Col xs={6} md={4} lg={2}>
            <NumberInput
              control={control}
              placeholder={'Unități'}
              defaultValue={''}
              name={`services[${index}].units`}
            />
          </Col>
          <Col xs={6} md={4} lg={2}>
            <NumberInput
              control={control}
              placeholder={'Cantitate(1)'}
              defaultValue={''}
              name={`services[${index}].quantity_1`}
            />
          </Col>
          <Col xs={6} md={4} lg={2}>
            <NumberInput
              control={control}
              readOnly={true}
              placeholder={'Cantitate(total)'}
              defaultValue={0}
              name={`services[${index}].quantity(total)`}
            />
          </Col>
          <Col xs={6} md={4} lg={2}>
            <NumberInput
              control={control}
              readOnly={true}
              placeholder={'Preț'}
              defaultValue={0}
              name={`services[${index}].price`}
            />
          </Col>
          <Col xs={6} md={4} lg={2}>
            <NumberInput
              control={control}
              readOnly={true}
              placeholder={'Suma'}
              defaultValue={0}
              name={`services[${index}].amount`}
            />
          </Col>
        </Row>
      ))}
      <h4 className='mt-4 text-end'>Total: 0</h4>
    </Row>
  );
};

export default Service;
