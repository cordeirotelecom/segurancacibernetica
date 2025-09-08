import { Hero } from "@/components/sections/HeroProfessional";
import { ServicesReal } from "@/components/sections/ServicesReal";
import { ComplianceCenter } from "@/components/sections/ComplianceCenter";
import { AboutUs } from "@/components/sections/AboutUs";
import { ContactReal } from "@/components/sections/ContactReal";
import { NotificationProvider } from '@/components/ui/notification-system';
import { ThemeProvider } from '@/contexts/ThemeContext';

export default function Home() {
  return (
    <ThemeProvider>
      <NotificationProvider>
        <main>
          <Hero />
          <ServicesReal />
          <ComplianceCenter />
          <AboutUs />
          <ContactReal />
        </main>
      </NotificationProvider>
    </ThemeProvider>
  );
}
