import type { TPayment, TPayments, TPaymentCredentials } from 'src/types/payments';

import { $api } from 'src/utils/axios';
import { endpoints } from 'src/utils/endpoints';

import { getRequest, postRequest, patchRequest } from './api-requests';

export const fetchLiqPay = async (): Promise<TPayments> => {
  const response = await getRequest<TPayments>(endpoints.admin.payment.root);

  return response;
};

export async function createLiqPay(data: TPaymentCredentials): Promise<TPayment> {
  const response = await postRequest<TPayment, TPaymentCredentials>(
    endpoints.admin.payment.root,
    data
  );
  return response;
}

export async function updateLiqPay(
  id: string,
  data: Omit<TPaymentCredentials, 'paymentProviderId'>
): Promise<TPayment> {
  const response = await patchRequest<TPayment, Omit<TPaymentCredentials, 'paymentProviderId'>>(
    endpoints.admin.payment.update(id),
    data
  );
  return response;
}

export async function deleteLiqPay(id: string): Promise<void> {
  await $api.delete(endpoints.admin.payment.update(id));
}
