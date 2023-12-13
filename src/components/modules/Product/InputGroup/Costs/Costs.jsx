import React from 'react';
import { Col, Row } from 'react-bootstrap';
import SelectInput from '../../../../common/Inputs/SelectInput/SelectInput';
import NumberInput from '../../../../common/Inputs/NumberInput/NumberInput';

const Costs = (props) => {
  const measureUnitSelect = ['m3', 'm2', 'bucată', 'litri'];
  return (
    <Row className='mb-3 g-2'>
      <Col xs={6} md={4} lg={2}>
        <SelectInput options={measureUnitSelect} defaultValue={'Cheltuieli'} />
      </Col>
      <Col xs={6} md={4} lg={2}>
        <NumberInput placeholder={'Unități'} />
      </Col>
      <Col xs={6} md={4} lg={2}>
        <NumberInput placeholder={'Cantitate(1)'} />
      </Col>
      <Col xs={6} md={4} lg={2}>
        <NumberInput placeholder={'Cantitate(total)'} />
      </Col>
      <Col xs={6} md={4} lg={2}>
        <NumberInput readOnly={true} placeholder={'Preț'} />
      </Col>
      <Col xs={6} md={4} lg={2}>
        <NumberInput readOnly={true} placeholder={'Suma'} />
      </Col>
    </Row>
  );
};

export default Costs;
