import { HomeView, homeMetadata } from '../_views/pages';

export const generateMetadata = () => homeMetadata('sr');

export default function HomePageSr() {
  return <HomeView locale="sr" />;
}
