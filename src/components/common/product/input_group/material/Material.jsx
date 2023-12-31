import React, { useEffect, useState } from 'react';
import { Button, Col, Row } from 'react-bootstrap';
import SelectInput from '../../../inputs/select_input/SelectInput';
import NumberInput from '../../../inputs/number_input/NumberInput';
import MaterialsInputStyles from './Material.css';
import { useFieldArray, useFormContext } from 'react-hook-form';
import { FaMinus, FaPlus } from 'react-icons/fa';
import useAxios from '../../../../../utils/hooks/useAxios';

const Material = ({ control }) => {
  const { fetchData, error } = useAxios();
  const SERVER_URL = process.env.REACT_APP_SERVER_URL;
  const [materials, setMaterials] = useState([]);
  const [details, setDetails] = useState([]);
  const materialSelectOptions = materials.map((item) => item.attributes.material_name);
  const detailSelectOption = details.map((item) => item.attributes.detail_name);
  const [selectedMaterialPrice, setSelectedMaterialPrice] = useState(0);
  const { fields, append, remove } = useFieldArray({
    control: control,
    name: 'materials',
  });

  useEffect(() => {
    fetchData(`${SERVER_URL}/materials`).then((response) =>
      setMaterials(response.data.data),
    );

    fetchData(`${SERVER_URL}/details`).then((response) => setDetails(response.data.data));
  }, []);

  const handleSelectMaterial = (selectedMaterial) => {
    const selectedMaterialData = materials.find(
      (item) => item.attributes.material_name === selectedMaterial,
    );
    const price = selectedMaterialData?.attributes.unit_price || 0;
    setSelectedMaterialPrice(price);
  };

  console.log(control._formValues.materials);

  if (error) {
    return <div className='text-danger'>Eroare la primirea datelor!</div>;
  }

  return (
    <Row className='mb-3 g-2  border border-primary p-3 mt-4'>
      <div className='d-flex align-items-center mb-3 text-muted fs-4'>
        Materiale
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
              defaultValue={'Material'}
              options={materialSelectOptions}
              name={`materials[${index}].material`}
            />
          </Col>
          <Col xs={6} md={4} lg={2}>
            <SelectInput
              control={control}
              defaultValue={'Detaliu'}
              options={detailSelectOption}
              name={`materials[${index}].detail`}
            />
          </Col>
          <Col xs={6} md={4} lg={2}>
            <SelectInput
              control={control}
              defaultValue={'Un.m'}
              name={`materials[${index}].measure_unit`}
            />
          </Col>
          <Col xs={6} md={4} lg={2}>
            <NumberInput
              control={control}
              placeholder={'L'}
              defaultValue={''}
              name={`materials[${index}].L`}
            />
          </Col>
          <Col xs={6} md={4} lg={2}>
            <NumberInput
              control={control}
              placeholder={'H'}
              defaultValue={''}
              name={`materials[${index}].H`}
            />
          </Col>
          <Col xs={6} md={4} lg={2}>
            <NumberInput
              control={control}
              placeholder={'Unități'}
              defaultValue={''}
              name={`materials[${index}].units`}
            />
          </Col>
          <Col xs={6} md={4} lg={2}>
            <NumberInput
              control={control}
              placeholder={'Cantitate(1)'}
              defaultValue={''}
              name={`materials[${index}].quantity_1`}
            />
          </Col>
          <Col xs={6} md={4} lg={2}>
            <NumberInput
              control={control}
              placeholder={'Cantitate(total)'}
              defaultValue={0}
              name={`materials[${index}].total_quantity`}
              readOnly={true}
            />
          </Col>
          <Col xs={6} md={4} lg={2}>
            <NumberInput
              control={control}
              readOnly={true}
              placeholder={'Preț'}
              defaultValue={0}
              name={`materials[${index}].price`}
            />
          </Col>
          <Col xs={6} md={4} lg={2}>
            <NumberInput
              control={control}
              readOnly={true}
              placeholder={'Suma'}
              defaultValue={0}
              name={`materials[${index}].sum`}
            />
          </Col>
        </Row>
      ))}
      <h4 className='mt-4 text-end'>Total: 0</h4>
    </Row>
  );
};

export default Material;
