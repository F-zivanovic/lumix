import { PricingPageView, pricingMetadata } from '../../_views/pages';

export const generateMetadata = () => pricingMetadata('en');

export default function PricingPage() {
  return <PricingPageView locale="en" />;
}
