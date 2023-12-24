import React, { useEffect, useState } from 'react';
import { Col, Container, Row } from 'react-bootstrap';
import SearchInput from '../../components/common/inputs/search_input/SearchInput';
import CustomTable from '../../components/common/custom_table/CustomTable';
import DataHandler from './MaterialForm/DataHandler';
import useAxios from '../../utils/hooks/useAxios';

const Index = (props) => {
  const { error, isLoading, response, fetchData } = useAxios();
  const [refreshData, setRefreshData] = useState(false);
  const [searchValue, setSearchValue] = useState('');

  useEffect(() => {
    if (!response?.data.data || refreshData) {
      fetchData('http://localhost:1337/api/materials', 'get');
      setRefreshData(false);
    }
  }, [response?.data, refreshData]);

  const filteredRows =
    response?.data.data.filter((data) =>
      data.attributes.material_name.toLowerCase().includes(searchValue.toLowerCase()),
    ) || [];

  const tableColumns = ['Nr', 'Index', 'Un.m', 'Preț(1)'];

  return (
    <section className='materials'>
      <Container fluid='xl'>
        <h2 className='mb-3'>Materiale</h2>

        <Row className='g-2 mb-4'>
          <Col xs={12}>
            <SearchInput
              placeholder={'Caută...'}
              onChange={(e) => setSearchValue(e.target.value)}
              value={searchValue}
            />
          </Col>
        </Row>

        <Row>
          <CustomTable
            rows={filteredRows}
            cols={tableColumns}
            modal={true}
            form={<DataHandler setRefreshData={setRefreshData} />}
            name={'Materiale'}
            setRefreshData={setRefreshData}
          />
        </Row>
        {error && (
          <div className='text-danger text-center'>Eroare la primirea datelor!!!</div>
        )}
      </Container>
    </section>
  );
};

export default Index;
