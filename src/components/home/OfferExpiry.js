'use client';
import { useEffect, useState } from 'react';

/** Client-side guard so a cached page never shows the campaign after its end date. */
export default function OfferExpiry({ until, children }) {
  const [expired, setExpired] = useState(false);
  useEffect(() => setExpired(Date.now() > new Date(until).getTime()), [until]);
  return expired ? null : children;
}
