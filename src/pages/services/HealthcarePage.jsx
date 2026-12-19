import ServicePageTemplate from '../../components/ServicePageTemplate';
import { SERVICES_DETAIL } from '../../data/servicesDetailData';

export default function HealthcarePage() {
  return <ServicePageTemplate service={SERVICES_DETAIL.healthcare} />;
}
