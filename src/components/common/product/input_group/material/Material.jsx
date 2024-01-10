import React, { useEffect, useState } from 'react';
import { Button, Col, Row } from 'react-bootstrap';
import SelectInput from '../../../inputs/select_input/SelectInput';
import NumberInput from '../../../inputs/number_input/NumberInput';
import MaterialsInputStyles from './Material.css';
import { useFieldArray } from 'react-hook-form';
import { FaMinus, FaPlus } from 'react-icons/fa';
import useAxios from '../../../../../utils/hooks/useAxios';

const Material = ({ form }) => {
  const { fetchData, error } = useAxios();
  const SERVER_URL = process.env.REACT_APP_SERVER_URL;
  const [materialList, setMaterialList] = useState([]);
  const [detailList, setDetailList] = useState([]);
  const materialSelectOptions = materialList.map((item) => item.attributes.material_name);
  const detailSelectOption = detailList.map((item) => item.attributes.detail_name);
  const { fields, append, remove } = useFieldArray({
    control: form.control,
    name: 'materials',
  });

  useEffect(() => {
    fetchData(`${SERVER_URL}/materials`).then((response) =>
      setMaterialList(response.data.data),
    );

    fetchData(`${SERVER_URL}/details`).then((response) =>
      setDetailList(response.data.data),
    );
  }, []);

  const calculateTotalMaterialPrice = () => {
    let total = 0;
    fields.forEach((field, index) => {
      const sumValue = parseFloat(form.getValues(`materials[${index}].sum`)) || 0;
      total += sumValue;
    });
    form.setValue('materialTotalPrice', total);
  };

  const calculateSum = (index) => {
    const materialValue = form.getValues(`materials[${index}].material`);
    const detailValue = form.getValues(`materials[${index}].detail`);

    const selectedMaterial = materialList.find(
      (item) => item.attributes.material_name === materialValue,
    );

    const selectedDetail = detailList.find(
      (item) => item.attributes.detail_name === detailValue,
    );

    if (selectedMaterial && selectedDetail) {
      const totalPrice =
        selectedMaterial.attributes.unit_price + selectedDetail.attributes.unit_price;
      const measureUnit = selectedMaterial.attributes.measure_unit;
      form.setValue(`materials[${index}].price`, totalPrice);
      form.setValue(`materials[${index}].measure_unit`, measureUnit);

      const L = parseFloat(form.getValues(`materials[${index}].L`)) || 0;
      const H = parseFloat(form.getValues(`materials[${index}].H`)) || 0;
      const units = parseFloat(form.getValues(`materials[${index}].units`)) || 0;
      const quantity1 = parseFloat(form.getValues(`materials[${index}].quantity_1`)) || 0;

      const sum = totalPrice * (L + H) * units * quantity1;
      form.setValue(`materials[${index}].sum`, sum);
    }

    calculateTotalMaterialPrice();
  };

  const handleRemoveField = () => {
    remove(0);
    calculateTotalMaterialPrice();
  };

  return (
    <Row className='mb-3 g-2  border border-primary p-3 mt-4'>
      <div className='d-flex align-items-center mb-3 text-muted fs-4'>
        Materiale
        <Button className='ms-2' variant='primary' onClick={() => append({})} size='sm'>
          <FaPlus />
        </Button>
        <Button className='ms-2' variant='danger' onClick={handleRemoveField} size='sm'>
          <FaMinus />
        </Button>
      </div>

      {fields.map((field, index) => (
        <Row key={field.id} className='g-3'>
          <Col xs={6} md={4} lg={2}>
            <SelectInput
              control={form.control}
              defaultValue={'Detaliu'}
              options={detailSelectOption}
              name={`materials[${index}].detail`}
              onSelectChange={() => calculateSum(index)}
              label={'Detaliu'}
            />
          </Col>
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
            />
          </Col>
          <Col xs={6} md={4} lg={2}>
            <NumberInput
              control={form.control}
              placeholder={'l'}
              defaultValue={0}
              name={`materials[${index}].l`}
              onInputChange={() => calculateSum(index)}
              label={'Lățimea'}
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
            />
          </Col>
          <Col xs={6} md={4} lg={2}>
            <NumberInput
              control={form.control}
              placeholder={'Cantitate(1)'}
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
              readOnly={true}
              label={'Cantitate(total)'}
            />
          </Col>
          <Col xs={6} md={4} lg={2}>
            <NumberInput
              control={form.control}
              readOnly={true}
              placeholder={'Preț'}
              defaultValue={0}
              name={`materials[${index}].price`}
              label={'Preț'}
            />
          </Col>
          <Col xs={6} md={4} lg={2}>
            <NumberInput
              control={form.control}
              readOnly={true}
              placeholder={'Suma'}
              defaultValue={0}
              name={`materials[${index}].sum`}
              label={'Suma'}
            />
          </Col>
          <hr />
        </Row>
      ))}
      <Row className='d-flex justify-content-end mt-2'>
        <Col xs={6} md={2}>
          <NumberInput
            control={form.control}
            readOnly={true}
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
