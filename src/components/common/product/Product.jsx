import React from 'react';
import ProductStyles from './Product.css';
import Material from './input_group/material/Material';
import Service from './input_group/service/Service';
import Cost from './input_group/cost/Cost';

const Product = ({ control, name }) => {
  return (
    <>
      <h2 className='mb-3 text-center'>{name}</h2>
      <Material control={control} />
      <Service control={control} />
      <Cost control={control} />
    </>
  );
};

export default Product;
