import {
  collection,
  doc,
  getDocs,
  limit,
  onSnapshot,
  orderBy,
  query,
  serverTimestamp,
  setDoc,
  Timestamp,
  type QueryDocumentSnapshot,
} from 'firebase/firestore';
import { db, handleFirestoreError, OperationType } from '@/src/lib/firebase';

export interface ClientReview {
  id: string;
  clientName: string;
  serviceVisited: string;
  rating: number;
  quote: string;
  createdAt: string;
}

export const REVIEWS_COLLECTION = 'reviews';
export const REVIEWS_STORAGE_KEY = 'gee_palace_spa_reviews_v1';
export const REVIEWS_UPDATED_EVENT = 'gee-palace-reviews-updated';

// Validation bounds synchronized verbatim with firebase-blueprint.json
export const REVIEW_BOUNDS = {
  clientNameMin: 2,
  clientNameMax: 80,
  serviceVisitedMin: 2,
  serviceVisitedMax: 160,
  quoteMin: 2,
  quoteMax: 800,
  ratingMin: 1,
  ratingMax: 5,
  idPattern: /^[a-zA-Z0-9_-]{1,128}$/,
} as const;

function readLocalReviews(): ClientReview[] {
  try {
    const raw = localStorage.getItem(REVIEWS_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed)
      ? parsed.filter(
          (item): item is ClientReview =>
            Boolean(item) &&
            typeof item.id === 'string' &&
            typeof item.clientName === 'string' &&
            typeof item.serviceVisited === 'string' &&
            typeof item.quote === 'string'
        )
      : [];
  } catch {
    return [];
  }
}

function writeLocalReviews(reviews: ClientReview[]): void {
  try {
    localStorage.setItem(REVIEWS_STORAGE_KEY, JSON.stringify(reviews.slice(0, 100)));
  } catch {
    // Ignore storage quota errors
  }
}

function parseSnapshotDoc(snap: QueryDocumentSnapshot): ClientReview | null {
  const data = snap.data();
  if (!data) return null;

  const clientName = typeof data.clientName === 'string' ? data.clientName.trim() : '';
  const serviceVisited = typeof data.serviceVisited === 'string' ? data.serviceVisited.trim() : '';
  const quote = typeof data.quote === 'string' ? data.quote.trim() : '';
  const rating = typeof data.rating === 'number' ? Math.round(data.rating) : 5;

  if (!clientName || !serviceVisited || !quote) return null;

  let createdAtIso = new Date().toISOString();
  if (data.createdAt instanceof Timestamp) {
    createdAtIso = data.createdAt.toDate().toISOString();
  } else if (typeof data.createdAt === 'string' && !Number.isNaN(Date.parse(data.createdAt))) {
    createdAtIso = data.createdAt;
  }

  return {
    id: snap.id,
    clientName,
    serviceVisited,
    rating: Math.min(5, Math.max(1, rating)),
    quote,
    createdAt: createdAtIso,
  };
}

export function mergeReviews(primary: ClientReview[], secondary: ClientReview[]): ClientReview[] {
  const seenIds = new Set<string>();
  const seenSignatures = new Set<string>();
  const combined: ClientReview[] = [];

  for (const item of [...primary, ...secondary]) {
    const sig = `${item.clientName.trim().toLowerCase()}|${item.serviceVisited.trim().toLowerCase()}|${item.quote.trim().toLowerCase()}`;
    if (seenIds.has(item.id) || seenSignatures.has(sig)) continue;
    seenIds.add(item.id);
    seenSignatures.add(sig);
    combined.push(item);
  }

  combined.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
  return combined.slice(0, 100);
}

const MIGRATED_IDS_KEY = 'gee_palace_spa_reviews_migrated_v1';

function readMigratedIds(): Set<string> {
  try {
    const raw = localStorage.getItem(MIGRATED_IDS_KEY);
    if (!raw) return new Set();
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? new Set(parsed.filter((v): v is string => typeof v === 'string')) : new Set();
  } catch {
    return new Set();
  }
}

function saveMigratedIds(ids: Set<string>): void {
  try {
    localStorage.setItem(MIGRATED_IDS_KEY, JSON.stringify(Array.from(ids).slice(-100)));
  } catch {
    // Ignore storage quota errors
  }
}

async function migrateLocalOnlyReviews(localReviews: ClientReview[], cloudReviews: ClientReview[]): Promise<void> {
  if (localReviews.length === 0) return;
  const cloudIds = new Set(cloudReviews.map((r) => r.id));
  const cloudSigs = new Set(
    cloudReviews.map(
      (r) => `${r.clientName.trim().toLowerCase()}|${r.serviceVisited.trim().toLowerCase()}|${r.quote.trim().toLowerCase()}`
    )
  );
  const migratedIds = readMigratedIds();
  let changed = false;

  for (const item of localReviews.slice(0, 5)) {
    const sig = `${item.clientName.trim().toLowerCase()}|${item.serviceVisited.trim().toLowerCase()}|${item.quote.trim().toLowerCase()}`;
    if (cloudIds.has(item.id) || cloudSigs.has(sig) || migratedIds.has(item.id)) continue;

    const clientName = item.clientName.trim().slice(0, REVIEW_BOUNDS.clientNameMax);
    const serviceVisited = item.serviceVisited.trim().slice(0, REVIEW_BOUNDS.serviceVisitedMax);
    const quote = item.quote.trim().slice(0, REVIEW_BOUNDS.quoteMax);
    const rating = Math.round(Number(item.rating));
    const safeId = REVIEW_BOUNDS.idPattern.test(item.id) ? item.id : `rev-${Date.now()}`;

    if (
      clientName.length < REVIEW_BOUNDS.clientNameMin ||
      serviceVisited.length < REVIEW_BOUNDS.serviceVisitedMin ||
      quote.length < REVIEW_BOUNDS.quoteMin ||
      !Number.isInteger(rating) ||
      rating < REVIEW_BOUNDS.ratingMin ||
      rating > REVIEW_BOUNDS.ratingMax
    ) {
      migratedIds.add(item.id);
      changed = true;
      continue;
    }

    try {
      await setDoc(doc(db, REVIEWS_COLLECTION, safeId), {
        clientName,
        serviceVisited,
        rating,
        quote,
        createdAt: serverTimestamp(),
      });
      migratedIds.add(item.id);
      changed = true;
    } catch {
      // Stop on error; retry on a later visit
      break;
    }
  }

  if (changed) {
    saveMigratedIds(migratedIds);
  }
}

export async function loadMergedReviews(): Promise<ClientReview[]> {
  const localReviews = readLocalReviews();
  const reviewsQuery = query(
    collection(db, REVIEWS_COLLECTION),
    orderBy('createdAt', 'desc'),
    limit(100)
  );

  try {
    const snapshot = await getDocs(reviewsQuery);
    const cloudReviews = snapshot.docs
      .map(parseSnapshotDoc)
      .filter((item): item is ClientReview => item !== null);
    await migrateLocalOnlyReviews(localReviews, cloudReviews);
    const merged = mergeReviews(cloudReviews, localReviews);
    writeLocalReviews(merged);
    return merged;
  } catch (error) {
    if (
      error instanceof Error &&
      error.message.toLowerCase().includes('missing or insufficient permissions')
    ) {
      handleFirestoreError(error, OperationType.LIST, REVIEWS_COLLECTION);
    }
    return localReviews;
  }
}

export function subscribeToReviews(
  onReviews: (reviews: ClientReview[]) => void,
  onFatalError?: (error: Error) => void
): () => void {
  const reviewsQuery = query(
    collection(db, REVIEWS_COLLECTION),
    orderBy('createdAt', 'desc'),
    limit(100)
  );

  return onSnapshot(
    reviewsQuery,
    (snapshot) => {
      const cloudReviews = snapshot.docs
        .map(parseSnapshotDoc)
        .filter((item): item is ClientReview => item !== null);
      const merged = mergeReviews(cloudReviews, readLocalReviews());
      writeLocalReviews(merged);
      onReviews(merged);
    },
    (error) => {
      try {
        handleFirestoreError(error, OperationType.LIST, REVIEWS_COLLECTION);
      } catch (wrapped) {
        if (onFatalError && wrapped instanceof Error) {
          onFatalError(wrapped);
        }
      }
    }
  );
}

export async function submitClientReview(input: {
  clientName: string;
  serviceVisited: string;
  rating: number;
  quote: string;
}): Promise<{ ok: true; review: ClientReview; reviews: ClientReview[] } | { ok: false; error: string }> {
  const clientName = input.clientName.trim().slice(0, REVIEW_BOUNDS.clientNameMax);
  const serviceVisited = input.serviceVisited.trim().slice(0, REVIEW_BOUNDS.serviceVisitedMax);
  const quote = input.quote.trim().slice(0, REVIEW_BOUNDS.quoteMax);
  const rating = Math.round(Number(input.rating));

  if (clientName.length < REVIEW_BOUNDS.clientNameMin) {
    return { ok: false, error: 'Please enter your name (at least 2 characters).' };
  }
  if (serviceVisited.length < REVIEW_BOUNDS.serviceVisitedMin) {
    return { ok: false, error: 'Please select the service offered to you.' };
  }
  if (!Number.isInteger(rating) || rating < REVIEW_BOUNDS.ratingMin || rating > REVIEW_BOUNDS.ratingMax) {
    return { ok: false, error: 'Please choose a rating between 1 and 5 stars.' };
  }
  if (quote.length < REVIEW_BOUNDS.quoteMin) {
    return { ok: false, error: 'Please share a brief note (at least 2 characters).' };
  }

  const rawId = `rev-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
  const reviewId = REVIEW_BOUNDS.idPattern.test(rawId) ? rawId : `rev-${Date.now()}`;
  const docPath = `${REVIEWS_COLLECTION}/${reviewId}`;

  try {
    await setDoc(doc(db, REVIEWS_COLLECTION, reviewId), {
      clientName,
      serviceVisited,
      rating,
      quote,
      createdAt: serverTimestamp(),
    });
  } catch (error) {
    try {
      handleFirestoreError(error, OperationType.CREATE, docPath);
    } catch {
      return {
        ok: false,
        error: 'Unable to save your review to the database right now. Please try again in a moment.',
      };
    }
  }

  const publishedReview: ClientReview = {
    id: reviewId,
    clientName,
    serviceVisited,
    rating,
    quote,
    createdAt: new Date().toISOString(),
  };

  const merged = mergeReviews([publishedReview], readLocalReviews());
  writeLocalReviews(merged);
  window.dispatchEvent(new CustomEvent(REVIEWS_UPDATED_EVENT, { detail: merged }));

  return { ok: true, review: publishedReview, reviews: merged };
}
