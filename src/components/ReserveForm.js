'use client';
import { useMemo, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import Link from 'next/link';
import menus from '@/data/menus.json';
import { contact, membership, offers, retreat } from '@/data/site';
import { durationOf } from './RitualRing';

const KINDS = [
  { key: 'treatment', label: 'Treatment' },
  { key: 'healing-retreat', label: 'Healing Retreat' },
  { key: 'membership', label: 'Membership' },
];
const GUESTS = ['1', '2', '3', '4+'];
const tiers = membership.programs.flatMap((p) => p.tiers.map((t) => ({ ...t, program: p.name, branch: p.key === 'circle' ? 'ubud' : 'tropical' })));

/**
 * The booking request composer. The slip on the left prints each choice as it is made;
 * "Send" opens WhatsApp or email with the written request (nothing is submitted by the site itself).
 */
export default function ReserveForm() {
  const q = useSearchParams();
  const initialKind = q.get('topic') === 'membership' ? 'membership' : q.get('topic') === 'healing-retreat' ? 'healing-retreat' : 'treatment';
  const initialBranch = q.get('branch') === 'tropical' ? 'tropical' : 'ubud';
  const [kind, setKind] = useState(initialKind);
  const [branch, setBranch] = useState(initialBranch);
  const [treatment, setTreatment] = useState(() => {
    const t = q.get('t');
    const list = menus[initialBranch].categories.flatMap((c) => c.items);
    return list.find((i) => i.id === t)?.id || '';
  });
  const [plan, setPlan] = useState(() => tiers.find((t) => t.id === q.get('plan'))?.id || '');
  const offer = offers.items.find((o) => o.id === q.get('offer'));
  const [f, setF] = useState({ date: '', time: '', guests: '1', name: q.get('name') || '', wa: '', email: '', notes: '', agree: false });
  const [tried, setTried] = useState(false);

  const items = useMemo(() => menus[branch].categories.flatMap((c) => c.items.map((i) => ({ ...i, cat: c.name }))), [branch]);
  const item = items.find((i) => i.id === treatment);
  const tier = tiers.find((t) => t.id === plan);
  const effBranch = kind === 'membership' && tier ? tier.branch : kind === 'healing-retreat' ? 'ubud' : branch;
  const b = contact.branches[effBranch];
  const set = (k) => (e) => setF((s) => ({ ...s, [k]: e.target.type === 'checkbox' ? e.target.checked : e.target.value }));

  const what =
    kind === 'treatment' ? (item ? item.name : offer ? offer.title : '') :
    kind === 'healing-retreat' ? retreat.title :
    tier ? `${tier.program}: ${tier.name}` : '';

  const rows = [
    ['Reservation', what],
    offer && kind === 'treatment' ? ['Offer', `${offer.title} (${offers.dates})`] : null,
    ['Sanctuary', kind === 'healing-retreat' ? retreat.title : b.name],
    kind === 'treatment' && item ? ['Duration', durationOf(item)] : kind === 'healing-retreat' ? ['Duration', retreat.duration] : null,
    kind === 'treatment' && item ? ['Price', item.price] : kind === 'healing-retreat' ? ['Price', `${retreat.price} ++`] : kind === 'membership' && tier ? ['Price', 'On enquiry'] : null,
    ['Date', f.date],
    ['Time', f.time],
    ['Guests', f.guests],
    ['Name', f.name],
  ].filter(Boolean);

  const errors = {
    what: !what ? 'Choose what you would like to reserve.' : '',
    date: !f.date ? 'Choose a date.' : '',
    name: !f.name.trim() ? 'Add your name.' : '',
    contact: !f.wa.trim() && !f.email.trim() ? 'Add a WhatsApp number or an email so we can confirm.' : '',
    agree: !f.agree ? 'Please agree to the Terms & Conditions before continuing.' : '',
  };
  const valid = !Object.values(errors).some(Boolean);

  const message = [
    'Hello Sang Spa, I would like to request a reservation.',
    ...rows.filter(([, v]) => v).map(([k, v]) => `${k}: ${v}`),
    f.wa ? `WhatsApp: ${f.wa}` : null,
    f.email ? `Email: ${f.email}` : null,
    f.notes ? `Notes: ${f.notes}` : null,
  ].filter(Boolean).join('\n');

  const send = (via) => (e) => {
    setTried(true);
    if (!valid) {
      e.preventDefault();
      requestAnimationFrame(() => document.querySelector('.rform [aria-invalid="true"]')?.focus());
    }
  };
  const waHref = `https://wa.me/${b.wa}?text=${encodeURIComponent(message)}`;
  const mailHref = `mailto:${contact.email}?subject=${encodeURIComponent(`Reservation request: ${what || 'Sang Spa'}`)}&body=${encodeURIComponent(message)}`;
  const err = (k) => (tried && errors[k] ? errors[k] : '');

  return (
    <div className="reserve__grid fit-grow">
      <aside className="reserve__side pin-panel">
        <div className="receipt bslip" aria-live="polite">
          <div className="bslip__head">
            <span className="bslip__brand">sang spa</span>
            <span className="small soft">Reservation request</span>
          </div>
          <dl className="bslip__rows">
            {rows.map(([k, v]) => (
              <div key={k} className={v ? 'is-filled' : ''}>
                <dt>{k}</dt>
                <dd key={v || 'empty'}>{v || '…'}</dd>
              </div>
            ))}
          </dl>
          <p className="bslip__note small soft">Not submitted yet. The reservation is processed only after you send the generated WhatsApp or Email message.</p>
        </div>
        <div className="reserve__contact">
          {Object.values(contact.branches).map((x) => (
            <div key={x.key}>
              <p className="reserve__bname">{x.name}</p>
              <p className="small">{x.addressShort}</p>
              <a href={`https://wa.me/${x.wa}`} className="small reserve__wa">{x.phone}</a>
            </div>
          ))}
          <p className="small reserve__hours">{contact.hoursNote} {contact.hours}<br /><a href={`mailto:${contact.email}`}>{contact.email}</a></p>
        </div>
      </aside>

      <form className="rform sheet" noValidate onSubmit={(e) => e.preventDefault()}>
        <div className="rform__top">
          <h1 className="rform__title">Reserve Your Ritual</h1>
          <fieldset className="rform__set">
            <legend className="sr-only">Reservation for</legend>
            <div className="seg">
              {KINDS.map((k) => (
                <label key={k.key} className="seg__opt">
                  <input type="radio" name="kind" value={k.key} checked={kind === k.key} onChange={() => setKind(k.key)} />
                  <span>{k.label}</span>
                </label>
              ))}
            </div>
          </fieldset>
        </div>

        {kind === 'treatment' ? (
          <div className="rform__row rform__row--2">
            <fieldset className="rform__set">
              <legend className="rform__label">Sanctuary</legend>
              <div className="seg">
                {['ubud', 'tropical'].map((k) => (
                  <label key={k} className="seg__opt">
                    <input type="radio" name="branch" value={k} checked={branch === k} onChange={() => { setBranch(k); setTreatment(''); }} />
                    <span>{contact.branches[k].short}</span>
                  </label>
                ))}
              </div>
            </fieldset>
            <label className="rform__field">
              <span className="rform__label">Treatment</span>
              <select name="treatment" value={treatment} onChange={(e) => setTreatment(e.target.value)} aria-invalid={!!err('what')} aria-describedby="e-what">
                <option value="">{offer ? `${offer.title} (offer)` : 'Choose a treatment'}</option>
                {menus[branch].categories.map((c) => (
                  <optgroup key={c.id} label={c.name}>
                    {c.items.map((i) => <option key={i.id} value={i.id}>{i.name}, {durationOf(i)}, {i.price}</option>)}
                  </optgroup>
                ))}
              </select>
              <span id="e-what" className="rform__err">{err('what')}</span>
            </label>
          </div>
        ) : null}

        {kind === 'membership' ? (
          <label className="rform__field">
            <span className="rform__label">Membership</span>
            <select name="membership" value={plan} onChange={(e) => setPlan(e.target.value)} aria-invalid={!!err('what')} aria-describedby="e-plan">
              <option value="">Choose a membership</option>
              {membership.programs.map((p) => (
                <optgroup key={p.key} label={`${p.name} (${p.tab})`}>
                  {p.tiers.map((t) => <option key={t.id} value={t.id}>{t.name}, {t.kind}</option>)}
                </optgroup>
              ))}
            </select>
            <span id="e-plan" className="rform__err">{err('what')}</span>
          </label>
        ) : null}

        {kind === 'healing-retreat' ? (
          <p className="rform__info small">{retreat.title}: {retreat.duration}, {retreat.availability}, {retreat.price} {retreat.tax}.</p>
        ) : null}

        <div className="rform__row rform__row--3">
          <label className="rform__field">
            <span className="rform__label">Date</span>
            <input type="date" name="date" autoComplete="off" value={f.date} onChange={set('date')} aria-invalid={!!err('date')} aria-describedby="e-date" />
            <span id="e-date" className="rform__err">{err('date')}</span>
          </label>
          <label className="rform__field">
            <span className="rform__label">Time</span>
            <input type="time" name="time" autoComplete="off" min="09:00" max="22:00" step="900" value={f.time} onChange={set('time')} />
          </label>
          <fieldset className="rform__set">
            <legend className="rform__label">Guests</legend>
            <div className="seg seg--small">
              {GUESTS.map((g) => (
                <label key={g} className="seg__opt">
                  <input type="radio" name="guests" value={g} checked={f.guests === g} onChange={set('guests')} />
                  <span>{g}</span>
                </label>
              ))}
            </div>
          </fieldset>
        </div>

        <div className="rform__row rform__row--3">
          <label className="rform__field">
            <span className="rform__label">Full Name</span>
            <input type="text" name="name" autoComplete="name" value={f.name} onChange={set('name')} aria-invalid={!!err('name')} aria-describedby="e-name" />
            <span id="e-name" className="rform__err">{err('name')}</span>
          </label>
          <label className="rform__field">
            <span className="rform__label">WhatsApp</span>
            <input type="tel" name="whatsapp" autoComplete="tel" inputMode="tel" value={f.wa} onChange={set('wa')} aria-invalid={!!err('contact')} aria-describedby="e-contact" />
            <span id="e-contact" className="rform__err">{err('contact')}</span>
          </label>
          <label className="rform__field">
            <span className="rform__label">Email</span>
            <input type="email" name="email" autoComplete="email" spellCheck={false} value={f.email} onChange={set('email')} />
          </label>
        </div>

        <div className="rform__bottom">
          <label className="rform__field">
            <span className="rform__label">Notes (Optional)</span>
            <textarea name="notes" rows={1} value={f.notes} onChange={set('notes')} />
          </label>
          <div className="rform__consent">
            <label className="rform__check">
              <input type="checkbox" name="agree" checked={f.agree} onChange={set('agree')} aria-invalid={!!err('agree')} aria-describedby="e-agree" />
              <span>I agree to the <Link href="/terms-conditions" prefetch={false} className="text-link">Terms & Conditions</Link>, including deposit and cancellation policies.</span>
            </label>
            <span id="e-agree" className="rform__err">{err('agree')}</span>
          </div>
        </div>

        <div className="btns rform__actions">
          {valid ? (
            <>
              <a href={waHref} target="_blank" rel="noopener noreferrer" className="btn btn--forest">Send via WhatsApp</a>
              <a href={mailHref} className="btn btn--line">Send Booking via Email</a>
            </>
          ) : (
            <>
              <button type="button" onClick={send('wa')} className="btn btn--forest">Send via WhatsApp</button>
              <button type="button" onClick={send('mail')} className="btn btn--line">Send Booking via Email</button>
            </>
          )}
        </div>
      </form>
    </div>
  );
}
