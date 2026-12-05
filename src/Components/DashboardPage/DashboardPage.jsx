
import WelcomeSection from "../WelcomeHeader/WelcomeHeader";
import StatsCards from "../StatsCard/StatsCards";
import PropertiesChart from "../PropertiesByType/PropertiesByType";
import QuickActions from "../QuickActions/QuickActions";
import LatestProperties from "../LatestProperties/LatestProperties";
import WebsiteStatus from "../WebsiteStatus/WebsiteStatus";
import SiteInformation from "../SiteInformation/SiteInformation";

function DashboardPage({
  onAddProperty,
  onViewContacts,
  onEditAbout,
  onUpdateContact,
  onOpenWebsite,
  onViewAllProperties,
}) {

  return (
    <>
      <WelcomeSection />
      <StatsCards />

      <section className="dashboard-row dashboard-row-middle">
        <div className="chart-wrapper">
          <PropertiesChart />
        </div>

        <div className="actions-wrapper">
          <QuickActions
            onAddProperty={onAddProperty}
            onViewContacts={onViewContacts}
            onEditAbout={onEditAbout}
            onUpdateContact={onUpdateContact}
          />
        </div>

        <div className="status-wrapper">
          <WebsiteStatus onOpenWebsite={onOpenWebsite} />
        </div>
      </section>

      <section className="dashboard-row dashboard-row-bottom">
        <div className="properties-wrapper">
          <LatestProperties onViewAll={onViewAllProperties} />
        </div>

        <div className="information-wrapper">
          <SiteInformation />
        </div>
      </section>
    </>
  );
}

export default DashboardPage;