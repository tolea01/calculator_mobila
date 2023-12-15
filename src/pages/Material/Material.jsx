import React, { useEffect, useState } from 'react';
import { Col, Container, Row } from 'react-bootstrap';
import SearchInput from '../../components/common/Inputs/SearchInput/SearchInput';
import SearchButton from '../../components/common/Buttons/SearchButton/SearchButton';
import CustomTable from '../../components/modules/CustomTable/CustomTable';
import MaterialFormInputs from './MaterialFormInputs/MaterialFormInputs';
import useAxios from '../../utils/hooks/useAxios';

const Material = (props) => {
  const { error, isLoading, response, fetchData } = useAxios();
  const [refreshData, setRefreshData] = useState(false);

  useEffect(() => {
    if (!response?.data || refreshData) {
      fetchData('http://localhost:1337/api/materials', 'get');
      setRefreshData(false);
    }
  }, [response?.data, refreshData]);

  const loadData = () => setRefreshData(true);

  const tableColumns = ['Nr', 'Material', 'Un.m', 'Preț(1)'];
  const tableRows = response?.data || [];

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
            form={<MaterialFormInputs setRefreshData={setRefreshData} />}
            name={'Materiale'}
            load={loadData}
          />
        </Row>
        {error && <div className='text-danger text-center'>Eroare la primirea datelor!!!</div>}
      </Container>
    </section>
  );
};

export default Material;
