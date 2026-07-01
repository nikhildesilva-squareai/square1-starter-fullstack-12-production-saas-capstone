// TODO: const stripe = require('stripe')(process.env.STRIPE_SECRET_KEY);

/**
 * Create a new Stripe subscription for a user.
 *
 * @param {object} params
 * @param {string} params.userId      - Internal user ID
 * @param {string} params.email       - User email for the Stripe customer
 * @param {string} params.priceId     - Stripe Price ID for the plan
 * @returns {Promise<{id: string, status: string, customerId: string, currentPeriodEnd: string}>}
 */
async function createSubscription({ userId, email, priceId }) {
  // TODO: implement
  // 1. Create or retrieve Stripe customer by email
  // 2. Create subscription with the given priceId
  // 3. Store subscription reference in Supabase
  // 4. Return subscription details
  throw new Error('TODO: implement');
}

/**
 * Retrieve the active subscription for a user.
 *
 * @param {string} userId - Internal user ID
 * @returns {Promise<{id: string, status: string, plan: string, currentPeriodEnd: string} | null>}
 */
async function getSubscription(userId) {
  // TODO: implement — look up subscription from Supabase, verify with Stripe
  throw new Error('TODO: implement');
}

/**
 * Cancel an active subscription at period end.
 *
 * @param {string} subscriptionId - Stripe subscription ID
 * @returns {Promise<{id: string, status: string, cancelAt: string}>}
 */
async function cancelSubscription(subscriptionId) {
  // TODO: implement — cancel via Stripe API, update Supabase record
  throw new Error('TODO: implement');
}

module.exports = { createSubscription, getSubscription, cancelSubscription };
