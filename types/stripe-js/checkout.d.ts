import {
  LayoutObject,
  Layout,
  TermsOption,
  StripePaymentElement,
  PaymentWalletOptionsOption,
} from './elements/payment';
import {ContactOption, StripeAddressElement} from './elements/address';
import {Appearance, CssFontSource, CustomFontSource} from './elements-group';
import {StripeError} from './stripe';
import {
  StripeCurrencySelectorElement,
  FieldsOption,
  StripeElementBase,
  StripeExpressCheckoutElement,
  StripeExpressCheckoutElementAvailablePaymentMethodsChangeEvent,
  StripeExpressCheckoutElementConfirmEvent,
  StripeExpressCheckoutElementOptions,
  StripeExpressCheckoutElementReadyEvent,
  StripeCheckoutForm,
  StripeLinkSignupElement,
  StripeTaxIdElement,
  StripeTaxIdElementOptions,
  PaymentWalletsOption,
  StripeCheckoutFormConfirmEvent,
  ExpressCheckoutPaymentMethodsOption,
  StripeContactDetailsElement,
  StripeTermsElement,
} from './elements';

type SavedPaymentMethodOption = {
  enableSave?: 'auto' | 'never';
  enableRedisplay?: 'auto' | 'never';
};

export interface StripeCheckoutElementsOptions {
  appearance?: Appearance;
  loader?: 'auto' | 'always' | 'never';
  fonts?: Array<CssFontSource | CustomFontSource>;
  savedPaymentMethod?: SavedPaymentMethodOption;
  syncAddressCheckbox?: 'billing' | 'shipping' | 'none';
}

export interface StripeCheckoutElementsSdkOptions {
  clientSecret: Promise<string> | string;
  elementsOptions?: StripeCheckoutElementsOptions;
  adaptivePricing?: {allowed?: boolean};
  defaultValues?: {
    billingAddress?: StripeCheckoutContact;
    shippingAddress?: StripeCheckoutContact;
    email?: string;
    phoneNumber?: string;
  };
}

export interface StripeCheckoutFormSdkOptions {
  clientSecret: Promise<string> | string;
  appearance?: Omit<Appearance, 'rules'>;
  loader?: 'auto' | 'always' | 'never';
  fonts?: Array<CssFontSource | CustomFontSource>;
  savedPaymentMethod?: SavedPaymentMethodOption;
  defaultValues?: {
    billingAddress?: StripeCheckoutContact;
    shippingAddress?: StripeCheckoutContact;
    email?: string;
    phoneNumber?: string;
  };
}

/* Elements with CheckoutSessions API types */
export type StripeCheckoutAddress = {
  country: string;
  line1?: string | null;
  line2?: string | null;
  city?: string | null;
  postal_code?: string | null;
  state?: string | null;
};

export type StripeCheckoutAdjustableQuantity = {
  maximum: number;
  minimum: number;
};

export type StripeCheckoutBillingInterval = 'day' | 'month' | 'week' | 'year';

export type StripeCheckoutContact = {
  name?: string | null;
  address: StripeCheckoutAddress;
};

export type StripeCheckoutDeliveryEstimate = {
  maximum: StripeCheckoutEstimate | null;
  minimum: StripeCheckoutEstimate | null;
};

export type StripeCheckoutAmount = {minorUnitsAmount: number; amount: string};

export type StripeCheckoutDiscountAmount = StripeCheckoutAmount & {
  displayName: string;
  promotionCode: string | null;
  recurring:
    | {type: 'forever'}
    | {type: 'repeating'; durationInMonths: number}
    | null;
  percentOff: number | null;
};

export type StripeCheckoutDueNext = {
  subtotal: StripeCheckoutAmount;
  total: StripeCheckoutAmount;
  discount: StripeCheckoutAmount;
  taxInclusive: StripeCheckoutAmount;
  taxExclusive: StripeCheckoutAmount;
  billingCycleAnchor: number | null;
};

export type StripeCheckoutEstimate = {
  unit: 'business_day' | 'day' | 'hour' | 'week' | 'month';
  value: number;
};

export type StripeCheckoutLastPaymentError = {
  message: string;
};

export type StripeCheckoutRedirectBehavior = 'always' | 'if_required';

export type StripeCheckoutSavedPaymentMethod = {
  id: string;
  type: 'card';
  card: {
    brand: string;
    expMonth: number;
    expYear: number;
    last4: string;
  };
  billingDetails: {
    email?: string | null;
    name?: string | null;
    phone?: string | null;
    address?: {
      line1?: string | null;
      line2?: string | null;
      city?: string | null;
      postal_code?: string | null;
      state?: string | null;
      country?: string | null;
    } | null;
  };
};

export type StripeCheckoutTaxAmount = StripeCheckoutAmount & {
  inclusive: boolean;
  displayName: string;
  percentage?: number;
};

export type StripeCheckoutLineItem = {
  id: string;
  name: string;
  discount: StripeCheckoutAmount;
  subtotal: StripeCheckoutAmount;
  total: StripeCheckoutAmount;
  taxExclusive: StripeCheckoutAmount;
  taxInclusive: StripeCheckoutAmount;
  unitAmount: StripeCheckoutAmount;
  unitAmountDecimal: StripeCheckoutAmount | null;
  description: string | null;
  quantity: number;
  unitLabel: string | null;
  discountAmounts: Array<StripeCheckoutDiscountAmount> | null;
  taxAmounts: Array<StripeCheckoutTaxAmount> | null;
  recurring: {
    interval: StripeCheckoutBillingInterval;
    intervalCount: number;
    usageType: 'metered' | 'licensed';
  } | null;
  adjustableQuantity: StripeCheckoutAdjustableQuantity | null;
  images: string[];
  priceId: string;
  isRemovable: boolean;
  pricing: StripeCheckoutGraduatedPricing | StripeCheckoutVolumePricing | null;
  transformQuantity: StripeCheckoutTransformQuantity | null;
};

export type StripeCheckoutTransformQuantity = {
  divideBy: number;
  round: 'up' | 'down';
  packageCount: number;
};

export type StripeCheckoutGraduatedPricing = {
  tiersMode: 'graduated';
  tiers: Array<StripeCheckoutTierBreakdown>;
  recurringTiers: Array<StripeCheckoutTierBreakdown> | null;
};

export type StripeCheckoutVolumePricing = {
  tiersMode: 'volume';
  tiers: Array<StripeCheckoutTierBreakdown>;
  recurringTiers: Array<StripeCheckoutTierBreakdown> | null;
};

export type StripeCheckoutTierBreakdown = {
  upTo: number | null;
  unitAmount: StripeCheckoutAmount | null;
  unitAmountDecimal: StripeCheckoutAmount | null;
  flatAmount: StripeCheckoutAmount | null;
  flatAmountDecimal: StripeCheckoutAmount | null;
  quantity: number;
  total: StripeCheckoutAmount | null;
};

export type StripeCheckoutRecurring = {
  interval: StripeCheckoutBillingInterval;
  intervalCount: number;
  isProrated: boolean;
  dueNext: StripeCheckoutDueNext;
  trial: StripeCheckoutTrial | null;
};

export type StripeCheckoutShipping = {
  shippingOption: StripeCheckoutShippingOption;
  taxAmounts: Array<StripeCheckoutTaxAmount> | null;
};

export type StripeCheckoutShippingOption = StripeCheckoutAmount & {
  id: string;
  currency: string;
  displayName: string | null;
  deliveryEstimate: StripeCheckoutDeliveryEstimate | null;
};

export type StripeCheckoutStatus =
  | {type: 'open'}
  | {type: 'expired'}
  | {
      type: 'complete';
      paymentStatus: 'paid' | 'unpaid' | 'no_payment_required';
    };

export type StripeCheckoutSurchargeStatus =
  | {status: 'requires_input'}
  | {status: 'complete'}
  | {status: 'failed'};

export type StripeCheckoutTaxStatus =
  | {status: 'ready'}
  | {status: 'requires_shipping_address'}
  | {status: 'requires_billing_address'};

export type StripeCheckoutTotalSummary = {
  appliedBalance: StripeCheckoutAmount;
  balanceAppliedToNextInvoice: boolean;
  discount: StripeCheckoutAmount;
  shippingRate: StripeCheckoutAmount;
  subtotal: StripeCheckoutAmount;
  surcharge: StripeCheckoutAmount;
  taxExclusive: StripeCheckoutAmount;
  taxInclusive: StripeCheckoutAmount;
  total: StripeCheckoutAmount;
};

export type StripeCheckoutTrial = {
  trialEnd: number;
  trialPeriodDays: number;
};

export type StripeCheckoutOptionalItem = {
  priceId: string;
  name: string;
  description: string | null;
  unitAmount: StripeCheckoutAmount;
  unitAmountDecimal: StripeCheckoutAmount | null;
  unitLabel: string | null;
  quantity: number;
  adjustableQuantity: StripeCheckoutAdjustableQuantity | null;
  recurring: {
    interval: StripeCheckoutBillingInterval;
    intervalCount: number;
  } | null;
  images: string[];
  isSelected: boolean;
};

export type StripeCheckoutCurrencyOption = StripeCheckoutAmount & {
  currency: string;
  currencyConversion?: {fxRate: number; sourceCurrency: string};
};

export type StripeCheckoutTaxIdType =
  | 'ad_nrt'
  | 'ae_trn'
  | 'al_tin'
  | 'am_tin'
  | 'ao_tin'
  | 'ar_cuit'
  | 'au_abn'
  | 'au_arn'
  | 'ba_tin'
  | 'bb_tin'
  | 'bg_uic'
  | 'bh_vat'
  | 'bo_tin'
  | 'br_cnpj'
  | 'br_cpf'
  | 'bs_tin'
  | 'by_tin'
  | 'ca_bn'
  | 'ca_gst_hst'
  | 'ca_pst_bc'
  | 'ca_pst_mb'
  | 'ca_pst_sk'
  | 'ca_qst'
  | 'cd_nif'
  | 'ch_uid'
  | 'ch_vat'
  | 'cl_tin'
  | 'cn_tin'
  | 'co_nit'
  | 'cr_tin'
  | 'de_stn'
  | 'do_rcn'
  | 'ec_ruc'
  | 'eg_tin'
  | 'es_cif'
  | 'eu_oss_vat'
  | 'eu_vat'
  | 'gb_vat'
  | 'ge_vat'
  | 'gn_nif'
  | 'hk_br'
  | 'hr_oib'
  | 'hu_tin'
  | 'ic_nif'
  | 'id_npwp'
  | 'il_vat'
  | 'in_gst'
  | 'is_vat'
  | 'jp_cn'
  | 'jp_rn'
  | 'jp_trn'
  | 'ke_pin'
  | 'kh_tin'
  | 'kr_brn'
  | 'kz_bin'
  | 'li_uid'
  | 'li_vat'
  | 'lk_vat'
  | 'ma_vat'
  | 'md_vat'
  | 'me_pib'
  | 'mk_vat'
  | 'mr_nif'
  | 'mx_rfc'
  | 'my_frp'
  | 'my_itn'
  | 'my_sst'
  | 'ng_tin'
  | 'no_vat'
  | 'no_voec'
  | 'np_pan'
  | 'nz_gst'
  | 'om_vat'
  | 'pe_ruc'
  | 'ph_tin'
  | 'ro_tin'
  | 'rs_pib'
  | 'ru_inn'
  | 'ru_kpp'
  | 'sa_vat'
  | 'sg_gst'
  | 'sg_uen'
  | 'si_tin'
  | 'sn_ninea'
  | 'sr_fin'
  | 'sv_nit'
  | 'th_vat'
  | 'tj_tin'
  | 'tr_tin'
  | 'tw_vat'
  | 'tz_vat'
  | 'ua_vat'
  | 'ug_tin'
  | 'us_ein'
  | 'uy_ruc'
  | 'uz_tin'
  | 'uz_vat'
  | 've_rif'
  | 'vn_tin'
  | 'za_vat'
  | 'zm_tin'
  | 'zw_tin';

export type StripeCheckoutTaxId = {
  type: StripeCheckoutTaxIdType;
  value: string;
};

export type StripeCheckoutTaxIdInfo = {
  taxId: StripeCheckoutTaxId;
  businessName: string;
};

/* Custom Checkout session */
export interface StripeCheckoutSession {
  billingAddress: StripeCheckoutContact | null;
  businessName: string | null;
  nameCollection: {
    individualName: string | null;
    businessName: string | null;
  } | null;
  canConfirm: boolean;
  currency: string;
  currencyOptions: Array<StripeCheckoutCurrencyOption> | null;
  discountAmounts: Array<StripeCheckoutDiscountAmount> | null;
  email: string | null;
  id: string;
  lastPaymentError: StripeCheckoutLastPaymentError | null;
  lineItems: Array<StripeCheckoutLineItem>;
  livemode: boolean;
  minorUnitsAmountDivisor: number;
  phoneNumber: string | null;
  recurring: StripeCheckoutRecurring | null;
  savedPaymentMethods: Array<StripeCheckoutSavedPaymentMethod> | null;
  shipping: StripeCheckoutShipping | null;
  shippingAddress: StripeCheckoutContact | null;
  shippingOptions: Array<StripeCheckoutShippingOption>;
  status: StripeCheckoutStatus;
  surcharge: StripeCheckoutSurchargeStatus | null;
  tax: StripeCheckoutTaxStatus;
  taxAmounts: Array<StripeCheckoutTaxAmount> | null;
  taxIdInfo: StripeCheckoutTaxIdInfo | null;
  total: StripeCheckoutTotalSummary;
  optionalItems: Array<StripeCheckoutOptionalItem> | null;
}

export type StripeCheckoutPaymentElementOptions = {
  layout?: Layout | LayoutObject;
  paymentMethodOrder?: Array<string>;
  readOnly?: boolean;
  terms?: TermsOption;
  fields?: FieldsOption;
  wallets?: PaymentWalletsOption;
  walletOptions?: PaymentWalletOptionsOption;
};

export type StripeCheckoutAddressElementOptions = {
  contacts?: ContactOption[];
  display?: {
    name?: 'full' | 'split' | 'organization';
  };
  /**
   * Control which additional fields to display in the AddressElement.
   */
  fields?: {
    phone?: 'always' | 'never' | 'auto';
    /**
     * Requires beta access:
     * Contact [Stripe support](https://support.stripe.com/) for more information.
     */
    name?: 'never' | 'auto';
  };
};

export type StripeCheckoutContactDetailsElementOptions = Record<string, never>;

export type StripeCheckoutTermsElementOptions = Record<string, never>;

export type StripeCheckoutLinkSignupElementOptions = {
  defaultValues?: {
    email?: string;
    name?: string;
    phone?: string;
  };
};

/**
 * Wallet button theme options for CheckoutForm.
 */
export type PaymentFormWalletButtonTheme = {
  applePay?: 'black' | 'white' | 'white-outline';
  googlePay?: 'black' | 'white';
  paypal?: 'gold' | 'blue' | 'silver' | 'white' | 'black';
  klarna?: 'dark' | 'light' | 'outlined';
};

export type StripeCheckoutFormOptions = {
  /**
   * The layout of the CheckoutForm.
   * 
   * 'compact' layout requires beta access. Contact [Stripe support](https://support.stripe.com/) for more information.
   */
  layout?: 'expanded' | 'compact';

  /**
   * An array of saved addresses to display in the CheckoutForm.
   */
  contacts?: ContactOption[];

  /**
   * Express checkout configuration options.
   */
  expressCheckout?: {
    /**
     * By default, the height of the buttons are 44px.
     * You can override this to specify a custom button height in the range of 40px-55px.
     */
    buttonHeight?: number;
    /**
     * Button theme options for express checkout payment methods.
     */
    buttonTheme?: PaymentFormWalletButtonTheme;
    /**
     * Control payment method display for express checkout in the CheckoutForm.
     */
    paymentMethods?: ExpressCheckoutPaymentMethodsOption;
  };

  /**
   * Client-side feature configuration for the CheckoutForm.
   */
  features?: {
    /**
     * Control whether the promotion code collection UI is displayed in the CheckoutForm.
     *
     * Only applies when `allow_promotion_codes`is enabled on the Checkout Session.
     *
     * @default 'auto'
     * @docs https://stripe.com/docs/checkout/promotion-codes
     */
    promotionCodeCollection?: 'auto' | 'never';
    /**
     * Control whether the amount summary can be collapsed in the CheckoutForm.
     *
     * By default, the amount summary starts collapsed when it has expandable
     * content, and the customer can expand or collapse it.
     *
     * Set to `'always'` to keep the amount summary expanded and prevent it from
     * being collapsed.
     *
     * @default 'auto'
     */
    amountSummary?: {
      expanded?: 'auto' | 'always';
    };
  };
};

export type StripeCheckoutExpressCheckoutElementOptions = {
  buttonHeight: StripeExpressCheckoutElementOptions['buttonHeight'];
  buttonTheme: StripeExpressCheckoutElementOptions['buttonTheme'];
  buttonType: StripeExpressCheckoutElementOptions['buttonType'];
  layout: StripeExpressCheckoutElementOptions['layout'];
  paymentMethodOrder: StripeExpressCheckoutElementOptions['paymentMethodOrder'];
  paymentMethods: StripeExpressCheckoutElementOptions['paymentMethods'];
};

export type StripeCheckoutUpdateHandler = (
  session: StripeCheckoutSession
) => void;

export type StripeCheckoutExpressCheckoutElement = StripeElementBase & {
  /**
   * Triggered when the element is fully rendered.
   */
  on(
    eventType: 'ready',
    handler: (event: StripeExpressCheckoutElementReadyEvent) => any
  ): StripeCheckoutExpressCheckoutElement;
  once(
    eventType: 'ready',
    handler: (event: StripeExpressCheckoutElementReadyEvent) => any
  ): StripeCheckoutExpressCheckoutElement;
  off(
    eventType: 'ready',
    handler?: (event: StripeExpressCheckoutElementReadyEvent) => any
  ): StripeCheckoutExpressCheckoutElement;

  /**
   * Triggered when the element gains focus.
   */
  on(
    eventType: 'focus',
    handler: (event: {elementType: 'expressCheckout'}) => any
  ): StripeCheckoutExpressCheckoutElement;
  once(
    eventType: 'focus',
    handler: (event: {elementType: 'expressCheckout'}) => any
  ): StripeCheckoutExpressCheckoutElement;
  off(
    eventType: 'focus',
    handler?: (event: {elementType: 'expressCheckout'}) => any
  ): StripeCheckoutExpressCheckoutElement;

  /**
   * Triggered when the element loses focus.
   */
  on(
    eventType: 'blur',
    handler: (event: {elementType: 'expressCheckout'}) => any
  ): StripeCheckoutExpressCheckoutElement;
  once(
    eventType: 'blur',
    handler: (event: {elementType: 'expressCheckout'}) => any
  ): StripeCheckoutExpressCheckoutElement;
  off(
    eventType: 'blur',
    handler?: (event: {elementType: 'expressCheckout'}) => any
  ): StripeCheckoutExpressCheckoutElement;

  /**
   * Triggered when the escape key is pressed within the element.
   */
  on(
    eventType: 'escape',
    handler: (event: {elementType: 'expressCheckout'}) => any
  ): StripeCheckoutExpressCheckoutElement;
  once(
    eventType: 'escape',
    handler: (event: {elementType: 'expressCheckout'}) => any
  ): StripeCheckoutExpressCheckoutElement;
  off(
    eventType: 'escape',
    handler?: (event: {elementType: 'expressCheckout'}) => any
  ): StripeCheckoutExpressCheckoutElement;

  /**
   * Triggered when the element fails to load.
   */
  on(
    eventType: 'loaderror',
    handler: (event: {
      elementType: 'expressCheckout';
      error: StripeError;
    }) => any
  ): StripeCheckoutExpressCheckoutElement;
  once(
    eventType: 'loaderror',
    handler: (event: {
      elementType: 'expressCheckout';
      error: StripeError;
    }) => any
  ): StripeCheckoutExpressCheckoutElement;
  off(
    eventType: 'loaderror',
    handler?: (event: {
      elementType: 'expressCheckout';
      error: StripeError;
    }) => any
  ): StripeCheckoutExpressCheckoutElement;

  /**
   * Triggered when a buyer authorizes a payment within a supported payment method.
   */
  on(
    eventType: 'confirm',
    handler: (event: StripeExpressCheckoutElementConfirmEvent) => any
  ): StripeCheckoutExpressCheckoutElement;
  once(
    eventType: 'confirm',
    handler: (event: StripeExpressCheckoutElementConfirmEvent) => any
  ): StripeCheckoutExpressCheckoutElement;
  off(
    eventType: 'confirm',
    handler?: (event: StripeExpressCheckoutElementConfirmEvent) => any
  ): StripeCheckoutExpressCheckoutElement;

  /**
   * Triggered when a payment interface is dismissed (e.g., a buyer closes the payment interface)
   */
  on(
    eventType: 'cancel',
    handler: (event: {elementType: 'expressCheckout'}) => any
  ): StripeCheckoutExpressCheckoutElement;
  once(
    eventType: 'cancel',
    handler: (event: {elementType: 'expressCheckout'}) => any
  ): StripeCheckoutExpressCheckoutElement;
  off(
    eventType: 'cancel',
    handler?: (event: {elementType: 'expressCheckout'}) => any
  ): StripeCheckoutExpressCheckoutElement;

  /**
   * Triggered when the available payment methods change.
   */
  on(
    eventType: 'availablepaymentmethodschange',
    handler: (
      event: StripeExpressCheckoutElementAvailablePaymentMethodsChangeEvent
    ) => any
  ): StripeCheckoutExpressCheckoutElement;
  once(
    eventType: 'availablepaymentmethodschange',
    handler: (
      event: StripeExpressCheckoutElementAvailablePaymentMethodsChangeEvent
    ) => any
  ): StripeCheckoutExpressCheckoutElement;
  off(
    eventType: 'availablepaymentmethodschange',
    handler?: (
      event: StripeExpressCheckoutElementAvailablePaymentMethodsChangeEvent
    ) => any
  ): StripeCheckoutExpressCheckoutElement;

  /**
   * Updates the options the `ExpressCheckoutElement` was initialized with.
   * Updates are merged into the existing configuration.
   */
  update: StripeExpressCheckoutElement['update'];
};

type AnyBuyerError = {message: string; code: null};
type ApplyPromotionCodeError =
  | {message: string; code: 'invalidCode'}
  | {message: string; code: 'promotionCodeAmountInsufficient'}
  | AnyBuyerError;
export type StripeCheckoutApplyPromotionCodeResult =
  | {type: 'success'; session: StripeCheckoutSession}
  | {type: 'error'; error: ApplyPromotionCodeError};

export type StripeCheckoutRemovePromotionCodeResult =
  | {type: 'success'; session: StripeCheckoutSession}
  | {type: 'error'; error: AnyBuyerError};

export type StripeCheckoutUpdateAddressResult =
  | {type: 'success'; session: StripeCheckoutSession}
  | {type: 'error'; error: AnyBuyerError};

export type StripeCheckoutUpdatePhoneNumberResult =
  | {type: 'success'; session: StripeCheckoutSession}
  | {type: 'error'; error: never};

export type StripeCheckoutUpdateIndividualNameResult =
  | {type: 'success'; session: StripeCheckoutSession}
  | {type: 'error'; error: never};

export type StripeCheckoutUpdateBusinessNameResult =
  | {type: 'success'; session: StripeCheckoutSession}
  | {type: 'error'; error: never};

type UpdateEmailError =
  | {message: string; code: 'incompleteEmail'}
  | {message: string; code: 'invalidEmail'};
export type StripeCheckoutUpdateEmailResult =
  | {type: 'success'; session: StripeCheckoutSession}
  | {type: 'error'; error: UpdateEmailError};

export type StripeCheckoutUpdateLineItemQuantityResult =
  | {type: 'success'; session: StripeCheckoutSession}
  | {type: 'error'; error: AnyBuyerError};

export type StripeCheckoutAddOptionalLineItemResult =
  | {type: 'success'; session: StripeCheckoutSession}
  | {type: 'error'; error: {message: string; code: null}};

export type StripeCheckoutRemoveOptionalLineItemResult =
  | {type: 'success'; session: StripeCheckoutSession}
  | {
      type: 'error';
      error:
        | {
            message: string;
            code: 'promotionCodeAmountInsufficient';
            promotionCodeAmountInsufficient: {
              minimumAmount: number;
              minimumAmountCurrency: string;
            };
          }
        | {message: string; code: 'couponAppliesToNothing'}
        | {message: string; code: null};
    };

export type StripeCheckoutUpdateShippingOptionResult =
  | {type: 'success'; session: StripeCheckoutSession}
  | {type: 'error'; error: AnyBuyerError};

type UpdateTaxIdInfoError =
  | {message: string; code: 'invalidTaxId'}
  | AnyBuyerError;
export type StripeCheckoutUpdateTaxIdInfoResult =
  | {type: 'success'; session: StripeCheckoutSession}
  | {type: 'error'; error: UpdateTaxIdInfoError};

type ConfirmError =
  | {
      message: string;
      code: 'paymentFailed';
      paymentFailed: {
        declineCode: string | null;
      };
    }
  | AnyBuyerError;
export type StripeCheckoutConfirmResult =
  | {type: 'success'; session: StripeCheckoutSession}
  | {type: 'error'; error: ConfirmError};

type RunServerUpdateFunction = () => Promise<unknown>;
export type StripeCheckoutRunServerUpdateResult =
  | {type: 'success'; session: StripeCheckoutSession}
  | {type: 'error'; error: AnyBuyerError};

type ValidateElementsValidationError = {
  message: string;
  element:
    | 'payment'
    | 'checkoutForm'
    | 'contactDetails'
    | 'shippingAddress'
    | 'billingAddress'
    | 'taxId'
    | 'terms'
    | 'linkSignup'
    | 'linkAuthentication';
};
type ValidateElementsError = {
  code: 'validation_error' | 'no_elements' | null;
  message: string;
  validation_errors: ValidateElementsValidationError[];
};
export type StripeCheckoutValidateElementsResult =
  | {type: 'success'; session: StripeCheckoutSession}
  | {type: 'error'; error: ValidateElementsError};

type LoadActionsError = {message: string; code: null};
export type StripeCheckoutLoadActionsSuccess = {
  applyPromotionCode: (
    promotionCode: string
  ) => Promise<StripeCheckoutApplyPromotionCodeResult>;
  removePromotionCode: () => Promise<StripeCheckoutRemovePromotionCodeResult>;
  updateShippingAddress: (
    shippingAddress: StripeCheckoutContact | null
  ) => Promise<StripeCheckoutUpdateAddressResult>;
  updateBillingAddress: (
    billingAddress: StripeCheckoutContact | null
  ) => Promise<StripeCheckoutUpdateAddressResult>;
  updatePhoneNumber: (
    phoneNumber: string | null
  ) => Promise<StripeCheckoutUpdatePhoneNumberResult>;
  updateEmail: (
    email: string | null
  ) => Promise<StripeCheckoutUpdateEmailResult>;
  updateIndividualName: (
    individualName: string | null
  ) => Promise<StripeCheckoutUpdateIndividualNameResult>;
  updateBusinessName: (
    businessName: string | null
  ) => Promise<StripeCheckoutUpdateBusinessNameResult>;
  updateLineItemQuantity: (args: {
    lineItem: string;
    quantity: number;
  }) => Promise<StripeCheckoutUpdateLineItemQuantityResult>;
  updateTaxIdInfo: (
    taxIdInfo: StripeCheckoutTaxIdInfo | null
  ) => Promise<StripeCheckoutUpdateTaxIdInfoResult>;
  updateShippingOption: (
    shippingOption: string
  ) => Promise<StripeCheckoutUpdateShippingOptionResult>;
  confirm: (args?: {
    returnUrl?: string;
    redirect?: StripeCheckoutRedirectBehavior;
    paymentMethod?: string;
    savePaymentMethod?: boolean;
    email?: string;
    phoneNumber?: string;
    billingAddress?: StripeCheckoutContact;
    shippingAddress?: StripeCheckoutContact;
    expressCheckoutConfirmEvent?: StripeExpressCheckoutElementConfirmEvent;
    formConfirmEvent?: StripeCheckoutFormConfirmEvent;
    onRequiresApproval?: () => Promise<void>;
  }) => Promise<StripeCheckoutConfirmResult>;
  getSession: () => StripeCheckoutSession;
  runServerUpdate: (
    userFunction: RunServerUpdateFunction
  ) => Promise<StripeCheckoutRunServerUpdateResult>;
  validateElements: () => Promise<StripeCheckoutValidateElementsResult>;
  addOptionalLineItem: (
    priceId: string
  ) => Promise<StripeCheckoutAddOptionalLineItemResult>;
  removeOptionalLineItem: (
    priceId: string
  ) => Promise<StripeCheckoutRemoveOptionalLineItemResult>;
};
export type StripeCheckoutLoadActionsResult =
  | {type: 'success'; actions: StripeCheckoutLoadActionsSuccess}
  | {type: 'error'; error: LoadActionsError};

/**
 * Form SDK actions omit the client-only update methods that are handled
 * internally by the CheckoutForm UI. Merchants using `initCheckoutFormSdk`
 * should drive these fields via the form, not via imperative action calls.
 */
export type StripeCheckoutFormLoadActionsSuccess = Omit<
  StripeCheckoutLoadActionsSuccess,
  | 'updateEmail'
  | 'updatePhoneNumber'
  | 'updateIndividualName'
  | 'updateBusinessName'
  | 'updateShippingAddress'
  | 'updateBillingAddress'
  | 'updateTaxIdInfo'
>;
export type StripeCheckoutFormLoadActionsResult =
  | {type: 'success'; actions: StripeCheckoutFormLoadActionsSuccess}
  | {type: 'error'; error: LoadActionsError};

export interface StripeCheckoutElementsSdk {
  on: (event: 'change', handler: StripeCheckoutUpdateHandler) => void;
  loadActions: () => Promise<StripeCheckoutLoadActionsResult>;

  changeAppearance: (appearance: Appearance) => void;
  loadFonts: (fonts: Array<CssFontSource | CustomFontSource>) => void;

  getPaymentElement(): StripePaymentElement | null;
  getBillingAddressElement(): StripeAddressElement | null;
  getShippingAddressElement(): StripeAddressElement | null;
  getExpressCheckoutElement(): StripeCheckoutExpressCheckoutElement | null;
  getCurrencySelectorElement(): StripeCurrencySelectorElement | null;
  getContactDetailsElement(): StripeContactDetailsElement | null;
  /* Requires beta header when initializing Stripe: @docs https://docs.stripe.com/tax/advanced/tax-ids?payment-ui=embedded-components#render-tax-id-element */
  getTaxIdElement(): StripeTaxIdElement | null;
  /* Requires beta access: Contact [Stripe support](https://support.stripe.com/) for more information. */
  getTermsElement(): StripeTermsElement | null;
  /* Requires beta access: Contact [Stripe support](https://support.stripe.com/) for more information. */
  getLinkSignupElement(): StripeLinkSignupElement | null;

  createPaymentElement(
    options?: StripeCheckoutPaymentElementOptions
  ): StripePaymentElement;
  createBillingAddressElement(
    options?: StripeCheckoutAddressElementOptions
  ): StripeAddressElement;
  createShippingAddressElement(
    options?: StripeCheckoutAddressElementOptions
  ): StripeAddressElement;
  createExpressCheckoutElement(
    options?: StripeCheckoutExpressCheckoutElementOptions
  ): StripeCheckoutExpressCheckoutElement;
  createCurrencySelectorElement(): StripeCurrencySelectorElement;
  /* Requires beta header when initializing Stripe: @docs https://docs.stripe.com/tax/advanced/tax-ids?payment-ui=embedded-components#render-tax-id-element */
  createTaxIdElement(options?: StripeTaxIdElementOptions): StripeTaxIdElement;
  createContactDetailsElement(
    options?: StripeCheckoutContactDetailsElementOptions
  ): StripeContactDetailsElement;
  /* Requires beta access: Contact [Stripe support](https://support.stripe.com/) for more information. */
  createTermsElement(
    options?: StripeCheckoutTermsElementOptions
  ): StripeTermsElement;
  /* Requires beta access: Contact [Stripe support](https://support.stripe.com/) for more information. */
  createLinkSignupElement(
    options?: StripeCheckoutLinkSignupElementOptions
  ): StripeLinkSignupElement;
}

/* Requires beta access: Contact [Stripe support](https://support.stripe.com/) for more information. */
export interface StripeCheckoutFormSdk {
  on: (event: 'change', handler: StripeCheckoutUpdateHandler) => void;
  loadActions: () => Promise<StripeCheckoutFormLoadActionsResult>;

  changeAppearance: (appearance: Omit<Appearance, 'rules'>) => void;
  loadFonts: (fonts: Array<CssFontSource | CustomFontSource>) => void;

  /* Requires beta access: Contact [Stripe support](https://support.stripe.com/) for more information. */
  createForm(options?: StripeCheckoutFormOptions): StripeCheckoutForm;
  /* Requires beta access: Contact [Stripe support](https://support.stripe.com/) for more information. */
  getForm(): StripeCheckoutForm | null;

  createCurrencySelectorElement(): StripeCurrencySelectorElement;
  getCurrencySelectorElement(): StripeCurrencySelectorElement | null;
}
