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
];
