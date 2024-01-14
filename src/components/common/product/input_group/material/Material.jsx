import React, { useEffect, useState } from 'react';
import { Button, Col, Row } from 'react-bootstrap';
import SelectInput from '../../../inputs/select_input/SelectInput';
import NumberInput from '../../../inputs/number_input/NumberInput';
import './Material.css';
import { useFieldArray } from 'react-hook-form';
import { FaMinus, FaPlus } from 'react-icons/fa';
import useAxios from '../../../../../utils/hooks/useAxios';

const Material = ({ form }) => {
  const { fetchData, error } = useAxios();
  const SERVER_URL = process.env.REACT_APP_SERVER_URL;
  const [materialList, setMaterialList] = useState([]);
  const [disabledFields, setDisabledFields] = useState([]);
  const materialSelectOptions = materialList.map((item) => item.attributes.material_name);
  const { fields, append, remove } = useFieldArray({
    control: form.control,
    name: 'materials',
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

  const calculateTotalMaterialPrice = () => {
    let total = fields.reduce((acc, field, index) => {
      const sumValue = parseFloat(form.getValues(`materials[${index}].sum`)) || 0;
      return acc + sumValue;
    }, 0);
    form.setValue('materialTotalPrice', total.toFixed(2));
  };

  const calculateSum = (index) => {
    const materialValue = form.getValues(`materials[${index}].material`);
    const selectedMaterial = materialList.find(
      (item) => item.attributes.material_name === materialValue,
    );

    if (!selectedMaterial) return;

    const { unit_price: materialPrice, measure_unit: measureUnit } =
      selectedMaterial.attributes;

    form.setValue(`materials[${index}].price`, materialPrice);
    form.setValue(`materials[${index}].measure_unit`, measureUnit);

    const materialFieldValues = form.getValues(`materials[${index}]`) || {};

    const getValue = (fieldName, defaultValue = undefined) => {
      return parseFloat(materialFieldValues[fieldName]) || defaultValue;
    };

    const L = getValue('L');
    const H = getValue('H');
    const l = getValue('l');
    const units = getValue('units', 0);
    const quantity1 = getValue('quantity_1', 0);

    let quantityTotal = 0;
    let sum = 0;
    let isDisabled = false;

    switch (measureUnit) {
      case 'm2':
        if (typeof L === 'undefined' || typeof H === 'undefined') {
          quantityTotal = quantity1 * units;
        } else {
          quantityTotal = L * H * units;
          form.setValue(`materials[${index}].quantity_1`, L * H);
        }
        sum = materialPrice * quantityTotal;
        break;
      case 'm3':
        if (
          typeof L === 'undefined' ||
          typeof H === 'undefined' ||
          typeof l === 'undefined'
        ) {
          quantityTotal = quantity1 * units;
        } else {
          quantityTotal = L * H * l * units;
          form.setValue(`materials[${index}].quantity_1`, (L * H * l).toFixed(1));
        }
        sum = materialPrice * quantityTotal;
        break;
      case 'l':
      case 'bucată':
      case 'm/l':
        isDisabled = true;
        sum = materialPrice * quantity1;
        break;
      default:
        isDisabled = false;
        break;
    }

    form.setValue(`materials[${index}].total_quantity`, quantityTotal.toFixed(2));
    form.setValue(`materials[${index}].sum`, sum.toFixed(2));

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
              options={materialSelectOptions}
              name={`materials[${index}].material`}
              onSelectChange={() => calculateSum(index)}
              label={'Material'}
            />
          </Col>
          <Col xs={6} md={4} lg={2}>
            <SelectInput
              control={form.control}
              defaultValue={'Un.m'}
              name={`materials[${index}].measure_unit`}
              label={'Unitate măsură'}
              disabled={true}
            />
          </Col>
          <Col xs={6} md={4} lg={2}>
            <NumberInput
              control={form.control}
              placeholder={'L'}
              defaultValue={''}
              name={`materials[${index}].L`}
              onInputChange={() => calculateSum(index)}
              label={'Lungimea'}
              disabled={disabledFields[index]}
            />
          </Col>
          <Col xs={6} md={4} lg={2}>
            <NumberInput
              control={form.control}
              placeholder={'H'}
              defaultValue={''}
              name={`materials[${index}].H`}
              onInputChange={() => calculateSum(index)}
              label={'Înălțimea'}
              disabled={disabledFields[index]}
            />
          </Col>
          <Col xs={6} md={4} lg={2}>
            <NumberInput
              control={form.control}
              placeholder={'l'}
              name={`materials[${index}].l`}
              onInputChange={() => calculateSum(index)}
              label={'Lățimea(grosimea)'}
              disabled={disabledFields[index]}
            />
          </Col>
          <Col xs={6} md={4} lg={2}>
            <NumberInput
              control={form.control}
              placeholder={'Unități'}
              defaultValue={''}
              name={`materials[${index}].units`}
              onInputChange={() => calculateSum(index)}
              label={'Unități'}
              disabled={disabledFields[index]}
            />
          </Col>
          <Col xs={6} md={4} lg={2}>
            <NumberInput
              control={form.control}
              placeholder={'Cantitatea'}
              defaultValue={''}
              name={`materials[${index}].quantity_1`}
              onInputChange={() => calculateSum(index)}
              label={'Cantitate(bucată)'}
            />
          </Col>
          <Col xs={6} md={4} lg={2}>
            <NumberInput
              control={form.control}
              placeholder={'Cantitate(total)'}
              defaultValue={0}
              name={`materials[${index}].total_quantity`}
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
              name={`materials[${index}].price`}
              label={'Preț'}
            />
          </Col>
          <Col xs={6} md={4} lg={2}>
            <NumberInput
              control={form.control}
              disabled={true}
              placeholder={'Suma'}
              defaultValue={0}
              name={`materials[${index}].sum`}
              label={'Suma'}
            />
          </Col>
          <hr className='mt-4' />
        </Row>
      ))}
      <Row className='d-flex justify-content-end mt-2'>
        <Col xs={6} md={2}>
          <NumberInput
            control={form.control}
            disabled={true}
            name={'materialTotalPrice'}
            label={'Total(lei)'}
            defaultValue={0}
          />
        </Col>
      </Row>
    </Row>
  );
};

export default Material;
