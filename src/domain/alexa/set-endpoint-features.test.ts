import * as E from 'fp-ts/Either';
import {
  SetEndpointFeaturesResponse,
  validateSetEndpointFeaturesSuccessful,
} from './set-endpoint-features';

describe('validateSetEndpointFeaturesSuccessful', () => {
  test('accepts a successful feature mutation', () => {
    const response: SetEndpointFeaturesResponse = {
      data: {
        setEndpointFeatures: {
          featureControlResponses: [{ endpointId: 'endpoint-1' }],
          errors: [],
        },
      },
    };

    expect(validateSetEndpointFeaturesSuccessful(response)).toStrictEqual(
      E.right(undefined),
    );
  });

  test('returns Alexa mutation errors instead of treating HTTP 200 as success', () => {
    const response: SetEndpointFeaturesResponse = {
      data: {
        setEndpointFeatures: {
          featureControlResponses: [],
          errors: [{ code: 'BAD_REQUEST' }],
        },
      },
    };

    const result = validateSetEndpointFeaturesSuccessful(response);

    expect(E.isLeft(result) && result.left.name).toBe('RequestUnsuccessful');
    expect(E.isLeft(result) && result.left.message).toContain('BAD_REQUEST');
  });

  test('rejects a response without a mutation result', () => {
    const result = validateSetEndpointFeaturesSuccessful({});

    expect(E.isLeft(result) && result.left.name).toBe('InvalidResponse');
  });
});
