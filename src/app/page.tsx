import { Hero } from "@/components/sections/Hero";
import { Services } from "@/components/sections/Services";
import { Dashboard } from "@/components/sections/Dashboard";
import ContactForm from "@/components/sections/ContactForm";
import { CTA } from "@/components/sections/CTA";
import { NotificationProvider } from '@/components/ui/notification-system';
import { ThemeProvider } from '@/contexts/ThemeContext';

export default function Home() {
  return (
    <ThemeProvider>
      <NotificationProvider>
        <main>
          <Hero />
          <Services />
          <Dashboard />
          <ContactForm />
          <CTA />
        </main>
      </NotificationProvider>
    </ThemeProvider>
  );
}
