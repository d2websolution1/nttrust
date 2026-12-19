import ServicePageTemplate from '../../components/ServicePageTemplate';
import { SERVICES_DETAIL } from '../../data/servicesDetailData';

export default function EducationPage() {
  return <ServicePageTemplate service={SERVICES_DETAIL.education} />;
}
