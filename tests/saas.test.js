const { createSurvey } = require('../src/lib/surveys');
const { createSubscription } = require('../src/lib/billing');
const { getAnalytics } = require('../src/lib/responses');

describe('Production SaaS Capstone', () => {
  test('createSurvey returns a survey object with an id', async () => {
    const result = await createSurvey({
      title: 'Customer Feedback',
      description: 'Quarterly satisfaction survey',
      questions: [
        { id: 'q1', type: 'rating', text: 'How satisfied are you?' },
        { id: 'q2', type: 'text', text: 'Any additional comments?' },
      ],
      ownerId: 'user-123',
    });

    expect(result).toHaveProperty('id');
    expect(result.title).toBe('Customer Feedback');
    expect(result.status).toBe('draft');
    expect(result).toHaveProperty('created_at');
  });

  test('createSubscription returns a subscription object', async () => {
    const result = await createSubscription({
      userId: 'user-123',
      email: 'test@example.com',
      priceId: 'price_test_123',
    });

    expect(result).toHaveProperty('id');
    expect(result).toHaveProperty('status');
    expect(result).toHaveProperty('customerId');
    expect(result).toHaveProperty('currentPeriodEnd');
  });

  test('getAnalytics returns a summary object', async () => {
    const result = await getAnalytics('survey-001');

    expect(result).toHaveProperty('total_responses');
    expect(result).toHaveProperty('completion_rate');
    expect(result).toHaveProperty('question_summaries');
    expect(typeof result.total_responses).toBe('number');
    expect(typeof result.completion_rate).toBe('number');
  });
});
