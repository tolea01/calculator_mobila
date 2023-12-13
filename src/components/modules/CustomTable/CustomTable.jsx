import React, { useState } from 'react';
import TableStyles from './CustomTable.css';
import { FaInfoCircle, FaTrash, FaEdit } from 'react-icons/fa';
import { Table, Button } from 'react-bootstrap';
import ModalWindow from '../ModalWindow/ModalWindow';
import { useNavigate } from 'react-router-dom';
import CustomPagination from '../../common/CustomPagination/CustomPagination';

const CustomTable = (props) => {
  const [showModal, setShowModal] = useState(false);
  const navigate = useNavigate();

  const handleCloseModal = () => setShowModal(false);
  const handleShowModal = () => setShowModal(true);

  const handleCreateButton = () => {
    if (props.modal) {
      handleShowModal();
    } else {
      navigate('/create-order');
    }
  };

  const handleEditButton = () => {
    handleShowModal();
  };

  return (
    <>
      <div className='mb-3'>
        <Button variant='primary' onClick={handleCreateButton}>
          Crează
        </Button>
      </div>

      <Table responsive='md' className='table table-bordered table-hover'>
        <thead className='text-center table-primary'>
          <tr>
            {props.cols.map((col, index) => (
              <th key={index}>{col}</th>
            ))}
            <th></th>
          </tr>
        </thead>
        <tbody>
          {props.rows.map((rowData, rowIndex) => (
            <tr key={rowIndex}>
              {props.cols.map((colData, colIndex) => (
                <td key={colIndex}>{rowData[colData]}</td>
              ))}
              <td className='text-center'>
                <FaEdit className='order-edit' size={18} onClick={handleEditButton} />
                <FaTrash className='order-delete mx-3' size={15} />
                <FaInfoCircle
                  className={`order-edit ${props.infoIcon ? '' : 'hidden'}`}
                  size={17}
                />
              </td>
            </tr>
          ))}
        </tbody>
      </Table>

      <div className='d-flex justify-content-end'>
        <CustomPagination />
      </div>

      <ModalWindow
        show={showModal}
        handleClose={handleCloseModal}
        inputs={props.inputs}
        form={props.form}
        name={props.name}
        message={props.message}
      />
    </>
  );
};

export default CustomTable;
