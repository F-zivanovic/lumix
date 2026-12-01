import type { BillingPeriod } from '@/content/types';
import { isExternal } from '@/lib/i18n';

/**
 * Link dugmeta paketa. Za internu registraciju (/signup) dodaje izabrani paket i period;
 * spoljni link (trenutno Instagram) ostaje kakav jeste.
 */
export function planHref(signupHref: string, planId: string, period: BillingPeriod): string {
  return isExternal(signupHref) ? signupHref : `${signupHref}?plan=${planId}&billing=${period}`;
}
