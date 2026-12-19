import type { Metadata } from 'next'
import { LegalPage } from '@/components/site/legal-page'

export const metadata: Metadata = { title: 'Privacy Policy' }

export default function PrivacyPage() {
  return (
    <LegalPage
      title="Privacy Policy"
      updated="To be announced"
      sections={[
        { heading: 'Information we collect', body: 'When registrations open, we will collect the details you provide in event registration forms, such as your name, contact information and academic details.' },
        { heading: 'How we use it', body: 'Information is used to manage event participation, communicate updates, issue certificates and, for the Job Fair, share your profile with participating companies you choose to engage with.' },
        { heading: 'Data retention', body: 'Registration data will be retained only as long as necessary for the purposes described, in line with applicable law.' },
        { heading: 'Contact', body: 'For privacy questions, contact the summit organising team at the email listed in the footer.' },
      ]}
    />
  )
}
