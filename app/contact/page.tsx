import { Metadata } from 'next';
import ContactPageContent from './_components/ContactPageContent';

export const metadata: Metadata = {
    title: 'Contact - El Hanafi Abbaali',
    description:
        'Get in touch with El Hanafi Abbaali for web development projects, collaborations, and full-time opportunities.',
};

export default function ContactPage() {
    return <ContactPageContent />;
}
