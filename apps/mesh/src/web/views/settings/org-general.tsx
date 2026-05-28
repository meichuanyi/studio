import { Page } from "@/web/components/page";
import { ConnectBanner } from "@/web/components/connect/connect-banner";
import { OrganizationForm } from "@/web/components/settings/organization-form";
import { DomainSettings } from "@/web/components/settings/domain-settings";
import { DefaultHomeAgentsForm } from "@/web/components/settings/default-home-agents-form";
import { DeleteOrganizationSection } from "@/web/components/settings/delete-organization-section";
import { SettingsPage } from "@/web/components/settings/settings-section";

export function OrgGeneralPage() {
  return (
    <Page>
      <Page.Content>
        <Page.Body>
          <SettingsPage>
            <Page.Title>Organization</Page.Title>
            <ConnectBanner />
            <OrganizationForm />
            <DomainSettings />
            <DefaultHomeAgentsForm />
            <DeleteOrganizationSection />
          </SettingsPage>
        </Page.Body>
      </Page.Content>
    </Page>
  );
}
