import { useFetcher } from 'react-router-dom';
import Button from '../../ui/Button';

export default function UpdateOrder() {
  const { Form } = useFetcher();

  return (
    <Form method="PATCH" className="text-right">
      <Button type="primary">Prioritaire ?</Button>
    </Form>
  );
}
