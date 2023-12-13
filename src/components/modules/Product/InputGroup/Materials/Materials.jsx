import React from 'react';
import { Col, Row } from 'react-bootstrap';
import SelectInput from '../../../../common/Inputs/SelectInput/SelectInput';
import NumberInput from '../../../../common/Inputs/NumberInput/NumberInput';
import MaterialsInputStyles from './Materials.css';

const Materials = () => {
  const measureUnitSelect = ['m3', 'm2', 'bucată', 'litri'];
  return (
    <Row className='mb-3 g-2'>
      <Col xs={6} md={4} lg={2}>
        <SelectInput options={measureUnitSelect} defaultValue={'Detaliu'} />
      </Col>
      <Col xs={6} md={4} lg={2}>
        <SelectInput options={measureUnitSelect} defaultValue={'Material'} />
      </Col>
      <Col xs={6} md={4} lg={2}>
        <SelectInput options={measureUnitSelect} defaultValue={'Un.m'} />
      </Col>
      <Col xs={6} md={4} lg={2}>
        <NumberInput placeholder={'L'} />
      </Col>
      <Col xs={6} md={4} lg={2}>
        <NumberInput placeholder={'H'} />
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

export default Materials;
