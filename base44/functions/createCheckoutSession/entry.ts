import Stripe from 'npm:stripe@14.21.0';
import { createClientFromRequest } from 'npm:@base44/sdk@0.8.31';

Deno.serve(async (req) => {
  try {
    const { invoice_id } = await req.json();

    if (!invoice_id) {
      return Response.json({ error: 'invoice_id is required' }, { status: 400 });
    }

    const base44 = createClientFromRequest(req);
    const invoice = await base44.asServiceRole.entities.Invoice.get(invoice_id);

    if (!invoice) {
      return Response.json({ error: 'Invoice not found' }, { status: 404 });
    }

    if (invoice.payment_status === 'deposit_paid' || invoice.payment_status === 'paid_in_full') {
      return Response.json({ error: 'Deposit already paid for this invoice' }, { status: 400 });
    }

    const stripe = new Stripe(Deno.env.get('STRIPE_SECRET_KEY'));

    const origin = req.headers.get('origin') || 'https://app.base44.com';

    const session = await stripe.checkout.sessions.create({
      payment_method_types: ['card'],
      line_items: [
        {
          price_data: {
            currency: 'usd',
            product_data: {
              name: `Deposit — ${invoice.project_name}`,
              description: `Invoice #${invoice.invoice_code} · ${invoice.client_name}${invoice.company_name ? ` · ${invoice.company_name}` : ''}`,
            },
            unit_amount: Math.round(invoice.deposit_amount * 100),
          },
          quantity: 1,
        },
      ],
      mode: 'payment',
      customer_email: invoice.client_email || undefined,
      success_url: `${origin}/payment-success?invoice_id=${invoice_id}`,
      cancel_url: `${origin}/invoice/${invoice_id}`,
      metadata: {
        base44_app_id: Deno.env.get('BASE44_APP_ID'),
        invoice_id: invoice_id,
      },
    });

    return Response.json({ url: session.url });
  } catch (error) {
    console.error('Checkout session error:', error);
    return Response.json({ error: error.message }, { status: 500 });
  }
});