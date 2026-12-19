import ServicePageTemplate from '../../components/ServicePageTemplate';
import { SERVICES_DETAIL } from '../../data/servicesDetailData';

export default function CommunityWelfarePage() {
  return <ServicePageTemplate service={SERVICES_DETAIL['community-welfare']} />;
}
