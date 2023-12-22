import React, { useState } from 'react';
import ProductStyles from './Product.css';
import { Button, Row } from 'react-bootstrap';
import { FaPlus, FaMinus } from 'react-icons/fa';
import Materials from './InputGroup/Materials/Materials';
import Services from './InputGroup/Services/Services';
import Costs from './InputGroup/Costs/Costs';

const Product = (props) => {
  return (
    <>
      <h2 className='mb-3 text-center'>{props.name}</h2>
      <Materials onSubmit={props.onSubmit} />
      <Services />
      <Costs />
      
    </>
  );
};

export default Product;