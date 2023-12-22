import React from 'react';
import { Col, Container, Row } from 'react-bootstrap';
import SearchInput from '../../components/common/inputs/search_input/SearchInput';
import CustomTable from '../../components/common/custom_table/CustomTable';

const Costs = () => {
  const tableColumns = ['nr', 'cost', 'Un.m', 'Preț(1)'];

  const tableRows = [
    // {
    //   nr: '1',
    //   cost: 'Vopsire',
    //   'Un.m': 'bucata',
    //   'Preț(1)': '20 lei',
    // },
  ];

  const inputs = [];

  return (
    <section className='costs'>
      <Container fluid='xl'>
        <h2 className='mb-3'>Cheltuieli</h2>

        <Row className='g-2 mb-4'>
          <Col xs={12}>
            <SearchInput placeholder={'Caută...'} />
          </Col>
        </Row>

        <Row>
          <CustomTable
            rows={tableRows}
            cols={tableColumns}
            modal={true}
            form={<input type='text' />}
          />
        </Row>
      </Container>
    </section>
  );
};

export default Costs;
