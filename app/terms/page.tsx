import type { Metadata } from 'next'
import { LegalPage } from '@/components/site/legal-page'

export const metadata: Metadata = { title: 'Terms & Conditions' }

export default function TermsPage() {
  return (
    <LegalPage
      title="Terms & Conditions"
      updated="To be announced"
      sections={[
        { heading: 'Eligibility', body: 'Participants must meet the eligibility criteria listed for each event. The organisers may verify student status on-site.' },
        { heading: 'Conduct', body: 'All participants are expected to follow the university code of conduct. The organisers may remove any participant for misconduct.' },
        { heading: 'Intellectual property', body: 'Teams retain ownership of ideas and code they create. Specific terms for prizes or partner programmes will be shared separately.' },
        { heading: 'Changes', body: 'Event dates, schedules and formats may change. Registered participants will be notified of material changes.' },
      ]}
    />
  )
}
