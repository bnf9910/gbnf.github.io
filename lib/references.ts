/**
 * Sources cited on the Method page. The number shown on the page is the
 * position in this list (1-based), so only append to the end.
 */
export interface Reference {
  authors: string;
  year: number;
  title: string;
  source: string;
}

export const REFERENCES: Reference[] = [
  {
    authors: 'Simmons, J. P., Nelson, L. D., & Simonsohn, U.',
    year: 2011,
    title:
      'False-Positive Psychology: Undisclosed Flexibility in Data Collection and Analysis Allows Presenting Anything as Significant',
    source: 'Psychological Science, 22(11)',
  },
  {
    authors: 'Gordon, B. R., Zettelmeyer, F., Bhargava, N., & Chapsky, D.',
    year: 2019,
    title:
      'A Comparison of Approaches to Advertising Measurement: Evidence from Big Field Experiments at Facebook',
    source: 'Marketing Science, 38(2)',
  },
  {
    authors: 'Blake, T., Nosko, C., & Tadelis, S.',
    year: 2015,
    title:
      'Consumer Heterogeneity and Paid Search Effectiveness: A Large-Scale Field Experiment',
    source: 'Econometrica, 83(1)',
  },
  {
    authors: 'Kohavi, R., Tang, D., & Xu, Y.',
    year: 2020,
    title: 'Trustworthy Online Controlled Experiments: A Practical Guide to A/B Testing',
    source: 'Cambridge University Press',
  },
  {
    authors: 'Johari, R., Koomen, P., Pekelis, L., & Walsh, D.',
    year: 2017,
    title: 'Peeking at A/B Tests: Why It Matters, and What to Do About It',
    source: 'Proceedings of the 23rd ACM SIGKDD Conference (KDD ’17)',
  },
  {
    authors: 'Wasserstein, R. L., & Lazar, N. A.',
    year: 2016,
    title: 'The ASA Statement on p-Values: Context, Process, and Purpose',
    source: 'The American Statistician, 70(2)',
  },
  {
    authors: 'Lewis, R. A., & Rao, J. M.',
    year: 2015,
    title: 'The Unfavorable Economics of Measuring the Returns to Advertising',
    source: 'The Quarterly Journal of Economics, 130(4)',
  },
  {
    authors: 'Vaver, J., & Koehler, J.',
    year: 2011,
    title: 'Measuring Ad Effectiveness Using Geo Experiments',
    source: 'Google Research',
  },
  {
    authors: 'Jin, Y., Wang, Y., Sun, Y., Chan, D., & Koehler, J.',
    year: 2017,
    title: 'Bayesian Methods for Media Mix Modeling with Carryover and Shape Effects',
    source: 'Google Research',
  },
  {
    authors: 'Rubin, D. B.',
    year: 1974,
    title: 'Estimating Causal Effects of Treatments in Randomized and Nonrandomized Studies',
    source: 'Journal of Educational Psychology, 66(5)',
  },
  {
    authors: 'Imbens, G. W., & Rubin, D. B.',
    year: 2015,
    title: 'Causal Inference for Statistics, Social, and Biomedical Sciences: An Introduction',
    source: 'Cambridge University Press',
  },
  {
    authors: 'Angrist, J. D., & Pischke, J.-S.',
    year: 2009,
    title: 'Mostly Harmless Econometrics: An Empiricist’s Companion',
    source: 'Princeton University Press',
  },
  {
    authors: 'Abadie, A., Diamond, A., & Hainmueller, J.',
    year: 2010,
    title:
      'Synthetic Control Methods for Comparative Case Studies: Estimating the Effect of California’s Tobacco Control Program',
    source: 'Journal of the American Statistical Association, 105(490)',
  },
  {
    authors: 'Brodersen, K. H., Gallusser, F., Koehler, J., Remy, N., & Scott, S. L.',
    year: 2015,
    title: 'Inferring Causal Impact Using Bayesian Structural Time-Series Models',
    source: 'The Annals of Applied Statistics, 9(1)',
  },
  {
    authors: 'Chan, D., & Perry, M.',
    year: 2017,
    title: 'Challenges and Opportunities in Media Mix Modeling',
    source: 'Google Research',
  },
  {
    authors: 'Deng, A., Xu, Y., Kohavi, R., & Walker, T.',
    year: 2013,
    title: 'Improving the Sensitivity of Online Controlled Experiments by Utilizing Pre-Experiment Data',
    source: 'Proceedings of the 6th ACM International Conference on Web Search and Data Mining (WSDM ’13)',
  },
  {
    authors: 'Benjamini, Y., & Hochberg, Y.',
    year: 1995,
    title: 'Controlling the False Discovery Rate: A Practical and Powerful Approach to Multiple Testing',
    source: 'Journal of the Royal Statistical Society: Series B, 57(1)',
  },
  {
    authors: 'Strathern, M.',
    year: 1997,
    title: '‘Improving Ratings’: Audit in the British University System',
    source: 'European Review, 5(3)',
  },
  {
    authors: 'Davis, F. D.',
    year: 1989,
    title: 'Perceived Usefulness, Perceived Ease of Use, and User Acceptance of Information Technology',
    source: 'MIS Quarterly, 13(3)',
  },
  {
    authors: 'Goodhue, D. L., & Thompson, R. L.',
    year: 1995,
    title: 'Task-Technology Fit and Individual Performance',
    source: 'MIS Quarterly, 19(2)',
  },
];
