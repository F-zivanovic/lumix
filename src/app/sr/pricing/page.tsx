import { PricingPageView, pricingMetadata } from '../../_views/pages';

export const generateMetadata = () => pricingMetadata('sr');

export default function PricingPageSr() {
  return <PricingPageView locale="sr" />;
}
