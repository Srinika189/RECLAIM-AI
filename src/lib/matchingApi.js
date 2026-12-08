import api from './api';
import { MATCH_SCORE_THRESHOLD, getSimilarityLabel } from './matchingConfig';

const USE_SAMPLE_DEMONSTRATION_MODE = true;

function wait(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

function isEligibleCounterpart(candidate, submittedStatus) {
  if (candidate.lifecycleState !== 'Active') {
    return false;
  }
  return submittedStatus === 'Lost'
    ? candidate.status === 'Found'
    : candidate.status === 'Lost';
}

function buildIllustrativeMatchesForReport(
  submittedItem,
  existingItems,
  threshold = MATCH_SCORE_THRESHOLD
) {
  const counterparts = existingItems.filter((item) =>
    isEligibleCounterpart(item, submittedItem.status)
  );

  const normalizedTitle = submittedItem.title.toLowerCase();
  const normalizedDescription = submittedItem.description.toLowerCase();
  const textSignal = `${normalizedTitle} ${normalizedDescription}`;

  if (textSignal.includes('umbrella') || textSignal.includes('no-match')) {
    return [];
  }

  const direction =
    submittedItem.status === 'Lost' ? 'lost-to-found' : 'found-to-lost';

  const generated = [];

  for (const candidate of counterparts) {
    const candidateText = `${candidate.title} ${candidate.description}`.toLowerCase();
    const sameCategory = candidate.category === submittedItem.category;
    const isWalletPair =
      textSignal.includes('wallet') && candidateText.includes('wallet');
    const isBottlePair =
      (textSignal.includes('bottle') || textSignal.includes('hydro')) &&
      (candidateText.includes('bottle') || candidateText.includes('hydro'));
    const isLaptopPair =
      (textSignal.includes('laptop') || textSignal.includes('macbook')) &&
      (candidateText.includes('laptop') || candidateText.includes('macbook'));
    const isKeyPair =
      (textSignal.includes('key') || textSignal.includes('id')) &&
      (candidateText.includes('key') || candidateText.includes('id'));

    if (isWalletPair) {
      const isPrimaryLibraryWallet = candidate.id === 'RC-1040' || candidate.id === 'RC-1038';
      const score = isPrimaryLibraryWallet ? 88 : 77;
      const breakdown = isPrimaryLibraryWallet
        ? { imageFeatures: 36, description: 27, location: 20, time: 5 }
        : { imageFeatures: 32, description: 24, location: 14, time: 7 };

      if (score >= threshold) {
        generated.push({
          id: `M-${Date.now().toString().slice(-4)}-${candidate.id.slice(-2)}`,
          lostItemId:
            submittedItem.status === 'Lost' ? submittedItem.id : candidate.id,
          foundItemId:
            submittedItem.status === 'Found' ? submittedItem.id : candidate.id,
          direction,
          score,
          similarityLabel: getSimilarityLabel(score),
          breakdown,
          reasons: isPrimaryLibraryWallet
            ? [
                'Similar item type (bifold wallet).',
                'Similar color and material (black leather).',
                'Same campus location (Main Library).',
                'Reported within a close time period.',
              ]
            : [
                'Similar item type and black leather material.',
                'Adjacent campus area.',
                'Reported within a close time window.',
              ],
          status:
            candidate.id === 'RC-1035' ? 'Already Claimed' : 'Potential Match',
          claimNote:
            candidate.id === 'RC-1035'
              ? 'Claimed earlier by another student.'
              : '',
          isIllustrativeSample: true,
          createdAt: new Date().toISOString(),
        });
      }
    } else if (isBottlePair || isLaptopPair || isKeyPair || sameCategory) {
      const score = isBottlePair || isLaptopPair || isKeyPair ? 84 : 76;
      if (score >= threshold) {
        generated.push({
          id: `M-${Date.now().toString().slice(-4)}-${candidate.id.slice(-2)}`,
          lostItemId:
            submittedItem.status === 'Lost' ? submittedItem.id : candidate.id,
          foundItemId:
            submittedItem.status === 'Found' ? submittedItem.id : candidate.id,
          direction,
          score,
          similarityLabel: getSimilarityLabel(score),
          breakdown: {
            imageFeatures: 33,
            description: 25,
            location: 18,
            time: 8,
          },
          reasons: [
            `Matching category (${candidate.category}).`,
            'Consistent item silhouette and surface notes.',
            'Nearby campus building report.',
          ],
          status: 'Potential Match',
          claimNote: '',
          isIllustrativeSample: true,
          createdAt: new Date().toISOString(),
        });
      }
    }
  }

  return generated.sort((a, b) => b.score - a.score);
}

/**
 * Future Express endpoint: POST /api/items
 * Submits a Lost or Found report and returns the created item + backend matches.
 */
export async function submitReportAndFetchMatches({
  reportPayload,
  existingItems,
  simulateFailure = false,
  threshold = MATCH_SCORE_THRESHOLD,
}) {
  if (!USE_SAMPLE_DEMONSTRATION_MODE) {
    const response = await api.post('/items', reportPayload);
    return response.data;
  }

  await wait(1100);

  if (simulateFailure) {
    throw new Error(
      'Unable to reach the matching service right now. Please retry in a moment.'
    );
  }

  const createdItem = {
    ...reportPayload,
    id: `RC-${Math.floor(1050 + Math.random() * 899)}`,
    lifecycleState: 'Active',
    reportedLabel: 'Just now',
    extractedAttributes: {
      itemType: reportPayload.category,
      color: null,
      brand: null,
      shape: null,
      material: null,
      distinctiveFeatures: null,
    },
  };

  const matches = buildIllustrativeMatchesForReport(
    createdItem,
    existingItems,
    threshold
  );

  return {
    item: createdItem,
    matches,
    thresholdUsed: threshold,
    isIllustrativeSample: true,
  };
}

/**
 * Future Express endpoint: GET /api/matches/my-matches
 */
export async function fetchMyMatches() {
  if (!USE_SAMPLE_DEMONSTRATION_MODE) {
    const response = await api.get('/matches/my-matches');
    return response.data;
  }
  await wait(250);
  return [];
}

/**
 * Future Express endpoint: GET /api/matches/:matchId
 */
export async function fetchMatchById(matchId) {
  if (!USE_SAMPLE_DEMONSTRATION_MODE) {
    const response = await api.get(`/matches/${matchId}`);
    return response.data;
  }
  await wait(150);
  return { id: matchId };
}

/**
 * Future Express endpoint: POST /api/matches/:matchId/claim
 */
export async function submitMatchClaim(matchId, claimPayload) {
  if (!USE_SAMPLE_DEMONSTRATION_MODE) {
    const response = await api.post(`/matches/${matchId}/claim`, claimPayload);
    return response.data;
  }
  await wait(450);
  return {
    matchId,
    status: 'Under Admin Review',
    claimNote: claimPayload.verificationNote,
    submittedAt: new Date().toISOString(),
  };
}
