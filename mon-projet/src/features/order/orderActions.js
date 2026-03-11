import { toast } from 'react-hot-toast';
import { redirect } from 'react-router-dom';
import { createOrder, updateOrder } from '../../services/apiRestaurant';
import store from '../../store';
import { clearCart } from '../cart/CartSlice';

const isValidPhone = (str) =>
  /^\+?\d{1,4}?[-.\s]?\(?\d{1,3}?\)?[-.\s]?\d{1,4}[-.\s]?\d{1,4}[-.\s]?\d{1,9}$/.test(
    str
  );

export async function updateOrderAction({ params }) {
  const data = { priority: true };
  await updateOrder(params.orderId, data);
  toast.success('Commande passée en priorité ! ⚡');
  return null;
}

export async function createOrderAction({ request }) {
  const formData = await request.formData();
  const customer = formData.get('customer');
  const phone = formData.get('phone');
  const address = formData.get('address');
  const priority = formData.get('priority') === 'true';
  const errors = {};

  if (!customer) errors.customer = 'Veuillez entrer votre nom';
  if (!address) errors.address = 'Veuillez entrer votre adresse';
  if (!isValidPhone(phone))
    errors.phone = 'Veuillez entrer un numéro de téléphone valide';
  if (Object.keys(errors).length) return errors;

  const newOrder = {
    customer,
    phone,
    address,
    priority,
    cart: JSON.parse(formData.get('items')),
  };

  try {
    const createdOrder = await createOrder(newOrder);
    store.dispatch(clearCart());
    toast.success('Commande réussie ! Bon appétit ! 🍕');
    return redirect(`/order/${createdOrder.id}`);
  } catch (err) {
    return { general: err.message };
  }
}
