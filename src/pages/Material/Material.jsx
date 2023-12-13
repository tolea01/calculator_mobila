import React from 'react';
import MaterialPageStyles from './Material.css';
import { Col, Container, Row } from 'react-bootstrap';
import SearchInput from '../../components/common/Inputs/SearchInput/SearchInput';
import SearchButton from '../../components/common/Buttons/SearchButton/SearchButton';
import CustomTable from '../../components/modules/CustomTable/CustomTable';
import CustomPagination from '../../components/common/CustomPagination/CustomPagination';
import TextInput from '../../components/common/Inputs/TextInput/TextInput';
import SelectInput from '../../components/common/Inputs/SelectInput/SelectInput';
import NumberInput from '../../components/common/Inputs/NumberInput/NumberInput';
import { useForm } from 'react-hook-form';

const Material = () => {
  const tableColumns = ['nr', 'Material', 'Un.m', 'Preț(1)'];

  const tableRows = [
    // {
    //   nr: '1',
    //   Material: 'PAL',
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
      </Container>
    </section>
  );
};

export default Material;
