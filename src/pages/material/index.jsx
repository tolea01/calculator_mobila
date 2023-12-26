import React, { useEffect, useState } from 'react';
import { Col, Container, Row } from 'react-bootstrap';
import SearchInput from '../../components/common/inputs/search_input/SearchInput';
import CustomTable from '../../components/common/custom_table/CustomTable';
import useAxios from '../../utils/hooks/useAxios';

const Material = () => {
  const { error, dataFromResponse, fetchData } = useAxios();
  const [searchValue, setSearchValue] = useState('');
  const tableColumns = ['Nr', 'Material', 'Un.m', 'Preț(1)'];

  useEffect(() => {
    fetchData('http://localhost:1337/api/materials', 'get');
  }, []);

  const filteredRows =
    dataFromResponse?.data.filter((data) =>
      data.attributes.material_name.toLowerCase().includes(searchValue.toLowerCase()),
    ) || [];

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
            name={'Materiale'}
            pathToCreate={'/materials/create'}
            pathToEdit={'/materials/edit'}
          />
        </Row>

        {error && (
          <div className='text-danger text-center'>Eroare la primirea datelor!!!</div>
        )}
      </Container>
    </section>
  );
};

export default Material;
