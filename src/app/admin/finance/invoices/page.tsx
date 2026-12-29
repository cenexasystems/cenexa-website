import { getInvoicePage } from "@/lib/data/invoices";
import { InvoiceWorkspaceClient } from "./invoice-workspace-client";

export const dynamic = "force-dynamic";

type InvoicesPageProps = {
  searchParams: Promise<{ invoiceId?: string | string[] }>;
};

export default async function InvoicesPage({ searchParams }: InvoicesPageProps) {
  const params = await searchParams;
  const requestedInvoiceId = Array.isArray(params.invoiceId) ? params.invoiceId[0] : params.invoiceId;
  const initialInvoiceId = requestedInvoiceId && /^[\da-f]{8}-[\da-f]{4}-[\da-f]{4}-[\da-f]{4}-[\da-f]{12}$/i.test(requestedInvoiceId)
    ? requestedInvoiceId
    : "";

  try {
    const initialData = await getInvoicePage({
      division: "COMBINED",
      invoiceId: initialInvoiceId || undefined,
      page: 1,
      limit: 20,
    });

    return <InvoiceWorkspaceClient initialData={initialData} initialInvoiceId={initialInvoiceId} />;
  } catch {
    return (
      <InvoiceWorkspaceClient
        initialData={{ invoices: [], total: 0, totalPages: 1 }}
        initialInvoiceId={initialInvoiceId}
        initialError="Invoice records could not be loaded. Use Retry to try again."
      />
    );
  }
}
