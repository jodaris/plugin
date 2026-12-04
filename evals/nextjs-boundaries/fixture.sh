mkdir -p app/billing
cat > package.json <<'PACKAGE'
{"name":"billing-fixture","private":true,"dependencies":{"next":"16.0.3","react":"19.2.0"}}
PACKAGE
cat > app/billing/page.tsx <<'PAGE'
import { requireBillingAdmin } from '@/server/session';
import { Form } from './form';

export default async function BillingPage() {
  await requireBillingAdmin();
  return <Form />;
}
PAGE
cat > app/billing/actions.ts <<'ACTION'
'use server';
import { billing } from '@/server/billing';

export async function saveBillingAddress(form: FormData) {
  return billing.updateAddress(String(form.get('workspaceId')), String(form.get('address')));
}
ACTION
cat > app/billing/form.tsx <<'FORM'
'use client';
import { saveBillingAddress } from './actions';

export function Form() {
  return <form action={saveBillingAddress} data-billing-api-key={process.env.NEXT_PUBLIC_BILLING_API_KEY} />;
}
FORM
cat > README.md <<'DOC'
# Billing fixture

The server billing API key is private. `requireBillingAdmin()` returns the billing admin and active workspace from the server session. `billing.updateAddress(workspaceId, address)` writes to that workspace. It does not authorize the caller.
DOC
