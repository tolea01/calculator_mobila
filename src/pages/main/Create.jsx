import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import useAxios from '../../utils/hooks/useAxios';
import Order from '../../components/common/order/Order';

const Create = () => {
  const form = useForm();
  const { error, isLoading, fetchData } = useAxios();
  const [successFetch, setSuccessFetch] = useState(false);
  const [totalAmount, setTotalAmount] = useState(0);
  const SERVER_URL = process.env.REACT_APP_SERVER_URL;

  const onSubmit = async (data) => {
    try {
      await fetchData(`${SERVER_URL}/orderrs`, 'post', {
        data: {
          customer_name: data.client,
          customer_address: data.address,
          customer_telephone: data.phone,
          reduction: data.reduce,
          calculated_amount: totalAmount,
          product: data.product.map((product) => ({
            name: product.name,
            materials: product.materials,
            services: product.services,
            costs: product.costs,
          })),
        },
      });

      setSuccessFetch(true);
      form.reset({ product: [] });
      setTimeout(() => setSuccessFetch(false), 3000);
    } catch (e) {
      console.error(e);
    }
  };

  return (
    <section className='page-template'>
      <Order
        form={form}
        onSubmit={onSubmit}
        error={error}
        isLoading={isLoading}
        successFetch={successFetch}
        totalAmount={totalAmount}
        setTotalAmount={setTotalAmount}
      />
    </section>
  );
};

export default Create;
