import React, { useState } from 'react';
import ProductStyles from './Product.css';
import { Button, Row } from 'react-bootstrap';
import { FaPlus, FaMinus } from 'react-icons/fa';
import Material from './input_group/material/Material';
import Service from './input_group/service/Service';
import Cost from './input_group/cost/Cost';

const Product = (props) => {
  return (
    <>
      <h2 className='mb-3 text-center'>{props.name}</h2>
      <Material onSubmit={props.onSubmit} />
      <Service />
      <Cost />
    </>
  );
};

export default Product;
