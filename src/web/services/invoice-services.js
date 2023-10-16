import { privateApi } from './api';

export const invoiceServices = {
  getInvoice: p => privateApi(`/listing/v1/invoices/${p.id}/detail`)
};
