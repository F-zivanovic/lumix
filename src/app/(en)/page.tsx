import { HomeView, homeMetadata } from '../_views/pages';

export const generateMetadata = () => homeMetadata('en');

export default function HomePage() {
  return <HomeView locale="en" />;
}
