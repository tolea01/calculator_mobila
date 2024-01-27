import React, { useEffect, useState } from 'react';
import { Button, Col, Row } from 'react-bootstrap';
import SelectInput from '../../../inputs/select_input/SelectInput';
import NumberInput from '../../../inputs/number_input/NumberInput';
import './Material.css';
import { useFieldArray } from 'react-hook-form';
import { FaMinus, FaPlus } from 'react-icons/fa';
import useAxios from '../../../../../utils/hooks/useAxios';

const Material = ({ form, name }) => {
  const { fetchData, error } = useAxios();
  const SERVER_URL = process.env.REACT_APP_SERVER_URL;
  const [materialList, setMaterialList] = useState([]);
  const [disabledFields, setDisabledFields] = useState([]);
  const materialSectOptions = materialList.map((item) => item.attributes.material_name);
  const { fields, append, remove } = useFieldArray({
    control: form.control,
    name: name,
  });

  useEffect(() => {
    fetchData(`${SERVER_URL}/materials`)
      .then((response) => {
        if (response && response.data && response.data.data) {
          setMaterialList(response.data.data);
        }
      })
      .catch((error) => {
        console.error(error);
      });
  }, []);

  useEffect(() => {
    calculateTotalMaterialPrice();
  }, []);

  const calculateTotalMaterialPrice = () => {
    let total = fields.reduce((acc, field, index) => {
      const sumValue = parseFloat(form.getValues(`${name}[${index}].sum`)) || 0;
      return acc + sumValue;
    }, 0);

    form.setValue(`${name}.materialTotalPrice`, total.toFixed(2));
  };

  const calculateSum = (index) => {
    const materialValue = form.getValues(`${name}[${index}].material`);
    const selectedMaterial = materialList.find(
      (item) => item.attributes.material_name === materialValue,
    );

    if (!selectedMaterial) return;

    const { unit_price: materialPrice, measure_unit: measureUnit } =
      selectedMaterial.attributes;

    form.setValue(`${name}[${index}].price`, materialPrice);
    form.setValue(`${name}[${index}].measure_unit`, measureUnit);

    const materialFieldValues = form.getValues(`${name}[${index}]`) || {};

    const getValue = (fieldName) => {
      const value = parseFloat(materialFieldValues[fieldName]);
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
        sum = materialPrice * quantityTotal;
        break;
      case 'm3':
        if (L === 0 || H === 0 || l === 0) {
          quantityTotal = quantity1 * units;
        } else {
          quantityTotal = L * H * l * units;
          form.setValue(`${name}[${index}].quantity_1`, (L * H * l).toFixed(2));
        }
        sum = materialPrice * quantityTotal;
        break;
      case 'l':
      case 'bucata':
      case 'm/l':
        isDisabled = true;
        sum = materialPrice * quantity1;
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

    calculateTotalMaterialPrice();
  };

  return (
    <Row className='mb-3 g-2  border border-primary p-3 mt-4'>
      <div className='d-flex align-items-center mb-3 text-muted fs-4'>
        Materiale
        <Button className='ms-2' variant='primary' onClick={() => append({})} size='sm'>
          <FaPlus />
        </Button>
      </div>

      {error && (
        <div className='text-danger text-center'>Eroare la primirea materialelor!!!</div>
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
                calculateTotalMaterialPrice();
              }}
              size='sm'
            >
              <FaMinus />
            </Button>
          </div>
          <Col xs={6} md={4} lg={2}>
            <SelectInput
              control={form.control}
              defaultValue={'Material'}
              options={materialSectOptions}
              name={`${name}[${index}].material`}
              onSelectChange={() => calculateSum(index)}
              label={'Material'}
            />
          </Col>
          <Col xs={6} md={4} lg={2}>
            <SelectInput
              control={form.control}
              defaultValue={'Un.m'}
              name={`${name}[${index}].measure_unit`}
              label={'Unitate măsură'}
              disabled={true}
            />
          </Col>
          <Col xs={6} md={4} lg={2}>
            <NumberInput
              control={form.control}
              placeholder={'L'}
              defaultValue={0}
              name={`${name}[${index}].L`}
              onInputChange={() => calculateSum(index)}
              label={'Lungimea'}
              disabled={disabledFields[index]}
            />
          </Col>
          <Col xs={6} md={4} lg={2}>
            <NumberInput
              control={form.control}
              placeholder={'H'}
              defaultValue={0}
              name={`${name}[${index}].H`}
              onInputChange={() => calculateSum(index)}
              label={'Înălțimea'}
              disabled={disabledFields[index]}
            />
          </Col>
          <Col xs={6} md={4} lg={2}>
            <NumberInput
              control={form.control}
              placeholder={'l'}
              defaultValue={0}
              name={`${name}[${index}].l`}
              onInputChange={() => calculateSum(index)}
              label={'Lățimea(grosimea)'}
              disabled={disabledFields[index]}
            />
          </Col>
          <Col xs={6} md={4} lg={2}>
            <NumberInput
              control={form.control}
              placeholder={'Unități'}
              defaultValue={0}
              name={`${name}[${index}].units`}
              onInputChange={() => calculateSum(index)}
              label={'Unități'}
              disabled={disabledFields[index]}
            />
          </Col>
          <Col xs={6} md={4} lg={2}>
            <NumberInput
              control={form.control}
              placeholder={'Cantitatea'}
              defaultValue={0}
              name={`${name}[${index}].quantity_1`}
              onInputChange={() => calculateSum(index)}
              label={`Cantitate(${form.getValues(`${name}[${index}].measure_unit`)})`}
            />
          </Col>
          <Col xs={6} md={4} lg={2}>
            <NumberInput
              control={form.control}
              placeholder={'Cantitate(total)'}
              defaultValue={0}
              name={`${name}[${index}].total_quantity`}
              disabled={true}
              label={'Cantitate(total)'}
            />
          </Col>
          <Col xs={6} md={4} lg={2}>
            <NumberInput
              control={form.control}
              disabled={true}
              placeholder={'Preț'}
              defaultValue={0}
              name={`${name}[${index}].price`}
              label={'Preț'}
            />
          </Col>
          <Col xs={6} md={4} lg={2}>
            <NumberInput
              control={form.control}
              disabled={true}
              placeholder={'Suma'}
              defaultValue={0}
              name={`${name}[${index}].sum`}
              label={'Suma'}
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
            name={`${name}.materialTotalPrice`}
            label={'Total(lei)'}
            defaultValue={0}
          />
        </Col>
      </Row>
    </Row>
  );
};

export default Material;
