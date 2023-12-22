const CreateOrders = () => {
  const form = useForm({ defaultValues: { material: 'bghdf' } });

  return (
    <Form>
      <Header form={form} />
      <Materials />
      <Services />
    </Form>
  );
};

export default CreateOrders;
