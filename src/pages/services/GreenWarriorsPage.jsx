import ServicePageTemplate from '../../components/ServicePageTemplate';
import { SERVICES_DETAIL } from '../../data/servicesDetailData';

export default function GreenWarriorsPage() {
  return <ServicePageTemplate service={SERVICES_DETAIL['green-warriors']} />;
}
