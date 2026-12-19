import ServicePageTemplate from '../../components/ServicePageTemplate';
import { SERVICES_DETAIL } from '../../data/servicesDetailData';

export default function WomenEmpowermentPage() {
  return <ServicePageTemplate service={SERVICES_DETAIL['women-empowerment']} />;
}
