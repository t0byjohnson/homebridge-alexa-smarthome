import * as E from 'fp-ts/Either';
import { AlexaApiError, InvalidResponse, RequestUnsuccessful } from './errors';
import { DeviceResponse } from './index';

export interface SetEndpointFeaturesResponse {
  data?: {
    setEndpointFeatures?: {
      featureControlResponses?: DeviceResponse[];
      errors?: DeviceResponse[];
    };
  };
}

/**
 * Alexa can return HTTP 200 for a rejected feature mutation. Treat the
 * mutation-level errors as failures so Homebridge does not update its cache
 * as if the thermostat/light write succeeded.
 */
export const validateSetEndpointFeaturesSuccessful = (
  response: SetEndpointFeaturesResponse,
): E.Either<AlexaApiError, void> => {
  const result = response.data?.setEndpointFeatures;

  if (!result) {
    return E.left(
      new InvalidResponse(
        `Invalid response setting smart home device state: ${JSON.stringify(
          response,
          undefined,
          2,
        )}`,
      ),
    );
  }

  const errors = result.errors ?? [];
  if (errors.length > 0) {
    return E.left(
      new RequestUnsuccessful(
        `Error setting smart home device state. Response: ${JSON.stringify(
          response,
          undefined,
          2,
        )}`,
        errors[0]?.code,
      ),
    );
  }

  if ((result.featureControlResponses ?? []).length === 0) {
    return E.left(
      new InvalidResponse(
        `No feature control response setting smart home device state: ${JSON.stringify(
          response,
          undefined,
          2,
        )}`,
      ),
    );
  }

  return E.right(undefined);
};
