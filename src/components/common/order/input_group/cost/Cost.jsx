import React, { useEffect, useState } from 'react';
import { Button, Col, Row } from 'react-bootstrap';
import SelectInput from '../../../inputs/select_input/SelectInput';
import NumberInput from '../../../inputs/number_input/NumberInput';
import { useFieldArray } from 'react-hook-form';
import { FaMinus, FaPlus } from 'react-icons/fa';
import useAxios from '../../../../../utils/hooks/useAxios';

const Cost = ({ form, name }) => {
  const { fetchData, error } = useAxios();
  const SERVER_URL = process.env.REACT_APP_SERVER_URL;
  const [costList, setCostList] = useState([]);
  const costSelectOptions = costList.map((item) => item.attributes.cost_name);
  const { fields, append, remove } = useFieldArray({
    control: form.control,
    name,
  });

  useEffect(() => {
    fetchData(`${SERVER_URL}/costs`)
      .then((response) => {
        if (response && response.data && response.data.data) {
          setCostList(response.data.data);
        }
      })
      .catch((error) => {
        console.error(error);
      });
  }, []);

  useEffect(() => {
    calculateTotalCostPrice();
  }, []);

  const calculateTotalCostPrice = () => {
    let total = fields.reduce((acc, field, index) => {
      const sumValue = parseFloat(form.getValues(`${name}[${index}].sum`)) || 0;
      return acc + sumValue;
    }, 0);
    form.setValue(`${name}.costTotalPrice`, total.toFixed(2));
  };

  const calculateSum = (index) => {
    const costValue = form.getValues(`${name}[${index}].cost`);
    const selectedCost = costList.find((item) => item.attributes.cost_name === costValue);

    if (!selectedCost) return;

    const { unit_price: costPrice, measure_unit: measureUnit } = selectedCost.attributes;

    form.setValue(`${name}[${index}].price`, costPrice);
    form.setValue(`${name}[${index}].measure_unit`, measureUnit);

    const costFieldValues = form.getValues(`${name}[${index}]`) || {};

    const getValue = (fieldName) => {
      const value = parseFloat(costFieldValues[fieldName]);
      return isNaN(value) ? 0 : value;
    };

    const quantity1 = getValue('quantity_1');

    let quantityTotal = 0;
    let sum = 0;

    switch (measureUnit) {
      case 'l':
      case 'bucata':
      case 'm/l':
      case 'km':
        sum = costPrice * quantity1;
        break;
      default:
        break;
    }

    form.setValue(`${name}[${index}].total_quantity`, quantityTotal.toFixed(2));
    form.setValue(`${name}[${index}].sum`, sum.toFixed(2));

    calculateTotalCostPrice();
  };

  return (
    <Row className='mb-3 g-2  border border-primary p-3 mt-4'>
      <div className='d-flex align-items-center mb-3 text-muted fs-4'>
        Cheltuieli
        <Button className='ms-2' variant='primary' onClick={() => append({})} size='sm'>
          <FaPlus />
        </Button>
      </div>

      {error && (
        <div className='text-danger text-center'>Eroare la primirea cheltuielilor!!!</div>
      )}

      {fields.map((field, index) => (
        <Row key={field.id} className='g-2'>
          <hr />
          <div className='d-flex align-items-center text-muted fs-4'>
            <Button
              className='ms-2'
              variant='primary'
              onClick={() => append({})}
              size='sm'
            >
              <FaPlus />
            </Button>
            <Button
              className='ms-2'
              variant='danger'
              onClick={() => {
                remove(index);
                calculateTotalCostPrice();
              }}
              size='sm'
            >
              <FaMinus />
            </Button>
          </div>
          <Col xs={6} md={4} lg={2}>
            <SelectInput
              control={form.control}
              defaultValue={'Cheltuieli'}
              options={costSelectOptions}
              onSelectChange={() => calculateSum(index)}
              label={'Cheltuieli'}
              name={`${name}[${index}].cost`}
            />
          </Col>
          <Col xs={6} md={4} lg={2}>
            <SelectInput
              control={form.control}
              defaultValue={'Un.m'}
              label={'Unitate măsură'}
              disabled={true}
              name={`${name}[${index}].measure_unit`}
            />
          </Col>
          <Col xs={6} md={4} lg={2}>
            <NumberInput
              control={form.control}
              placeholder={'Cantitatea'}
              defaultValue={0}
              onInputChange={() => calculateSum(index)}
              label={`Cantitate(${form.getValues(`${name}[${index}].measure_unit`)})`}
              name={`${name}[${index}].quantity_1`}
            />
          </Col>
          <Col xs={6} md={4} lg={2}>
            <NumberInput
              control={form.control}
              placeholder={'Cantitate(total)'}
              defaultValue={0}
              disabled={true}
              label={'Cantitate(total)'}
              name={`${name}[${index}].total_quantity`}
            />
          </Col>
          <Col xs={6} md={4} lg={2}>
            <NumberInput
              control={form.control}
              placeholder={'Preț'}
              defaultValue={0}
              disabled={true}
              label={'Preț'}
              name={`${name}[${index}].price`}
            />
          </Col>
          <Col xs={6} md={4} lg={2}>
            <NumberInput
              control={form.control}
              disabled={true}
              placeholder={'Suma'}
              defaultValue={0}
              label={'Suma'}
              name={`${name}[${index}].sum`}
            />
          </Col>
          <hr className='mt-4' />
        </Row>
      ))}
      <Row className='d-flex justify-content-end mt-2 ms-0 me-0 p-0'>
        <Col xs={6} md={2}>
          <NumberInput
            control={form.control}
            disabled={true}
            label={'Total(lei)'}
            defaultValue={0}
            name={`${name}.costTotalPrice`}
          />
        </Col>
      </Row>
    </Row>
  );
};

export default Cost;
