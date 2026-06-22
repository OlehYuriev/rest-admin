import type { TPayments } from 'src/types/payments';

import { useState, useEffect, useCallback } from 'react';

import Dialog from '@mui/material/Dialog';

import { fetchLiqPay } from 'src/api/payment';

import { IntegrationQuickFormPaymentItem } from './integration-quick-form-payment-item';

type Props = {
  open: boolean;
  onClose: () => void;
};

export function IntegrationQuickFormPayment({ open, onClose }: Props) {
  const [isLoading, setIsLoading] = useState(true);
  const [data, setData] = useState<TPayments | null>(null);

  const fetchData = useCallback(async () => {
    try {
      const response = await fetchLiqPay();
      setData(response);
    } catch (error) {
      console.log(error);
      setData(null);
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    if (open) {
      fetchData();
    }
  }, [fetchData, open]);

  return (
    <Dialog
      fullWidth
      maxWidth={false}
      open={open}
      onClose={onClose}
      PaperProps={{ sx: { maxWidth: 720 } }}
    >
      <IntegrationQuickFormPaymentItem
        data={data?.fop}
        onClose={onClose}
        isLoading={isLoading}
        businessType="ФОП"
      />
      <IntegrationQuickFormPaymentItem
        data={data?.tov}
        onClose={onClose}
        isLoading={isLoading}
        isButtonBack
        businessType="ТОВ"
      />
    </Dialog>
  );
}
