import React, { useEffect, useState } from 'react';
import './Service.css';
import { Button, Col, Row } from 'react-bootstrap';
import { useFieldArray } from 'react-hook-form';
import SelectInput from '../../../inputs/select_input/SelectInput';
import NumberInput from '../../../inputs/number_input/NumberInput';
import { FaMinus, FaPlus } from 'react-icons/fa';
import useAxios from '../../../../../utils/hooks/useAxios';

const Service = ({ form, name }) => {
  const { fetchData, error } = useAxios();
  const SERVER_URL = process.env.REACT_APP_SERVER_URL;
  const [serviceList, setServiceList] = useState([]);
  const [disabledFields, setDisabledFields] = useState([]);
  const serviceSelectOptions = serviceList.map((item) => item.attributes.service_name);
  const { fields, append, remove } = useFieldArray({
    control: form.control,
    name,
  });

  useEffect(() => {
    fetchData(`${SERVER_URL}/services`)
      .then((response) => {
        if (response && response.data && response.data.data) {
          setServiceList(response.data.data);
        }
      })
      .catch((error) => {
        console.error(error);
      });
  }, []);

  const calculateTotalServicePrice = () => {
    let total = fields.reduce((acc, field, index) => {
      const sumValue = parseFloat(form.getValues(`${name}[${index}].sum`)) || 0;
      return acc + sumValue;
    }, 0);

    const reductionPercentage =
      parseFloat(form.getValues(`${name}.serviceTotalPriceReduction`)) || 0;

    const reductionAmount = (total * reductionPercentage) / 100;
    total -= reductionAmount;

    form.setValue(`${name}.serviceTotalPriceReduction`, reductionPercentage);
    form.setValue(`${name}.serviceTotalPrice`, total.toFixed(2));
  };

  const calculateSum = (index) => {
    const serviceValue = form.getValues(`${name}[${index}].service`);
    const selectedService = serviceList.find(
      (item) => item.attributes.service_name === serviceValue,
    );

    if (!selectedService) return;

    const { unit_price: servicePrice, measure_unit: measureUnit } =
      selectedService.attributes;

    form.setValue(`${name}[${index}].price`, servicePrice);
    form.setValue(`${name}[${index}].measure_unit`, measureUnit);

    const serviceFieldValues = form.getValues(`${name}[${index}]`) || {};

    const getValue = (fieldName) => {
      const value = parseFloat(serviceFieldValues[fieldName]);
      return isNaN(value) ? 0 : value;
    };

    const L = getValue('L');
    const H = getValue('H');
    const l = getValue('l');
    const units = getValue('units');
    const quantity1 = getValue('quantity_1');

    let quantityTotal = 0;
    let sum = 0;
    let isDisabled = false;

    switch (measureUnit) {
      case 'm2':
        if (L === 0 || H === 0) {
          quantityTotal = quantity1 * units;
        } else {
          quantityTotal = L * H * units;
          form.setValue(`${name}[${index}].quantity_1`, (L * H).toFixed(2));
        }
        sum = servicePrice * quantityTotal;
        break;
      case 'm3':
        if (L === 0 || H === 0 || l === 0) {
          quantityTotal = quantity1 * units;
        } else {
          quantityTotal = L * H * l * units;
          form.setValue(`${name}[${index}].quantity_1`, (L * H * l).toFixed(2));
        }
        sum = servicePrice * quantityTotal;
        break;
      case 'l':
      case 'bucată':
      case 'm/l':
        isDisabled = true;
        sum = servicePrice * quantity1;
        break;
      default:
        isDisabled = false;
        break;
    }

    form.setValue(`${name}[${index}].total_quantity`, quantityTotal.toFixed(2));
    form.setValue(`${name}[${index}].sum`, sum.toFixed(2));

    setDisabledFields((prevDisabledFields) => ({
      ...prevDisabledFields,
      [index]: isDisabled,
    }));

    calculateTotalServicePrice();
  };

  return (
    <Row className='mb-3 g-2  border border-primary p-3 mt-4'>
      <div className='d-flex align-items-center mb-3 text-muted fs-4'>
        Servicii
        <Button className='ms-2' variant='primary' onClick={() => append({})} size='sm'>
          <FaPlus />
        </Button>
      </div>

      {error && (
        <div className='text-danger text-center'>Eroare la primirea serviciilor!!!</div>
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
                calculateTotalServicePrice();
              }}
              size='sm'
            >
              <FaMinus />
            </Button>
          </div>
          <Col xs={6} md={4} lg={2}>
            <SelectInput
              control={form.control}
              defaultValue={'Serviciu'}
              options={serviceSelectOptions}
              onSelectChange={() => calculateSum(index)}
              label={'Serviciu'}
              name={`${name}[${index}].service`}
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
              placeholder={'L'}
              defaultValue={0}
              onInputChange={() => calculateSum(index)}
              label={'Lungimea'}
              disabled={disabledFields[index]}
              name={`${name}[${index}].L`}
            />
          </Col>
          <Col xs={6} md={4} lg={2}>
            <NumberInput
              control={form.control}
              placeholder={'H'}
              defaultValue={0}
              onInputChange={() => calculateSum(index)}
              label={'Înălțimea'}
              disabled={disabledFields[index]}
              name={`${name}[${index}].H`}
            />
          </Col>
          <Col xs={6} md={4} lg={2}>
            <NumberInput
              control={form.control}
              placeholder={'l'}
              defaultValue={0}
              onInputChange={() => calculateSum(index)}
              label={'Lățimea(grosimea)'}
              disabled={disabledFields[index]}
              name={`${name}[${index}].l`}
            />
          </Col>
          <Col xs={6} md={4} lg={2}>
            <NumberInput
              control={form.control}
              placeholder={'Unități'}
              defaultValue={0}
              onInputChange={() => calculateSum(index)}
              label={'Unități'}
              disabled={disabledFields[index]}
              name={`${name}[${index}].units`}
            />
          </Col>
          <Col xs={6} md={4} lg={2}>
            <NumberInput
              control={form.control}
              placeholder={'Cantitatea'}
              defaultValue={0}
              onInputChange={() => calculateSum(index)}
              label={'Cantitate(bucată)'}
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
              label={'Preț'}
              disabled={true}
              name={`${name}[${index}].price`}
            />
          </Col>
          <Col xs={6} md={4} lg={2}>
            <NumberInput
              control={form.control}
              placeholder={'Suma'}
              defaultValue={0}
              disabled={true}
              label={'Suma'}
              name={`${name}[${index}].sum`}
            />
          </Col>
          <hr className='mt-4' />
        </Row>
      ))}
      <Row className='d-flex justify-content-end mt-2'>
        <Col xs={6} md={2}>
          <NumberInput
            control={form.control}
            label={'Reducere(%)'}
            defaultValue={0}
            onInputChange={() => calculateTotalServicePrice()}
            name={`${name}.serviceTotalPriceReduction`}
          />
        </Col>
        <Col xs={6} md={2}>
          <NumberInput
            control={form.control}
            disabled={true}
            label={'Total(lei)'}
            defaultValue={0}
            name={`${name}.serviceTotalPrice`}
          />
        </Col>
      </Row>
    </Row>
  );
};

export default Service;
