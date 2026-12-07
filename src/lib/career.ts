/**
 * Career history and headline numbers, word for word from the résumé PDF (RESUME_HREF). Shown as a timeline and
 * number tiles instead of paragraphs. Change the résumé and this file together; add nothing that isn't on it.
 */
export const career = [
  { company: "Knowledge Lens", short: "Knowledge Lens", role: "Senior UI/UX Designer, Big Data and IoT", from: 2016, to: 2017 },
  { company: "Microland", short: "Microland", role: "Senior UI/UX Designer", from: 2018, to: 2020 },
  { company: "Quinnox", short: "Quinnox", role: "Team Lead, Global UI/UX", from: 2020, to: 2021 },
  { company: "Slate Technologies", short: "Slate", role: "Senior Lead UI/UX Designer", from: 2021, to: 2023 },
  { company: "ConstructivIQ", short: "ConstructivIQ", role: "Lead UI/UX Designer", from: 2023, to: 2024 },
  { company: "Moving Walls", short: "Moving Walls", role: "Senior Lead UX Designer, Product Designer", from: 2025, to: null },
] as const;

/** Headline numbers from the résumé summary. */
export const numbers = [
  { value: "10", label: "years in UX, UI and product design" },
  { value: "1M+", label: "people use products he designed" },
  { value: "7", label: "DOOH products he leads design for" },
  { value: "9+", label: "designers he leads, with 12+ front-end developers" },
];
