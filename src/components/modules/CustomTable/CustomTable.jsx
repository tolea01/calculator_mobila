import React, { useState } from 'react';
import CustomTableStyles from './CustomTable.css';
import { FaEdit, FaInfoCircle, FaTrash } from 'react-icons/fa';
import { Button, Table } from 'react-bootstrap';
import ModalWindow from '../ModalWindow/ModalWindow';
import { useNavigate } from 'react-router-dom';
import CustomPagination from '../../common/CustomPagination/CustomPagination';
import { FaArrowsRotate } from 'react-icons/fa6';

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

  const handleEditButton = (e) => {
    handleShowModal();
    const trElement = e.target.closest('tr');
    const id = trElement.getElementsByTagName('td')[0].textContent;
    navigate(`/materials/${id}`)
  };


  return (
    <>
      <div className='d-flex'>
        <div className='mb-3'>
          <Button variant='primary' onClick={handleCreateButton}>
            Crează
          </Button>
        </div>
        <FaArrowsRotate className='mt-2 ms-3 order-edit' size={20} onClick={props.load} />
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
            <td>{rowData.id}</td>
            <td>{rowData.attributes.material_name}</td>
            <td>{rowData.attributes.measure_unit}</td>
            <td>{rowData.attributes.unit_price} lei</td>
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
        form={props.form}
        name={props.name}
        message={props.message}
      />
    </>
  );
};

export default CustomTable;
