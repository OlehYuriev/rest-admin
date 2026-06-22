export type TPayments = {
  tov: TPayment;
  fop: TPayment;
};

export type TPayment = {
  id: string;
  paymentProvider: string;
  credentials: {
    publicKey: string;
    privateKey: string;
  };
};

export type TPaymentCredentials = {
  publicKey: string;
  privateKey: string;
  paymentProviderId: string;
  type: 'ТОВ' | 'ФОП';
};
