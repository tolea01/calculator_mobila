import React from 'react';
import useAxios from '../../utils/hooks/useAxios';
import ModalWindow from '../../components/common/confirm_modal_window/ConfirmModalWindow';

const Delete = ({ show, handleClose, id, redirect }) => {
  const { fetchData, error } = useAxios();
  const SERVER_URL = process.env.REACT_APP_SERVER_URL;

  const handleDelete = async () => {
    const result = await fetchData(`${SERVER_URL}/orderrs/${id}`, 'delete');
    if (!error && result?.status === 200) {
      if (redirect) {
        window.location.href = '/';
      } else {
        window.location.reload();
      }
    }
  };

  return (
    <ModalWindow
      show={show}
      handleClose={handleClose}
      handleConfirmation={handleDelete}
      name={'Confirmare ștergere'}
      message={'Sunteți sigur că doriți să ștergeți această comandă?'}
      error={error}
    />
  );
};

export default Delete;
