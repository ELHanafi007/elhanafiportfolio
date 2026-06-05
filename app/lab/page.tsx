import { Metadata } from 'next';
import LabPageContent from './_components/LabPageContent';

export const metadata: Metadata = {
    title: 'Lab - El Hanafi Abbaali',
    description:
        'Interactive experiments, cybersecurity research, and creative coding projects by El Hanafi Abbaali.',
};

export default function LabPage() {
    return <LabPageContent />;
}
