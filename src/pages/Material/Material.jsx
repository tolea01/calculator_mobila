import React from 'react';
import MaterialPageStyles from './Material.css';
import { Col, Container, Row } from 'react-bootstrap';
import SearchInput from '../../components/Inputs/SearchInput/SearchInput';
import SearchButton from '../../components/Buttons/SearchButton/SearchButton';
import CustomTable from '../../components/CustomTable/CustomTable';
import CustomPagination from '../../components/CustomPagination/CustomPagination';
import TextInput from '../../components/Inputs/TextInput/TextInput';
import SelectInput from '../../components/Inputs/SelectInput/SelectInput';
import NumberInput from '../../components/Inputs/NumberInput/NumberInput';
import { useForm } from 'react-hook-form';

const Material = () => {
  const tableColumns = ['nr', 'Material', 'Un.m', 'Preț(1)'];

  const tableRows = [
    // {
    //   nr: '1',
    //   Material: 'PAL',
    //   Detaliu: 'Carcas',
    //   'Un.m': 'litru',
    //   'Preț(1)': '20 lei',
    // },
  ];

  const inputs = [
    <TextInput placeholder={'Material'} value={'dsaadsaddas'} />,
    <TextInput placeholder={'Detaliu'} />,
    <SelectInput measureUnit={true} placeholder={'Un.m'} />,
    <NumberInput placeholder={'Preț(1)'} />,
  ];

  return (
    <section className='materials'>
      <Container fluid='xl'>
        <h2 className='mb-3'>Materiale</h2>

        <Row className='g-2 mb-4'>
          <Col xs={8} md={10}>
            <SearchInput placeholder={'Caută...'} />
          </Col>
          <Col xs={4} md={2}>
            <SearchButton />
          </Col>
        </Row>

        <Row>
          <CustomTable
            rows={tableRows}
            cols={tableColumns}
            modal={true}
            inputs={inputs}
          />
        </Row>

        <Row className='m-0'>
          <CustomPagination className='d-flex justify-content-end' />
        </Row>
      </Container>
    </section>
  );
};

export default Material;
