import { Suspense } from 'react';
import ReserveForm from '@/components/ReserveForm';

export const metadata = {
  title: 'Reserve',
  description: 'Reserve a treatment at Sang Spa Ubud or Sang Spa Tropical, the Healing Retreat or a membership. Send your request by WhatsApp or email.',
};

export default function ReservePage() {
  return (
    <section className="sec t-sand fit reserve" aria-label="Reservation">
      <div className="wrap">
        <Suspense fallback={<div className="reserve__grid fit-grow" />}>
          <ReserveForm />
        </Suspense>
      </div>
    </section>
  );
}
