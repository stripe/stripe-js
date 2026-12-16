import {
  Stripe,
  StripeCardElement,
  StripeCardNumberElement,
  StripeIbanElement,
  StripePaymentElement,
  StripeExpressCheckoutElement,
  StripeElementsOptions,
  StripeElementsOptionsMode,
  StripeCurrencySelectorElement,
  StripeLinkSignupElement,
  ReleaseTrain,
  PreCollectedConsent,
  Pricing,
  CurrencyInfo,
  ResolvedPrice,
  PricingToken,
  PricingChangeEvent,
} from '../../../types';
import {ApplePayUpdateOption} from '../../../types/stripe-js/elements/apple-pay';

declare const stripe: Stripe;
declare const cardElement: StripeCardElement;
declare const cardNumberElement: StripeCardNumberElement;
declare const ibanElement: StripeIbanElement;
declare const paymentElement: StripePaymentElement;
declare const expressCheckoutElement: StripeExpressCheckoutElement;
declare const currencySelectorElement: StripeCurrencySelectorElement;
declare const linkSignupElement: StripeLinkSignupElement;
declare const pricing: Pricing;

const options: StripeElementsOptions = {
  clientSecret: '',
  // @ts-expect-error Type 'string' is not assignable to type '"payment" | "setup" | "subscription" | undefined'.ts(2322)
  mode: '',
  payment_method_creation: 'manual',
};

// @ts-expect-error: Passing `clientSecret` or `mode` implies different integration paths which cannot be combined
const elements = stripe.elements(options);

// @ts-expect-error: `paymentRequestButton` is no longer a supported Element
elements.create('paymentRequestButton', {
  paymentRequest: stripe.paymentRequest({
    country: 'US',
    currency: 'usd',
    total: {
      label: 'Demo total',
      amount: 1000,
    },
  }),
});

// @ts-expect-error mode must be one of payment, setup, or subscription
stripe.elements({mode: 'test'});

const removedPaymentMethodTypesOptions: StripeElementsOptionsMode = {
  mode: 'payment',
  currency: 'usd',
  amount: 1000,
  // @ts-expect-error: paymentMethodTypes is not supported for deferred-intent Elements options
  paymentMethodTypes: ['card'],
};
stripe.elements(removedPaymentMethodTypesOptions);

const removedPaymentMethodTypesAliasOptions: StripeElementsOptionsMode = {
  mode: 'payment',
  currency: 'usd',
  amount: 1000,
  // @ts-expect-error: payment_method_types is not supported for deferred-intent Elements options
  payment_method_types: ['card'],
};
stripe.elements(removedPaymentMethodTypesAliasOptions);

// @ts-expect-error: currency is required when using mode='payment'
stripe.elements({mode: 'payment'});

// @ts-expect-error: amount is required when using mode='payment'
stripe.elements({mode: 'payment', currency: 'usd'});

// @ts-expect-error: amount is required when using mode='subscription'
stripe.elements({mode: 'subscription', currency: 'usd'});

// @ts-expect-error: currency is required when using mode='subscription'
stripe.elements({mode: 'subscription', amount: 1000});

// @ts-expect-error: Type 'boolean' is not assignable to type '{ allowed?: boolean | undefined; }'
stripe.elements({mode: 'payment', adaptivePricing: true});

// @ts-expect-error: Type 'string' is not assignable to type 'boolean | undefined'
stripe.elements({mode: 'payment', adaptivePricing: {allowed: 'no'}});

const updateElements = async () => {
  const {error} = await elements.update({amount: 1099});
  if (error) {
    // @ts-expect-error: StripeError does not expose an intent status
    const status = error.status;
  }
};

elements.update({
  // @ts-expect-error: `clientSecret` is not updatable
  clientSecret: 'pk_foo_secret_bar',
});

elements.update({
  appearance: {
    variables: {
      // @ts-expect-error: accordionItemTriggerColor must be a string
      accordionItemTriggerColor: 123,
      // @ts-expect-error: accordionItemTriggerSelectedColor must be a string
      accordionItemTriggerSelectedColor: true,
      // @ts-expect-error: accordionItemTriggerHoverColor must be a string
      accordionItemTriggerHoverColor: 123,
    },
  },
});

elements.update({
  // @ts-expect-error: `loader` is not updatable
  loader: 'auto',
});

elements.update({
  // @ts-expect-error: `customerOptions` is not updatable
  customerOptions: {
    customer: 'cus_foo',
    ephemeralKey: 'ek_test_foo',
  },
});

elements.update({
  // @ts-expect-error: `paymentMethodTypes` is not updatable
  paymentMethodTypes: ['card'],
});

elements.update({
  // @ts-expect-error: `payment_method_types` is not updatable
  payment_method_types: ['card'],
});

// invalid value for 'preferredNetwork'
// @ts-expect-error: No overload matches this call
elements.create('cardNumber', {preferredNetwork: ['invalid_network']});

// invalid value for 'preferredNetwork'
// @ts-expect-error: No overload matches this call
elements.create('card', {preferredNetwork: ['invalid_network']});

// invalid type for 'preferredNetwork'
// @ts-expect-error: No overload matches this call
elements.create('cardNumber', {preferredNetwork: 'cartes_bancaires'});

// invalid type for 'preferredNetwork'
// @ts-expect-error: No overload matches this call
elements.create('card', {preferredNetwork: 'cartes_bancaires'});

cardElement.update({
  // @ts-expect-error: 'disableLink' does not exist in type 'StripeCardElementUpdateOptions'
  disableLink: false,
});

cardNumberElement.update({
  // @ts-expect-error: 'disableLink' does not exist in type 'StripeCardNumberElementUpdateOptions'
  disableLink: false,
});

cardElement.update({
  // @ts-expect-error: 'preferredNetwork' does not exist in type 'StripeCardElementUpdateOptions'
  preferredNetwork: ['cartes_bancaires'],
});

cardNumberElement.update({
  // @ts-expect-error: 'preferredNetwork' does not exist in type 'StripeCardNumberElementUpdateOptions'
  preferredNetwork: ['cartes_bancaires'],
});

// invalid preferred network
// @ts-expect-error: No overload matches this call
elements.create('payment', {
  defaultValues: {card: {network: ['invalid_network']}},
});

// invalid type for preferred network
// @ts-expect-error: No overload matches this call
elements.create('payment', {
  defaultValues: {card: {network: 'invalid_network'}},
});

// invalid value for fields
// @ts-expect-error: No overload matches this call
elements.create('payment', {
  fields: {
    billingDetails: 'if_required',
  },
});

// invalid value for billing details fields
// @ts-expect-error: No overload matches this call
elements.create('payment', {
  fields: {
    billingDetails: 'always',
  },
});

// invalid value for billing details subfield
// @ts-expect-error: No overload matches this call
elements.create('payment', {
  fields: {
    billingDetails: {
      email: 'always',
    },
  },
});

// invalid value for per-payment-method billing details subfield
// @ts-expect-error: No overload matches this call
elements.create('payment', {
  fields: {
    klarna: {
      billingDetails: {
        phone: 'always',
      },
    },
  },
});

// invalid payment method for fields
// @ts-expect-error: No overload matches this call
elements.create('payment', {
  fields: {
    not_a_payment_method: {
      billingDetails: {
        name: 'always',
      },
    },
  },
});

// invalid type for walletOptions.emailRequired
// @ts-expect-error: No overload matches this call
elements.create('payment', {
  walletOptions: {
    emailRequired: 'yes',
  },
});

// invalid type for walletOptions.phoneNumberRequired
// @ts-expect-error: No overload matches this call
elements.create('payment', {
  walletOptions: {
    phoneNumberRequired: 'yes',
  },
});

paymentElement.update({
  // @ts-expect-error: `wallets` option can't be updated
  wallets: {
    applePay: 'never',
  },
});

paymentElement.update({
  layout: {
    type: 'accordion',
    // @ts-expect-error: `layout.defaultCollapsed` option can't be updated
    defaultCollapsed: true,
  },
});

paymentElement.update({
  layout: {
    type: 'accordion',
    // @ts-expect-error: `layout.paymentMethodLogoPosition` option can't be updated
    paymentMethodLogoPosition: 'end',
  },
});

paymentElement.on('change', (e) => {
  // @ts-expect-error: `error` is not present on PaymentElement "change" event.
  if (e.error) {
  }
});
paymentElement.on('carddetailschange', (e) => {
  // @ts-expect-error: `error` is not present on PaymentElement "carddetailschange" event.
  if (e.error) {
  }
});
paymentElement.on('fieldchange', (e) => {
  // @ts-expect-error: `error` is not present on PaymentElement "fieldchange" event.
  if (e.error) {
  }
});
paymentElement.on('savedpaymentmethodupdate', (e) => {
  // @ts-expect-error: `loading` is not present on PaymentElement "savedpaymentmethodupdate" event.
  if (e.loading) {
  }
});
paymentElement.on('savedpaymentmethodremove', (e) => {
  // @ts-expect-error: `loading` is not present on PaymentElement "savedpaymentmethodremove" event.
  if (e.loading) {
  }
});

expressCheckoutElement.update({
  // @ts-expect-error: `paymentMethods` option can't be updated
  paymentMethods: {
    applePay: 'never',
  },
});

expressCheckoutElement.update({
  // @ts-expect-error: buttonTheme option can't be updated
  buttonTheme: {
    applePay: 'white-outline',
  },
});

expressCheckoutElement.update({
  // @ts-expect-error: buttonType option can't be updated
  buttonType: {
    applePay: 'donate',
  },
});

expressCheckoutElement.on('shippingaddresschange', ({address, resolve}) => {
  // @ts-expect-error Property 'line1' does not exist on type 'PartialAddress'.
  address.line1;
  // @ts-expect-error Property 'line2' does not exist on type 'PartialAddress'.
  address.line2;

  resolve({
    applePay: {
      // @ts-expect-error: Object literal may only specify known properties, and 'deferredPaymentRequest' does not exist in type 'ApplePayUpdateOption'.
      deferredPaymentRequest: {
        paymentDescription: 'Deferred payment',
        deferredBilling: {
          label: 'Deferred payment',
          amount: 2000,
          deferredPaymentDate: new Date(Date.now()),
        },
        managementURL: 'https://atnnews.com/manage-subscription',
        billingAgreement:
          'You agree to pay 20 dollars some time in the future.',
      },
    },
  });

  const applePayUpdateOptions: ApplePayUpdateOption = {
    recurringPaymentRequest: {
      paymentDescription: 'Subscription to ATN News',
      regularBilling: {
        label: 'Online & paper news',
        amount: 2000,
      },
      managementURL: 'https://atnnews.com/manage-subscription',
      billingAgreement: 'You agree to pay ATN News $20.00 every month.',
    },
  };

  resolve({
    applePay: applePayUpdateOptions,
  });
});

expressCheckoutElement.on('confirm', ({paymentFailed}) => {
  // @ts-expect-error Can only fail a payment for a reason of 'fail', 'invalid_shipping_address', 'invalid_billing_address', 'invalid_payment_data', or 'address_unserviceable'
  paymentFailed({reason: 'pizza-time'});
});

expressCheckoutElement.on('click', ({resolve}) => {
  resolve({
    applePay: {
      // @ts-ignore
      recurringPaymentRequest: {
        paymentDescription: 'Subscription to ATN News',
        regularBilling: {
          label: 'Online & paper news',
          amount: 2000,
        },
        managementURL: 'https://atnnews.com/manage-subscription',
        billingAgreement: 'You agree to pay ATN News $20.00 every month.',
      },
      // @ts-expect-error: Type '{ paymentDescription: string; deferredBilling: { label: string; amount: number; deferredPaymentDate: Date; }; managementURL: string; billingAgreement: string; }' is not assignable to type 'null | undefined'.
      deferredPaymentRequest: {
        paymentDescription: 'Deferred payment',
        deferredBilling: {
          label: 'Deferred payment',
          amount: 2000,
          deferredPaymentDate: new Date(Date.now()),
        },
        managementURL: 'https://atnnews.com/manage-subscription',
        billingAgreement:
          'You agree to pay 20 dollars some time in the future.',
      },
    },
  });
});

// @ts-expect-error: CurrencySelector cannot be updated
currencySelectorElement.update({});

// @ts-expect-error: LinkSignupElement options do not accept unknown fields
elements.create('linkSignup', {unknownOption: true});

// @ts-expect-error: LinkSignupElement default values do not accept unknown fields
elements.create('linkSignup', {defaultValues: {unknownField: 'value'}});

// @ts-expect-error: LinkSignupElement email must be a string
elements.create('linkSignup', {defaultValues: {email: 123}});

// @ts-expect-error: LinkSignupElement name must be a string
elements.create('linkSignup', {defaultValues: {name: 123}});

// @ts-expect-error: LinkSignupElement phone must be a string
elements.create('linkSignup', {defaultValues: {phone: 123}});

// @ts-expect-error: LinkSignupElement does not emit change events
linkSignupElement.on('change', () => {});

// @ts-expect-error: LinkSignupElement cannot be updated
linkSignupElement.update({});

// @ts-expect-error: LinkSignupElement does not expose its value
linkSignupElement.getValue();

// @ts-expect-error: AddressElement requires a mode
elements.create('address');

// @ts-expect-error: name must be "never" | "auto"
elements.create('address', {
  fields: {
    name: 'always',
  },
});

// @ts-expect-error: No overload matches this call
elements.create('issuingCardNumberDisplay');

// @ts-expect-error: No overload matches this call
elements.create('issuingCardCvcDisplay');

// @ts-expect-error: No overload matches this call
elements.create('issuingCardExpiryDisplay');

// @ts-expect-error: No overload matches this call
elements.create('issuingCardPinDisplay');

// @ts-expect-error: No overload matches this call
elements.create('issuingCardCopyButton', {
  toCopy: 'non_existent',
});

// @ts-expect-error `issuingAddToWalletButton` is not available yet
elements.create('issuingAddToWalletButton');

// @ts-expect-error `issuingAddToWalletButton` is not available yet, despite all correct options
elements.create('issuingAddToWalletButton', {
  wallet: 'apple',
  nonce: '',
  issuingCard: 'ic_123',
  ephemeralKeySecret: '',
  buttonHeight: 40,
});

// @ts-expect-error: `white-outline` is only supported by apple pay
elements.create('expressCheckout', {
  buttonTheme: {
    googlePay: 'white-outline',
  },
});

// @ts-expect-error: `checkout` is only supported by google pay
elements.create('expressCheckout', {
  buttonType: {
    applePay: 'checkout',
  },
});

// invalid TaxIdElement option values
// @ts-expect-error: visibility must be 'always' | 'never' | 'auto'
elements.create('taxId', {visibility: 'sometimes'});

// @ts-expect-error: businessName field visibility must be 'always' | 'never' | 'auto'
elements.create('taxId', {fields: {businessName: 'sometimes'}});

// @ts-expect-error: required must be 'always' | 'never' | 'auto'
elements.create('taxId', {validation: {taxId: {required: 'sometimes'}}});

// @ts-expect-error: invalid default taxIdType
elements.create('taxId', {defaultValues: {taxIdType: 'not_a_type'}});

// @ts-expect-error: verification mode must be 'if_supported' | 'never'
elements.create('taxId', {verification: {taxId: {mode: 'always'}}});

// @ts-expect-error: paymentForm cannot be created from Elements
elements.create('paymentForm');
// @ts-expect-error: paymentForm cannot be retrieved from Elements
elements.getElement('paymentForm');

// @ts-expect-error: redirectToCheckout is not a method on Stripe
stripe.redirectToCheckout({sessionId: ''});

stripe
  // @ts-expect-error: redirectToCheckout is not a method on Stripe
  .redirectToCheckout({
    items: [{sku: 'sku_123', quantity: 1}],
    successUrl: 'https://your-website.com/success',
    cancelUrl: 'https://your-website.com/canceled',
    shippingAddressCollection: {
      allowedCountries: ['EN'],
    },
  });

// @ts-expect-error: createSource is not a method on Stripe
stripe.createSource({type: 'card'});

// @ts-expect-error: retrieveSource is not a method on Stripe
stripe.retrieveSource({id: 'src_123', client_secret: 'secret'});

stripe.confirmPayByBankPayment('', {
  payment_method: {
    // @ts-expect-error: Inline Pay by Bank payment method data must not specify type
    type: 'pay_by_bank',
  },
});

stripe.confirmPayByBankPayment(
  '',
  {},
  // @ts-expect-error: handleActions must be a boolean
  {handleActions: 'false'}
);

// @ts-expect-error at least one of elements or clientSecret is required
stripe.confirmPayment({confirmParams: {return_url: ''}});

stripe.confirmPayment({
  clientSecret: '',
  // @ts-expect-error Existing payment method by ID string only, not object
  confirmParams: {return_url: '', payment_method: {}},
});

stripe
  .confirmPayment({elements, confirmParams: {return_url: ''}})
  .then((res) => {
    if (res.error) {
    }

    // @ts-expect-error redirect only, no paymentIntent expected
    if (res.paymentIntent) {
    }
  });

stripe
  .confirmPayment({
    elements,
    confirmParams: {return_url: ''},
    redirect: 'always',
  })
  .then((res) => {
    if (res.error) {
    }

    // @ts-expect-error redirect only, no paymentIntent expected
    if (res.paymentIntent) {
    }
  });

// @ts-expect-error either elements or clientSecret is required
stripe.confirmSetup({confirmParams: {return_url: ''}});

stripe.confirmSetup({
  clientSecret: '',
  // @ts-expect-error Existing payment method by ID string only, not object
  confirmParams: {return_url: '', payment_method: {}},
});

stripe.confirmSetup({elements, confirmParams: {return_url: ''}}).then((res) => {
  if (res.error) {
  }

  // @ts-expect-error redirect only, no paymentIntent expected
  if (res.paymentIntent) {
  }
});

stripe
  .confirmSetup({elements, confirmParams: {return_url: ''}, redirect: 'always'})
  .then((res) => {
    if (res.error) {
    }

    // @ts-expect-error redirect only, no paymentIntent expected
    if (res.paymentIntent) {
    }
  });

stripe.handleNextAction({clientSecret: ''}).then((res) => {
  if (res.paymentIntent) {
    // @ts-expect-error If result has a paymentIntent, setupIntent will be undefined
    const setupIntentId = res.setupIntent.id;
  }
  if (res.setupIntent) {
    // @ts-expect-error If result has a setupIntent, paymentIntent will be undefined
    const paymentIntentId = res.paymentIntent.id;
  }
  if (res.error) {
    // @ts-expect-error If result has an error, paymentIntent will be undefined
    const paymentIntentId = res.paymentIntent.id;
    // @ts-expect-error If result has an error, setupIntent will be undefined
    const setupIntentId = res.setupIntent.id;
  }
});

stripe.processOrder({elements, confirmParams: {return_url: ''}}).then((res) => {
  if (res.error) {
  }

  // @ts-expect-error redirect only, no paymentIntent expected
  if (res.paymentIntent) {
  }

  // @ts-expect-error redirect only, no order expected
  if (res.order) {
  }
});

stripe
  .processOrder({
    elements,
    confirmParams: {return_url: ''},
    redirect: 'always',
  })
  .then((res) => {
    if (res.error) {
    }

    // @ts-expect-error redirect only, no paymentIntent expected
    if (res.paymentIntent) {
    }

    // @ts-expect-error redirect only, no order expected
    if (res.order) {
    }
  });

stripe.retrieveOrder('{ORDER_CLIENT_SECRET}').then((res) => {
  if (res.error) {
  }

  if (res.order) {
  }

  // @ts-expect-error retrieve order, no paymentIntent expected
  if (res.paymentIntent) {
  }
});

stripe.createToken(cardElement, {
  currency: '',
  name: '',
  // @ts-expect-error: `extra_property` is not valid
  extra_property: '',
});

// @ts-expect-error: `extra_property` is not valid
stripe.createToken(ibanElement, {
  currency: '',
  account_holder_name: '',
  extra_property: '',
});

// @ts-expect-error: Argument of type '{}' is not assignable to parameter of type 'EphemeralKeyNonceOptions'
stripe.createEphemeralKeyNonce({});

// @ts-expect-error: Expected 1 arguments, but got 0
stripe.createEphemeralKeyNonce();

// @ts-expect-error type and element are incompatible
stripe.createPaymentMethod({
  type: 'card',
  element: cardElement,
  params: {
    billing_details: {
      address: '',
    },
  },
});

// @ts-expect-error type and elements are incompatible
stripe.createPaymentMethod({
  type: 'card',
  elements: elements,
  params: {
    billing_details: {
      address: '',
    },
  },
});

// @ts-expect-error element and elements are incompatible
stripe.createPaymentMethod({
  element: cardElement,
  elements: elements,
  params: {
    billing_details: {
      address: '',
    },
  },
});

// @ts-expect-error: pay_by_bank is not in CreatePaymentMethodData
stripe.createPaymentMethod({type: 'pay_by_bank'});

stripe
  .createConfirmationToken({
    elements,
    params: {
      // @ts-expect-error payment_method is not a valid parameter
      payment_method: 'pm_12345',
    },
  })
  .then((result) => {
    if (result.error) {
      return result.error.code;
    }
    // @ts-expect-error mandate_data is not a valid parameter
    result.confirmationToken.mandate_data;

    const wallet = result.confirmationToken.payment_method_preview.card?.wallet;
    // @ts-expect-error 'paypal' is not a card wallet type
    wallet?.type === 'paypal';
  });

stripe.createConfirmationToken({
  elements,
  params: {
    metadata: {
      // @ts-expect-error metadata values must be string, number, or null
      order_id: true,
    },
  },
});

const paymentRequest = stripe.paymentRequest({
  country: 'US',
  currency: 'usd',
  total: {
    label: 'Demo total',
    amount: 1000,
  },
  // @ts-expect-error Type 'number' is not assignable to type 'string'.
  onBehalfOf: 123,
});
paymentRequest.update({
  // @ts-expect-error Object literal may only specify known properties, and 'onBehalfOf' does not exist in type 'PaymentRequestUpdateOptions'.
  onBehalfOf: 'acct_123',
});

paymentRequest.on('shippingaddresschange', (event) => {
  // @ts-expect-error: status is required when updating shipping details
  event.updateWith({});
});

paymentRequest.on('shippingoptionchange', (event) => {
  // @ts-expect-error: status is required when updating shipping details
  event.updateWith({});
});

// @ts-expect-error: No overload matches this call
elements.create('paymentMethodMessaging', {
  amount: 2000,
  countryCode: 'US',
  currency: 'USD',
  paymentMethodOrder: ['invalid_type'],
});

stripe
  .initCheckoutElementsSdk({
    // @ts-expect-error Object literal may only specify known properties, and 'fetchClientSecret' does not exist in type 'StripeCheckoutElementsSdkOptions'.
    fetchClientSecret: () => Promise.resolve('cs_test_foo'),
  })
  // @ts-expect-error Property 'then' does not exist on type 'StripeCheckoutElementsSdk'.
  .then((checkout) => {});

// initCheckoutElementsSdk
const checkoutElementsSdk = stripe.initCheckoutElementsSdk({
  clientSecret: 'cs_test_foo',
});
// @ts-expect-error: LinkSignupElement options do not accept unknown fields
checkoutElementsSdk.createLinkSignupElement({unknownOption: true});
checkoutElementsSdk.createLinkSignupElement({
  // @ts-expect-error: LinkSignupElement default values do not accept unknown fields
  defaultValues: {unknownField: 'value'},
});
// @ts-expect-error: LinkSignupElement email must be a string
checkoutElementsSdk.createLinkSignupElement({defaultValues: {email: 123}});
// @ts-expect-error Property 'createElement' does not exist on type 'StripeCheckoutElementsSdk'.
checkoutElementsSdk.createElement('payment');
// @ts-expect-error - doesn't take a number
checkoutElementsSdk.loadFonts(42);
checkoutElementsSdk.loadFonts([
  {
    cssSrc: 'https://example.com/font.css',
    // @ts-expect-error - this is not a valid field
    extraWrongField: false,
  },
]);
checkoutElementsSdk.loadActions().then((loadActionsResult) => {
  if (loadActionsResult.type === 'success') {
    const {actions} = loadActionsResult;
    // @ts-expect-error Type 'StripeCheckoutAmount' is not assignable to type 'number'.
    const subtotal: number = actions.getSession().total.subtotal;

    // @ts-expect-error Argument of type 'number' is not assignable to parameter of type 'string | null'.
    actions.updateIndividualName(42);
    // @ts-expect-error Argument of type '{}' is not assignable to parameter of type 'string | null'.
    actions.updateIndividualName({});
    // @ts-expect-error Expected 1 arguments, but got 0.
    actions.updateIndividualName();

    // @ts-expect-error Argument of type 'number' is not assignable to parameter of type 'string | null'.
    actions.updateBusinessName(42);
    // @ts-expect-error Argument of type '{}' is not assignable to parameter of type 'string | null'.
    actions.updateBusinessName({});
    // @ts-expect-error Expected 1 arguments, but got 0.
    actions.updateBusinessName();

    const session = actions.getSession();
    // @ts-expect-error Object is possibly 'null'.
    const individualName: string | null = session.nameCollection.individualName;
  } else {
    const {error} = loadActionsResult;
  }
});

// @ts-expect-error Property 'getContactDetailsElement' does not exist on type 'StripeCheckoutFormSdk'.
checkoutFormSdk.getContactDetailsElement();

// StripeCheckoutElementsSdk does not have form methods
// @ts-expect-error Property 'createForm' does not exist on type 'StripeCheckoutElementsSdk'.
checkoutElementsSdk.createForm();
// @ts-expect-error Property 'getForm' does not exist on type 'StripeCheckoutElementsSdk'.
checkoutElementsSdk.getForm();

checkoutElementsSdk.createBillingAddressElement({
  fields: {
    // @ts-expect-error name must be "never" | "auto"
    name: 'always',
  },
});

checkoutElementsSdk.createShippingAddressElement({
  fields: {
    // @ts-expect-error name must be "never" | "auto"
    name: 'always',
  },
});

// invalid type for walletOptions.emailRequired in EwCS
checkoutElementsSdk.createPaymentElement({
  walletOptions: {
    // @ts-expect-error: Type 'string' is not assignable to type 'boolean | undefined'
    emailRequired: 'yes',
  },
});

// invalid type for walletOptions.phoneNumberRequired in EwCS
checkoutElementsSdk.createPaymentElement({
  walletOptions: {
    // @ts-expect-error: Type 'string' is not assignable to type 'boolean | undefined'
    phoneNumberRequired: 'yes',
  },
});

const checkoutFormSdk = stripe.initCheckoutFormSdk({
  clientSecret: 'cs_test_foo',
});

// StripeCheckoutFormSdk does not have individual element methods
// @ts-expect-error Property 'createPaymentElement' does not exist on type 'StripeCheckoutFormSdk'.
checkoutFormSdk.createPaymentElement();
// @ts-expect-error Property 'createBillingAddressElement' does not exist on type 'StripeCheckoutFormSdk'.
checkoutFormSdk.createBillingAddressElement();
// @ts-expect-error Property 'createExpressCheckoutElement' does not exist on type 'StripeCheckoutFormSdk'.
checkoutFormSdk.createExpressCheckoutElement();

// initCheckoutFormSdk does not accept elementsOptions
stripe.initCheckoutFormSdk({
  clientSecret: 'cs_test_foo',
  // @ts-expect-error Object literal may only specify known properties, and 'elementsOptions' does not exist in type 'StripeCheckoutFormSdkOptions'.
  elementsOptions: {appearance: {}},
});

// initCheckoutFormSdk appearance does not support rules
stripe.initCheckoutFormSdk({
  clientSecret: 'cs_test_foo',
  // @ts-expect-error Type '{ rules: {}; }' is not assignable to type 'Omit<Appearance, "rules">'.
  appearance: {rules: {}},
});

// invalid createForm option values
// @ts-expect-error: layout must be 'expanded' | 'compact'
checkoutFormSdk.createForm({layout: 'invalid'});

checkoutFormSdk.createForm({
  expressCheckout: {
    buttonTheme: {
      // @ts-expect-error: applePay buttonTheme must be 'black' | 'white' | 'white-outline'
      applePay: 'invalid',
    },
  },
});

checkoutFormSdk.createForm({
  expressCheckout: {
    buttonTheme: {
      // @ts-expect-error: googlePay buttonTheme must be 'black' | 'white'
      googlePay: 'invalid',
    },
  },
});

checkoutFormSdk.createForm({
  expressCheckout: {
    buttonTheme: {
      // @ts-expect-error: paypal buttonTheme must be 'gold' | 'blue' | 'silver' | 'white' | 'black'
      paypal: 'invalid',
    },
  },
});

checkoutFormSdk.createForm({
  expressCheckout: {
    buttonTheme: {
      // @ts-expect-error: klarna buttonTheme must be 'dark' | 'light' | 'outlined'
      klarna: 'invalid',
    },
  },
});

checkoutFormSdk.createForm({
  expressCheckout: {
    paymentMethods: {
      // @ts-expect-error: applePay must be 'always' | 'auto' | 'never'
      applePay: 'invalid',
    },
  },
});

checkoutFormSdk.createForm({
  expressCheckout: {
    paymentMethods: {
      // @ts-expect-error: amazonPay must be 'auto' | 'never'
      amazonPay: 'always',
    },
  },
});

checkoutFormSdk.createForm({
  expressCheckout: {
    paymentMethods: {
      // @ts-expect-error: link must be 'auto' | 'never'
      link: 'invalid',
    },
  },
});

checkoutFormSdk.createForm({
  expressCheckout: {
    // @ts-expect-error: buttonHeight must be number
    buttonHeight: 'invalid',
  },
});

// @ts-expect-error: contacts must be an array of ContactOption
checkoutFormSdk.createForm({contacts: 'invalid'});

checkoutFormSdk.createForm({
  features: {
    // @ts-expect-error: promotionCodeCollection must be 'auto' | 'never'
    promotionCodeCollection: 'invalid',
  },
});

checkoutFormSdk.createForm({
  features: {
    amountSummary: {
      // @ts-expect-error: expanded must be 'auto' | 'always'
      expanded: 'invalid',
    },
  },
});

// StripeCheckoutFormSdk.loadActions() omits client-only update methods that
// are driven by the CheckoutForm UI rather than imperative calls.
checkoutFormSdk.loadActions().then((loadActionsResult) => {
  if (loadActionsResult.type === 'success') {
    const {actions} = loadActionsResult;
    // @ts-expect-error Property 'updateEmail' does not exist on StripeCheckoutFormLoadActionsSuccess.
    actions.updateEmail('test@example.com');
    // @ts-expect-error Property 'updatePhoneNumber' does not exist on StripeCheckoutFormLoadActionsSuccess.
    actions.updatePhoneNumber('+1234567890');
    // @ts-expect-error Property 'updateIndividualName' does not exist on StripeCheckoutFormLoadActionsSuccess.
    actions.updateIndividualName('Jane Doe');
    // @ts-expect-error Property 'updateBusinessName' does not exist on StripeCheckoutFormLoadActionsSuccess.
    actions.updateBusinessName('Acme Inc');
    // @ts-expect-error Property 'updateShippingAddress' does not exist on StripeCheckoutFormLoadActionsSuccess.
    actions.updateShippingAddress(null);
    // @ts-expect-error Property 'updateBillingAddress' does not exist on StripeCheckoutFormLoadActionsSuccess.
    actions.updateBillingAddress(null);
    // @ts-expect-error Property 'updateTaxIdInfo' does not exist on StripeCheckoutFormLoadActionsSuccess.
    actions.updateTaxIdInfo(null);
  }
});

// @ts-expect-error: Type '"clover"' is not assignable to type '"endive"'.
const releaseTrain: ReleaseTrain = 'clover';

// @ts-expect-error: consent is required
const missingConsent: PreCollectedConsent = {collectedAt: 1788397200};

const invalidConsent: PreCollectedConsent = {
  // @ts-expect-error: consent must be a string
  consent: 123,
  collectedAt: 1788397200,
};

// @ts-expect-error: collectedAt is required
const missingCollectedAt: PreCollectedConsent = {consent: 'fccons_123'};

const invalidCollectedAt: PreCollectedConsent = {
  consent: 'fccons_123',
  // @ts-expect-error: collectedAt must be a number
  collectedAt: '1788397200',
};

stripe.confirmPayment({
  clientSecret: '',
  // @ts-expect-error: preCollectedConsent is only supported by Financial Connections launch methods
  preCollectedConsent: {
    consent: 'fccons_123',
    collectedAt: 1788397200,
  },
});

// Pricing SDK
// @ts-expect-error: initialization options are required
stripe.initializePricing();
// @ts-expect-error: pricingPolicy is required
stripe.initializePricing({});
// @ts-expect-error: pricingPolicy is required even when overriding currency
stripe.initializePricing({detectedCurrencyOverride: 'gbp'});
// @ts-expect-error: pricingPolicy must be a string
stripe.initializePricing({pricingPolicy: 123});
stripe.initializePricing({
  pricingPolicy: 'prcpol_123',
  // @ts-expect-error: detectedCurrencyOverride must be a string
  detectedCurrencyOverride: 123,
});
// @ts-expect-error: currency must be a string
pricing.setSelectedCurrency(123);
// @ts-expect-error: price must be a string
pricing.resolvePrice(123);
// @ts-expect-error: only change events are supported
pricing.on('ready', () => {});
// @ts-expect-error: only change events are supported
pricing.once('ready', () => {});
// @ts-expect-error: only change events are supported
pricing.off('ready');
// @ts-expect-error: the handler is required
pricing.on('change');
// @ts-expect-error: the handler must accept an empty change event
pricing.on('change', (event: {selectedCurrency: CurrencyInfo}) => {});
// @ts-expect-error: the handler must accept an empty change event
pricing.once('change', (event: {selectedCurrency: CurrencyInfo}) => {});
// @ts-expect-error: the handler must accept an empty change event
pricing.off('change', (event: {selectedCurrency: CurrencyInfo}) => {});
const populatedPricingEvent: PricingChangeEvent = {
  // @ts-expect-error: the change event does not contain selectedCurrency
  selectedCurrency: {currency: 'gbp'},
};
// @ts-expect-error: currency must be a string
const invalidCurrencyInfo: CurrencyInfo = {currency: 123};
// @ts-expect-error: the token ID must be a string
const invalidPricingToken: PricingToken = {id: 123};
// @ts-expect-error: minorUnitsAmountDivisor is required
const missingPricingDivisor: ResolvedPrice = {
  currency: 'gbp',
  unitAmount: null,
  unitAmountDecimal: null,
};

const invalidResolvedPrice: ResolvedPrice = {
  currency: 'gbp',
  // @ts-expect-error: the formatted amount must be a string
  unitAmount: {amount: 1000, minorUnitsAmount: 1000},
  // @ts-expect-error: minorUnitsAmount must be a number
  unitAmountDecimal: {amount: '£10.005', minorUnitsAmount: '1000.5'},
  // @ts-expect-error: minorUnitsAmountDivisor must be a number
  minorUnitsAmountDivisor: '100',
};
pricing.resolvePrice('price_123').then((price) => {
  // @ts-expect-error: unitAmount can be null
  const amount = price.unitAmount.amount;
  // @ts-expect-error: unitAmountDecimal can be null
  const decimalAmount = price.unitAmountDecimal.amount;
});
