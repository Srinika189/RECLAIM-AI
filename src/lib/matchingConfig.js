export const MATCH_SCORE_THRESHOLD = 75;

export const MATCH_WEIGHTS = [
  { key: 'imageFeatures', label: 'Image features', max: 40, weightPercent: 40 },
  { key: 'description', label: 'Description', max: 30, weightPercent: 30 },
  { key: 'location', label: 'Location proximity', max: 20, weightPercent: 20 },
  { key: 'time', label: 'Time proximity', max: 10, weightPercent: 10 },
];

export const ITEM_CATEGORIES = [
  'Wallets & Bags',
  'Electronics',
  'Keys & IDs',
  'Personal Gear',
  'Books & Notes',
];

export const CAMPUS_LOCATIONS = [
  'Main Library — 1st Floor Entrance',
  'Main Library — 2nd Floor Reading Room',
  'Student Union Coffee Counter',
  'Science Hall Atrium',
  'Engineering Building Room 204',
  'Campus Commons Quad',
];

export function getSimilarityLabel(score) {
  if (score >= 85) return 'High Similarity';
  if (score >= MATCH_SCORE_THRESHOLD) return 'Potential Match';
  return 'Below Threshold';
}
