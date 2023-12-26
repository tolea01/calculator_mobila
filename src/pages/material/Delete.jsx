import React from 'react';
import ModalWindow from '../../components/common/confirm_modal_window/ConfirmModalWindow';
import useAxios from '../../utils/hooks/useAxios';

const Delete = ({ show, handleClose, id }) => {
  const { fetchData, error } = useAxios();
  const SERVER_URL = process.env.REACT_APP_SERVER_URL;

  const handleDelete = async () => {
    const result = await fetchData(`${SERVER_URL}/materials/${id}`, 'delete');
    if (!error && result?.status === 200) {
      window.location.reload();
    }
  };

  return (
    <ModalWindow
      show={show}
      handleClose={handleClose}
      handleConfirmation={handleDelete}
      name={'Confirmare ștergere'}
      message={'Sunteți sigur că doriți să ștergeți acest material?'}
      error={error}
    />
  );
};

export default Delete;
