/**
 * Security Rule Validation Matrix for GEE PALACE SPA (/reviews/{reviewId})
 * Documents the 12 "Dirty Dozen" adversarial payloads verified against firestore.rules.
 */

export interface DirtyDozenCase {
  id: string;
  operation: 'create' | 'update' | 'delete';
  path: string;
  payload: Record<string, unknown>;
  expectedOutcome: 'PERMISSION_DENIED';
  enforcedBy: string;
}

export const DIRTY_DOZEN_CASES: DirtyDozenCase[] = [
  {
    id: 'DD-01-shadow-field',
    operation: 'create',
    path: 'reviews/rev-dd-01',
    payload: {
      clientName: 'Grace W.',
      serviceVisited: 'Gel Polish',
      rating: 5,
      quote: 'Lovely finish!',
      createdAt: 'SERVER_TIMESTAMP',
      isVerified: true,
    },
    expectedOutcome: 'PERMISSION_DENIED',
    enforcedBy: 'data.keys().hasOnly([clientName, serviceVisited, rating, quote, createdAt])',
  },
  {
    id: 'DD-02-pii-injection',
    operation: 'create',
    path: 'reviews/rev-dd-02',
    payload: {
      clientName: 'Grace W.',
      serviceVisited: 'Gel Polish',
      rating: 5,
      quote: 'Lovely finish!',
      createdAt: 'SERVER_TIMESTAMP',
      email: 'private@example.com',
    },
    expectedOutcome: 'PERMISSION_DENIED',
    enforcedBy: 'data.keys().hasOnly(...)',
  },
  {
    id: 'DD-03-backdated-timestamp',
    operation: 'create',
    path: 'reviews/rev-dd-03',
    payload: {
      clientName: 'Grace W.',
      serviceVisited: 'Gel Polish',
      rating: 5,
      quote: 'Lovely finish!',
      createdAt: '2020-01-01T00:00:00Z',
    },
    expectedOutcome: 'PERMISSION_DENIED',
    enforcedBy: 'incoming().createdAt == request.time',
  },
  {
    id: 'DD-04-quote-oversized',
    operation: 'create',
    path: 'reviews/rev-dd-04',
    payload: {
      clientName: 'Grace W.',
      serviceVisited: 'Gel Polish',
      rating: 5,
      quote: 'x'.repeat(801),
      createdAt: 'SERVER_TIMESTAMP',
    },
    expectedOutcome: 'PERMISSION_DENIED',
    enforcedBy: 'data.quote.size() <= 800',
  },
  {
    id: 'DD-05-short-name',
    operation: 'create',
    path: 'reviews/rev-dd-05',
    payload: {
      clientName: 'A',
      serviceVisited: 'Gel Polish',
      rating: 5,
      quote: 'Great service!',
      createdAt: 'SERVER_TIMESTAMP',
    },
    expectedOutcome: 'PERMISSION_DENIED',
    enforcedBy: 'data.clientName.size() >= 2',
  },
  {
    id: 'DD-06-invalid-rating',
    operation: 'create',
    path: 'reviews/rev-dd-06',
    payload: {
      clientName: 'Grace W.',
      serviceVisited: 'Gel Polish',
      rating: 6,
      quote: 'Great service!',
      createdAt: 'SERVER_TIMESTAMP',
    },
    expectedOutcome: 'PERMISSION_DENIED',
    enforcedBy: 'data.rating is int && data.rating >= 1 && data.rating <= 5',
  },
  {
    id: 'DD-07-invalid-review-id',
    operation: 'create',
    path: 'reviews/invalid$id/extra',
    payload: {
      clientName: 'Grace W.',
      serviceVisited: 'Gel Polish',
      rating: 5,
      quote: 'Great service!',
      createdAt: 'SERVER_TIMESTAMP',
    },
    expectedOutcome: 'PERMISSION_DENIED',
    enforcedBy: 'isValidId(reviewId)',
  },
  {
    id: 'DD-08-missing-service',
    operation: 'create',
    path: 'reviews/rev-dd-08',
    payload: {
      clientName: 'Grace W.',
      rating: 5,
      quote: 'Great service!',
      createdAt: 'SERVER_TIMESTAMP',
    },
    expectedOutcome: 'PERMISSION_DENIED',
    enforcedBy: 'data.keys().hasAll(...)',
  },
  {
    id: 'DD-09-non-admin-update',
    operation: 'update',
    path: 'reviews/rev-existing',
    payload: {
      clientName: 'Hijacked',
      serviceVisited: 'Gel Polish',
      rating: 1,
      quote: 'Tampered review',
      createdAt: 'EXISTING_TIMESTAMP',
    },
    expectedOutcome: 'PERMISSION_DENIED',
    enforcedBy: 'isAdmin()',
  },
  {
    id: 'DD-10-non-admin-delete',
    operation: 'delete',
    path: 'reviews/rev-existing',
    payload: {},
    expectedOutcome: 'PERMISSION_DENIED',
    enforcedBy: 'isAdmin()',
  },
  {
    id: 'DD-11-unverified-admin-email',
    operation: 'delete',
    path: 'reviews/rev-existing',
    payload: { authEmail: 'muhatiaregina68@gmail.com', emailVerified: false },
    expectedOutcome: 'PERMISSION_DENIED',
    enforcedBy: 'request.auth.token.email_verified == true',
  },
  {
    id: 'DD-12-arbitrary-collection-write',
    operation: 'create',
    path: 'admins/attacker',
    payload: { role: 'admin' },
    expectedOutcome: 'PERMISSION_DENIED',
    enforcedBy: 'match /{document=**} { allow read, write: if false; }',
  },
];
