/**
 * @typedef {object} Survey
 * @property {string} id
 * @property {string} title
 * @property {string} description
 * @property {Array<object>} questions
 * @property {string} status - 'draft' | 'published' | 'closed'
 * @property {string} created_at
 * @property {string} owner_id
 */

/**
 * Create a new survey in draft status.
 *
 * @param {object} params
 * @param {string} params.title       - Survey title
 * @param {string} params.description - Survey description
 * @param {Array}  params.questions   - Array of question objects
 * @param {string} params.ownerId     - User ID of the survey creator
 * @returns {Promise<Survey>}
 */
async function createSurvey({ title, description, questions, ownerId }) {
  // TODO: implement — insert into surveys table via Supabase
  throw new Error('TODO: implement');
}

/**
 * Fetch all surveys owned by a user.
 *
 * @param {string} ownerId - User ID
 * @returns {Promise<Survey[]>}
 */
async function getSurveys(ownerId) {
  // TODO: implement — query surveys table filtered by owner_id
  throw new Error('TODO: implement');
}

/**
 * Publish a draft survey, making it accessible to respondents.
 *
 * @param {string} surveyId - Survey ID to publish
 * @returns {Promise<Survey>}
 */
async function publishSurvey(surveyId) {
  // TODO: implement — update survey status to 'published'
  throw new Error('TODO: implement');
}

module.exports = { createSurvey, getSurveys, publishSurvey };
