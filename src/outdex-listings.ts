// Outdex listings feed — hand-picked listings (Nov 15, 2026).
// NOT generated from the recoupa44 scan: Yemi replaced the 16 scanned
// listings with RELAY, then added SHADE, RCFI (Recoupa itself) and XFee.
// XFee removed Nov 20, 2026 at Yemi's order ("Not crew" — he meant XFee).
// FOOD, OPEQ, PAYDAY, $CHIMP, ZENI added Nov 20, 2026 at his order,
// picked from the Recoupa44 lists (latest data per token at add time).
// VSWAP (VisionSwap) added Nov 23, 2026 at his order, picked from the
// Recoupa44 list (today's data at add time); placed above RELAY/RCFI so
// the bottom pair stays at the bottom per his Nov 20 order.
// Nov 25, 2026 at his order: list cut to SHADE, FOOD and RCFI only —
// OPEQ, PAYDAY, $CHIMP, ZENI, VSWAP and RELAY removed from this file.
// The removed entries are preserved in git history.
// Nov 26, 2026 at his order: $CHIMP, OPEQ, CTRL and UPOCH added back /
// added from the Recoupa44 lists (latest DexScreener data at add time),
// placed above RCFI so the Recoupa token stays last on the list.
// Nov 27, 2026 at his order: CTRL and UPOCH removed from this file.
// Nov 29, 2026 at his order: HEPH and ZOLVA added from the Recoupa44 lists
// (latest data at add time), placed above RCFI so the Recoupa token stays last.
// The removed entries are preserved in git history.
// Order is the order of his picks. RELAY and RCFI (Recoupa) moved to the
// bottom Nov 20, 2026 at his order. The recoupa44 set is preserved in git
// history and in ~/workspace/token-scans/runs/recoupa44-20261115-final.json.
// Dec 7, 2026 at his order: OPEQ moved to #1, SHADE moved to #5.

export type OutdexListing = {
  symbol: string;
  name: string;
  mint: string;
  chain: string;
  mcap: number;
  ageDays: number;
  txns24: number;
  vol24: number;
  liqUsd: number;
  dex: string;
  priceUsd: number;
  priceChange24: number | null;
  description: string;
};

export const LISTING_UPDATED = "Dec 8, 2026, 9:22 AM CST";

export const outdexListings: OutdexListing[] = [
  {
    symbol: "OPEQ",
    name: "OPEQ",
    mint: "9tpHqTJ2d8jMZJjZzsf9MCfnCEmbAjsqjPJ56PzSpump",
    chain: "solana",
    mcap: 117291,
    ageDays: 51,
    txns24: 1451,
    vol24: 54098.26,
    liqUsd: 25870.99,
    dex: "pumpswap",
    priceUsd: 0.0001231,
    priceChange24: -13.15,
    description: "OPEQ is a quantum-resistant smart wallet for the Solana blockchain. Funds sit at a program-derived address with no Ed25519 key, authorized by one-time hash-based signatures.",
  },
  {
    symbol: "FOOD",
    name: "Foodcoin",
    mint: "FTu55MyigXns96jz4nTCDDiTCjYJjyrHSceCgG9Upump",
    chain: "solana",
    mcap: 29662,
    ageDays: 25.7,
    txns24: 138,
    vol24: 4259.63,
    liqUsd: 15716.4,
    dex: "pumpswap",
    priceUsd: 0.00003059,
    priceChange24: -1.32,
    description: "$FOODCOIN turns trading volume into dinner. Creator rewards flow automatically to Feeding America, and every $1 becomes 20 meals.",
  },
  {
    symbol: "$CHIMP",
    name: "ChimpX AI",
    mint: "AHKcbfroL4aYLcmK6iPwYJieGYUZZmeB917FZYjbg6Xb",
    chain: "solana",
    mcap: 23458,
    ageDays: 41.2,
    txns24: 112,
    vol24: 149.02,
    liqUsd: 10091.45,
    dex: "pumpswap",
    priceUsd: 0.0000241,
    priceChange24: -1.51,
    description: "ChimpX is building Mojo AI, DeFi for Everyone. $CHIMP is the community token of ChimpX, the SuperApp of Solana that lets you control multiple dapps with AI.",
  },
  {
    symbol: "HEPH",
    name: "HEPH AI",
    mint: "0x3b6e95b2ed4976f54cdf551468d9c8f1e132e9a4",
    chain: "rh",
    mcap: 56799.52,
    ageDays: 9.7,
    txns24: 398,
    vol24: 32944.46,
    liqUsd: 18986.12,
    dex: "pons-v2-dex",
    priceUsd: 0.00006377,
    priceChange24: null,
    description: "The agentic DePIN layer for Physical AI. Robots, drones & chargers that earn, pay and burn. Built on Robinhood Chain.",
  },
  {
    symbol: "SHADE",
    name: "Shade",
    mint: "12bTtDLSegj1rw2oxXWYm63Rxw5QxkVSXDHCEvRShaDe",
    chain: "solana",
    mcap: 11976,
    ageDays: 25.8,
    txns24: 62,
    vol24: 2153.27,
    liqUsd: 7325.93,
    dex: "meteora",
    priceUsd: 0.000012,
    priceChange24: 3.79,
    description: "The official token of Shade, the private token launchpad on Solana. Launch from a stealth deployer no wallet ever funded. Built on Helius Privacy Rings.",
  },
  {
    symbol: "ZOLVA",
    name: "Zolva Agent",
    mint: "0x8e04549484d0612be8373a0263b11928a5f7681f",
    chain: "rh",
    mcap: 45379.48,
    ageDays: 18.9,
    txns24: 90,
    vol24: 6524.21,
    liqUsd: 17450.04,
    dex: "pons-v2-dex",
    priceUsd: 0.0000524,
    priceChange24: null,
    description: "Zolva is a platform for building, backtesting and running automated trading agents on Robinhood Chain. Agents trade tokenized US stocks plus ETH and BTC, start on paper money, and keep a public decision log of every trade.",
  },
  {
    symbol: "RCFI",
    name: "Recoupa",
    mint: "BthQ6kzzeLRJqKfLy5TKvYkEQ6enujxFwZANk6Ajpump",
    chain: "solana",
    mcap: 1712.11,
    ageDays: 35.4,
    txns24: 6,
    vol24: 64.97,
    liqUsd: 0,
    dex: "pumpfun",
    priceUsd: 0.000001712,
    priceChange24: -3.94,
    description: "The Recoupa token. Hold 500,000 $Recoupa for more than 24 hours before a rug pull to qualify for a share of fee rewards when you file a claim.",
  },
];
