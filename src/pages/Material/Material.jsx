import React, { useEffect, useState } from 'react';
import { Col, Container, Row } from 'react-bootstrap';
import SearchInput from '../../components/common/Inputs/SearchInput/SearchInput';
import CustomTable from '../../components/modules/CustomTable/CustomTable';
import MaterialFormInputs from './MaterialFormInputs/MaterialFormInputs';
import useAxios from '../../utils/hooks/useAxios';

const Material = (props) => {
  const { error, isLoading, response, fetchData } = useAxios();
  const [refreshData, setRefreshData] = useState(false);
  const [searchValue, setSearchValue] = useState('');

  useEffect(() => {
    if (!response?.data || refreshData) {
      fetchData('http://localhost:1337/api/materials', 'get');
      setRefreshData(false);
    }
  }, [response?.data, refreshData]);

  const loadData = () => setRefreshData(true);

  const filteredRows = response?.data.filter(data =>
    data.attributes.material_name.toLowerCase().includes(searchValue.toLowerCase()),
  ) || [];

  const tableColumns = ['Nr', 'Material', 'Un.m', 'Preț(1)'];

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
