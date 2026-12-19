import { Switcher } from '@/components/concepts/Switcher';
import HomePage from '../../page';

export const metadata = { title: 'Design A · Signal', robots: { index: false } };

/** Design A is the current home page, shown here with the comparison bar. */
export default function SignalConcept({ params }: { params: Promise<{ locale: string }> }) {
  return (
    <>
      <Switcher current="signal" />
      <HomePage params={params} />
    </>
  );
}
