import ServicePageTemplate from '../../components/ServicePageTemplate';
import { SERVICES_DETAIL } from '../../data/servicesDetailData';

export default function FoodSecurityPage() {
  return <ServicePageTemplate service={SERVICES_DETAIL['food-security']} />;
}
