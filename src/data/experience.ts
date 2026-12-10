/* ------------------------------------------------------------------
   EXPERIENCE - internships, hackathons, open source, achievements.
   Every number here comes from the repos or measured runs. Leaving
   `summary` or `points` empty renders a "coming soon" slot.
------------------------------------------------------------------- */

export type ExperienceKind = 'Internship' | 'Hackathon' | 'Open source' | 'Achievement'

export interface ExperienceItem {
  id: string
  kind: ExperienceKind
  title: string
  org: string
  period: string
  /** One or two sentences. */
  summary: string
  /** Bullet points. */
  points: string[]
  tags: string[]
  /** Slug of a related project app, opens from the entry. */
  project?: string
  links?: { label: string; href: string }[]
}

export const experience: ExperienceItem[] = [
  {
    id: 'acc',
    kind: 'Internship',
    title: 'Software Development Intern',
    org: 'Applied Cloud Computing (ACC)',
    period: 'Summer 2025',
    summary:
      'Built a Flutter mobile app as the sole developer. I had never used Flutter or Dart before, so I learned both during the internship with mentorship from the ACC team.',
    points: [
      'Built the app: company profiles, closing-price history and a 30-day price projection for US stocks.',
      'Integrated 3 Financial Modeling Prep REST endpoints (company profile, historical prices, news sentiment) and Google sign-in through Firebase Authentication.',
      'Designed the projection logic: it averages a ticker\'s news-sentiment scores, turns the average into a daily percentage change and compounds it over 30 days from the last close.',
      'Charted prices over 4 ranges: 1W, 1M, 1Y and MAX.',
    ],
    tags: ['Flutter', 'Dart', 'Firebase Authentication', 'REST APIs'],
    project: 'stock-predict',
  },
  {
    id: 'prism-genai',
    kind: 'Hackathon',
    title: 'ASTFLOW',
    org: 'Samsung PRISM GenAI Hackathon, Team ByteCoders',
    period: '2026',
    summary:
      'A code search engine that answers plain-English questions about a JavaScript codebase, running on CPU. I led evaluation and model selection, the speed work and the CI.',
    points: [
      'Raised code-search NDCG@10 from 0.063 (BM25 baseline) to 0.551 on the MTEB AppsRetrieval test set (3,765 queries, 8,765 documents) under a pre-registered protocol: tune on a dev split, run the test set once.',
      'Tested reranking, long-query windowing and hybrid BM25 fusion against pre-set accept/reject rules with paired-bootstrap confidence intervals. Only changes that beat the baseline on held-out data shipped.',
      'Cut full-corpus indexing time by 39% (6,474 s to 3,968 s) by raising the embedding model\'s CPU thread cap from 4 to 8, with identical top-10 results on all 3,765 queries.',
      'Built the GitHub Actions CI: pytest, lint, dependency audits, a Docker build, and Playwright end-to-end and accessibility tests.',
    ],
    tags: ['Code retrieval', 'Evaluation', 'CI'],
    project: 'astflow',
  },
  {
    id: 'prism-xr',
    kind: 'Hackathon',
    title: 'ACTIVA',
    org: 'Samsung PRISM XR Hackathon, Team LensLog',
    period: '2026',
    summary:
      'A pipeline that takes a first-person video and writes one JSON file: what kind of video it is, every action found in it, and the highlights worth keeping. I owned integration and the demo.',
    points: [
      'Built the entry point, stage orchestration, output schema and a fallback for every stage, so a valid file is always written.',
      'Ran the final pipeline on all 187 videos (56,094 s) in 6.9 hours on an RTX 4060 laptop: 187 valid files, 0 fallbacks.',
      'Made decoding survive real data by skipping damaged H.264 packets and fixing an ffmpeg pipe hang.',
      'Packaged it to run offline, with SHA-256-verified model weights and a Docker image that runs with networking off.',
    ],
    tags: ['Egocentric video', 'Integration', 'Pipelines'],
    project: 'activa',
    links: [{ label: 'Demo video', href: 'https://youtu.be/X3hYju0MdcA' }],
  },
  {
    id: 'bolna',
    kind: 'Hackathon',
    title: 'Shikshak',
    org: 'Bolna Buildathon, Symphony 2026',
    period: '2026',
    summary:
      'A voice maths tutor for classes 8 to 12 that talks, writes on a shared chalkboard and checks the student\'s own working. I wrote about two-thirds of the code and set up the live deployment.',
    points: [
      'Wrote the Express server and the WebSocket layer that turns the voice agent\'s tool calls into live chalkboard updates.',
      'Wrote an exact-arithmetic engine (BigInt fractions and sums of square roots) that checks every handwritten step after a vision model reads it, and marks the first wrong line.',
      'Measured an estimated 1.56 s median and 2.36 s p95 voice response time across 23 calls (201 turns) with a benchmark harness built on Bolna\'s per-component timings.',
      'Works in Hindi, English, Tamil and Telugu, in the browser on phones, tablets and computers.',
    ],
    tags: ['Voice AI', 'Realtime', 'Education'],
    project: 'shikshak',
    links: [{ label: 'Live demo', href: 'https://shikshak-o0l8.onrender.com' }],
  },
  {
    id: 'orchestrate',
    kind: 'Achievement',
    title: 'HackerRank Orchestrate',
    org: 'Rank 353 of 4,094, solo',
    period: 'October 2026',
    summary: 'Finished in the top 9% of 4,094 participants, working solo.',
    points: ['Built and deployed an AI agent for the challenge on my own.'],
    tags: ['AI agents'],
  },
  {
    id: 'wayang',
    kind: 'Open source',
    title: 'Contributor, Apache Wayang',
    org: 'apache/wayang (Apache Software Foundation)',
    period: 'December 2026',
    summary:
      'Apache Wayang is a cross-platform data processing system at the Apache Software Foundation. I tested its 1.2.0 release candidate on Windows, voted +1 (non-binding), and fixed a file-handle leak the release testing exposed. It is my first Apache merge.',
    points: [
      'Fixed a file-handle leak in the CSV source (#925): the file was closed only at end of file, so it stayed open when header validation failed or the stream was closed early. The release\'s own test failed on Windows, while Linux CI could not see it.',
      'The reader is now closed on any error and when the stream is closed, with 2 regression tests that fail on the old code. I confirmed both the leak and the fix on Windows.',
      'Approved and merged by a PMC member about a day after opening, with CI green on JDK 17 and 25.',
    ],
    tags: ['Java', 'Testing', 'Apache'],
    links: [
      { label: 'Pull request #925', href: 'https://github.com/apache/wayang/pull/925' },
      { label: 'Issue #924', href: 'https://github.com/apache/wayang/issues/924' },
    ],
  },
  {
    id: 'mteb',
    kind: 'Open source',
    title: 'Contributor, MTEB',
    org: 'embeddings-benchmark/mteb',
    period: 'November 2026',
    summary:
      'MTEB is the benchmark used to compare text embedding models. I have 8 pull requests merged: 7 in the benchmark itself and 1 in its leaderboard site. Six of them fix bugs I found myself, each with regression tests. I am listed as a co-author in the MTEB 2.27.28 release.',
    points: [
      'Partly evaluated models looking complete (#6027): the results table and the leaderboard\'s per-language table averaged only the parts a model had run, so a partial run got a full-looking score. Those tasks now count as missing. This fix shipped in release 2.27.28 with me as co-author.',
      'Failed runs saved as finished (#5972): when a subtask failed, the aggregate result was cached with an empty score, so later runs skipped the work and reported no error. Failed aggregates are no longer saved, and cached empty scores are recomputed.',
      'Runs that crashed (#5956): choosing evaluation splits replaced a task\'s splits instead of filtering them, so a task without that split stopped the whole run. 129 of 938 English tasks have no test split.',
      'Wrong scores and ranks (#6001, #6007): a model\'s default run and its experiments overwrote each other\'s scores and shared one leaderboard rank. They are now scored and ranked separately.',
      'Old results winning (#5977): version ranges could not be read, so a resumed result lost to any older single-version result. They are now compared by version.',
      'Also fixed an embedding model that could not run on any transformers version (#5850), with identical embeddings before and after on a GPU run, and leaderboard share links that broke on LinkedIn (leaderboard-frontend #50).',
    ],
    tags: ['Python', 'Evaluation', 'Benchmarks', 'TypeScript'],
    links: [
      { label: 'Merged pull requests', href: 'https://github.com/embeddings-benchmark/mteb/pulls?q=is%3Apr+author%3AAarushShetty346+is%3Amerged' },
      { label: 'Leaderboard #50', href: 'https://github.com/embeddings-benchmark/leaderboard-frontend/pull/50' },
      { label: 'Release 2.27.28 (co-author)', href: 'https://github.com/embeddings-benchmark/mteb/releases/tag/2.27.28' },
    ],
  },
  {
    id: 'checkstyle',
    kind: 'Open source',
    title: 'Contributor, Checkstyle',
    org: 'checkstyle/checkstyle',
    period: 'November to December 2026',
    summary:
      'Checkstyle is a widely used Java static analysis tool. I have 12 pull requests merged by the lead maintainer, all on the test suite: 10 for the file-size issue and 2 for the XPath tests. One more is merged in sevntu-checkstyle, its sister project.',
    points: [
      'Brought 33 oversized test inputs under the project\'s 120-line limit by trimming or splitting them, keeping every expected violation.',
      'Checked those changes with mutation testing: zero surviving pitest mutants on all 10 file-size pull requests (#11163).',
      'Migrated two XPath regression test classes to the inline-config test style.',
      'For the parser tests, checked that every syntax-tree node from the old inputs is still parsed after the split.',
      'Fixed a Javadoc summary in sevntu-checkstyle (#1198) so it passes the stricter Javadoc check from my open Checkstyle pull request.',
    ],
    tags: ['Java', 'Testing', 'Mutation testing'],
    links: [
      { label: 'Merged pull requests', href: 'https://github.com/checkstyle/checkstyle/pulls?q=is%3Apr+author%3AAarushShetty346+is%3Amerged' },
      // GitHub shows these two as closed: the maintainer merged them onto master by hand.
      { label: '#22674 (merged by hand)', href: 'https://github.com/checkstyle/checkstyle/pull/22674' },
      { label: '#22727 (merged by hand)', href: 'https://github.com/checkstyle/checkstyle/pull/22727' },
      { label: 'sevntu #1198', href: 'https://github.com/sevntu-checkstyle/sevntu.checkstyle/pull/1198' },
    ],
  },
]
