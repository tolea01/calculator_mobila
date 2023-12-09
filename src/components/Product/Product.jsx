import React, { useState } from 'react';
import ProductStyles from './Product.css';
import { Button, Row } from 'react-bootstrap';
import { FaPlus, FaMinus } from 'react-icons/fa';
import Materials from '../InputGroup/Materials/Materials';
import Services from '../InputGroup/Services/Services';
import Costs from '../InputGroup/Costs/Costs';

const Product = (props) => {
  const [elements, setElements] = useState({
    materials: [],
    services: [],
    costs: [],
  });

  const addElement = (elementType, Component) => {
    const newElements = { ...elements };
    newElements[elementType] = [
      ...newElements[elementType],
      <Component key={newElements[elementType].length} />,
    ];
    setElements(newElements);
  };

  const removeElement = (elementType) => {
    const updatedElements = { ...elements };
    updatedElements[elementType] = [...updatedElements[elementType]];
    updatedElements[elementType].pop();
    setElements(updatedElements);
  };

  const elementTypes = [
    { type: 'materials', label: 'Materiale', component: Materials },
    { type: 'services', label: 'Servicii', component: Services },
    { type: 'costs', label: 'Costuri', component: Costs },
  ];

  return (
    <>
      <h2 className='mb-3 text-center'>{props.name}</h2>
      {elementTypes.map((elementType) => (
        <Row key={elementType.type} className=' border border-primary p-3 mb-3'>
          <div className='d-flex align-items-center mb-3 text-muted fs-4'>
            {elementType.label}
            <Button
              className='ms-2'
              variant='primary'
              size='sm'
              onClick={() => addElement(elementType.type, elementType.component)}
            >
              <FaPlus />
            </Button>
            {elements[elementType.type].length > 0 && (
              <Button
                className='ms-2'
                variant='danger'
                size='sm'
                onClick={() => removeElement(elementType.type)}
              >
                <FaMinus />
              </Button>
            )}
          </div>
          {elements[elementType.type].map((element, index) => (
            <React.Fragment key={index}>{element}</React.Fragment>
          ))}
          <h4 className='mt-4 text-end'>Total: 0</h4>
        </Row>
      ))}
    </>
  );
};

export default Product;
