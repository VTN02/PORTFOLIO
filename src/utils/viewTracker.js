import { doc, getDoc, increment, serverTimestamp, setDoc } from 'firebase/firestore';
import { db } from '../lib/firebase';

const STATS_COLLECTION = 'siteStats';
const STATS_DOC = 'overview';
const SESSION_KEY = 'vtn_view_counted';

export async function trackWebsiteView() {
  if (typeof window === 'undefined') return;
  try {
    if (window.sessionStorage.getItem(SESSION_KEY)) return;
    window.sessionStorage.setItem(SESSION_KEY, '1');
    const ref = doc(db, STATS_COLLECTION, STATS_DOC);
    await setDoc(
      ref,
      {
        totalViews: increment(1),
        lastVisitedAt: serverTimestamp(),
      },
      { merge: true }
    );
  } catch {
    // Ignore quietly if blocked by browser privacy extensions or Firestore rules
  }
}

export async function fetchWebsiteViews() {
  try {
    const ref = doc(db, STATS_COLLECTION, STATS_DOC);
    const snap = await getDoc(ref);
    if (!snap.exists()) {
      return { totalViews: 0, lastVisitedAt: null, available: true };
    }
    const data = snap.data() || {};
    const lastVisitedAt =
      typeof data.lastVisitedAt?.toDate === 'function'
        ? data.lastVisitedAt.toDate()
        : null;
    return {
      totalViews: typeof data.totalViews === 'number' ? data.totalViews : 0,
      lastVisitedAt,
      available: true,
    };
  } catch {
    return { totalViews: null, lastVisitedAt: null, available: false };
  }
}
