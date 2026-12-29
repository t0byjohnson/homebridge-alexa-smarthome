"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || function (mod) {
    if (mod && mod.__esModule) return mod;
    var result = {};
    if (mod != null) for (var k in mod) if (k !== "default" && Object.prototype.hasOwnProperty.call(mod, k)) __createBinding(result, mod, k);
    __setModuleDefault(result, mod);
    return result;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.validateSetEndpointFeaturesSuccessful = void 0;
const E = __importStar(require("fp-ts/Either"));
const errors_1 = require("./errors");
/**
 * Alexa can return HTTP 200 for a rejected feature mutation. Treat the
 * mutation-level errors as failures so Homebridge does not update its cache
 * as if the thermostat/light write succeeded.
 */
const validateSetEndpointFeaturesSuccessful = (response) => {
    var _a, _b, _c, _d;
    const result = (_a = response.data) === null || _a === void 0 ? void 0 : _a.setEndpointFeatures;
    if (!result) {
        return E.left(new errors_1.InvalidResponse(`Invalid response setting smart home device state: ${JSON.stringify(response, undefined, 2)}`));
    }
    const errors = (_b = result.errors) !== null && _b !== void 0 ? _b : [];
    if (errors.length > 0) {
        return E.left(new errors_1.RequestUnsuccessful(`Error setting smart home device state. Response: ${JSON.stringify(response, undefined, 2)}`, (_c = errors[0]) === null || _c === void 0 ? void 0 : _c.code));
    }
    if (((_d = result.featureControlResponses) !== null && _d !== void 0 ? _d : []).length === 0) {
        return E.left(new errors_1.InvalidResponse(`No feature control response setting smart home device state: ${JSON.stringify(response, undefined, 2)}`));
    }
    return E.right(undefined);
};
exports.validateSetEndpointFeaturesSuccessful = validateSetEndpointFeaturesSuccessful;
//# sourceMappingURL=set-endpoint-features.js.map