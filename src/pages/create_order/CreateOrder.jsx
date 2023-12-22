import React, { useState } from 'react';
import { Button, Col, Container, Row } from 'react-bootstrap';
import { FaDownload, FaSave, FaTrash } from 'react-icons/fa';
import TextInput from '../../components/common/inputs/text_input/TextInput';
import SearchInput from '../../components/common/inputs/search_input/SearchInput';
import AddButton from '../../components/common/buttons/add_button/AddButton';
import Product from '../../components/common/product/Product';

const CreateOrder = (props) => {
  const [searchProduct, setSearchProduct] = useState('');
  const [products, setProducts] = useState([]);

  const handleSearchProductChange = (event) => {
    setSearchProduct(event.target.value);
  };

  const handleAddProduct = () => {
    if (searchProduct.trim() !== '') {
      setProducts([...products, searchProduct]);
    }
  };

  const handleKeyPress = (event) => {
    if (event.key === 'Enter') {
      handleAddProduct();
    }
  };

  const handleSubmitData = (data) => {
    console.log(data);
  };

  return (
    <section className='create-order'>
      <Container fluid='lg'>
        <h2 className='mb-3'>Crează comanda</h2>

        <Row className='mb-4 g-3'>
          <Col xs={12} md={4}>
            <TextInput placeholder={'Client'} />
          </Col>
          <Col xs={12} md={4}>
            <TextInput placeholder={'Adresa'} />
          </Col>
          <Col xs={12} md={4}>
            <TextInput placeholder={'Telefon'} />
          </Col>
        </Row>

        <Row className='g-2 mb-4'>
          <Col xs={8} md={10}>
            <TextInput
              placeholder={'Denumire produs'}
              onChange={handleSearchProductChange}
              onKeyPress={handleKeyPress}
            />
          </Col>
          <Col xs={4} md={2}>
            <AddButton
              className='search-button d-flex justify-content-center align-items-center'
              iconClassName='me-1'
              name='Adaugă'
              onClick={handleAddProduct}
            />
          </Col>
        </Row>

        {products.map((product, index) => (
          <Product key={index} name={product} onSubmit={handleSubmitData} />
        ))}

        {products.length !== 0 && (
          <div className='mt-3 mb-3 d-flex justify-content-end'>
            <Button variant='danger' onClick={() => window.location.reload()}>
              <FaTrash />
            </Button>

            <Button className='mx-3' variant='success'>
              <FaSave />
            </Button>

            <Button variant='primary'>
              <FaDownload />
            </Button>
          </div>
        )}
      </Container>
    </section>
  );
};

export default CreateOrder;
