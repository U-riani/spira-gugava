// src/data/podcasts.js

const soundCloud = (trackId) =>
  `https://w.soundcloud.com/player/?url=https%3A//api.soundcloud.com/tracks/soundcloud%253Atracks%253A${trackId}&color=%23ffffff&auto_play=false&visual=true&show_comments=false&show_user=true&show_reposts=false&show_teaser=false`;

export const podcasts = [
  ["Spira Invites — Subnautic", "2218997039"],
  ["Spira Invites — Vishal Unni", "2191401615"],
  ["Spira Invites — Pate Jaar", "2177509092"],
  ["Spira Invites — Solma", "2130929232"],
  ["Spira Invites — Archypness", "2025746848"],
  ["Spira Invites — Piante Vive", "1939481033"],
  ["Spira Invites — Absis", "1927567310"],
  ["Spira Invites — LVT", "1885523307"],
  ["Spira Invites — Lisa Mizuno", "1825404294"],
  ["Spira Invites — 3AM", "1803633462"],
  ["Spira Invites — Svarog", "1783924050"],
  ["Spira Invites — Neon Warrior", "1758259566"],
  ["Spira Invites — Amares", "1725028437"],
  ["Spira Invites — Biocym", "1700805222"],
  ["Spira Invites — Clarence Rise", "1673496123"],
].map(([title, id]) => ({
  title,
  src: soundCloud(id),
}));