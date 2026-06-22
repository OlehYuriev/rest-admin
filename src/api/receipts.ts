import type { TReceipt, TParamsReceipts, TReceiptResponse } from 'src/types/receipt';

import { endpoints } from 'src/utils/endpoints';

import { getRequest, postRequest } from './api-requests';

export const fetchReceipts = async (params?: TParamsReceipts) => {
  const response = await getRequest<TReceiptResponse, TParamsReceipts>(
    endpoints.admin.receipt.root,
    params
  );
  return response;
};

export async function syncReceipt(id: string): Promise<TReceipt> {
  const response = await postRequest<TReceipt, undefined>(
    endpoints.admin.receipt.syncReceipt(id),
    undefined
  );

  return response;
}
