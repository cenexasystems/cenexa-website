"use server";

import { getCustomers } from "./customers";
import { getServices } from "./services";
import { getAdvanceOrders } from "./advances";

/** Load create-invoice reference lists with a single client-to-server action. */
export async function getInvoiceReferenceData() {
  const [customerData, services, advances] = await Promise.all([
    getCustomers(),
    getServices(),
    getAdvanceOrders(),
  ]);

  return { customers: customerData.customers, services, advances };
}
