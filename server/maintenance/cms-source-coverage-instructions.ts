import { z } from 'zod';
import { CMS_COVERAGE_SOURCE } from '../../src/contracts/cms-source-coverage';

export const cmsSourceCoverageSchema = z.enum([CMS_COVERAGE_SOURCE.report]).nullable();

export const releaseIdentityPattern = String.raw`<h[23]\b[^>]*\bid=["']((?:january|february|march|april|may|june|july|august|september|october|november|december)-[a-z0-9-]+)["']`;

export const CMS_SOURCE_COVERAGE_INSTRUCTIONS = `Advisory sourceCoverageReport: Return "${CMS_COVERAGE_SOURCE.report}" only when evidence already obtained during the ordinary read-only review shows all of the following: the registered source ID is ${CMS_COVERAGE_SOURCE.id} with exact URL ${CMS_COVERAGE_SOURCE.url}, role and version mode both release-index, and the list extractor uses the pattern ${releaseIdentityPattern}, flags gi and identityCapture 1. The ordinary read must already have established a direct HTTP 200 at that exact URL with no redirects, and extraction of those bytes must have yielded zero entry identities. Return null when any of this is unavailable, when redirect history is unknown, when the extractor differs, or when the outcome is ambiguous or transient. Use only evidence already acquired in the ordinary vendor review. Do not fetch again, run another retrieval or change the outcome, findings, or other response fields for this advisory field.`;
