import type { PlaceEntry } from '../types'

// ── BGA Places · Upper Coca-Cola Falls (#005) ──
// The honest "if-nearby" that isn't a slam: a great pun, an easy trail, and a
// verdict that's about the HIKER, not the falls. Two ways to burn the drive —
// the name and the season — and both are in the catch.
const entry: PlaceEntry = {
  slug: 'upper-coca-cola-falls',
  name: 'Upper Coca-Cola Falls',
  region: 'Eastern Manitoba',
  kind: 'nature',

  visitedOn: '2026-08-07',
  driveKm: 150,

  verdict: 'if-nearby',
  takeaway:
    'By summer it’s more Coke Zero than Coke — an easy, well-marked walk to a cola-brown trickle. Worth it if you already hike; if you don’t, the two-hour drive plus the trail is a hard sell.',

  body: `I'll be straight — I'm not a hiker, so the walk in is the part that loses me, and even at full spring gush I wouldn't stamp this. That's on me, not the falls. Because if you DO hike, it's genuinely easy: a clear, straightforward trail, about 22 minutes each way, families with little kids bouncing along it and still full of energy. Mid-25 and sunny meant sleeveless and shorts and not a drop of sweat — I paced the whole walk to Backstreet Boys' "Don't Want You Back," 103 BPM, and nailed it.

I came for the bit anyway: a Coke Zero on the bridge — zero sugar for the gout, zero gush for the season. That's the trip. Not the roar — the pun.`,

  theCatch: `Two ways to burn this drive. First, the name: in Google Maps you have to type "Upper Coca-Cola Falls." Drop the "Upper" and it routes you to a completely different spot with no bridge — a massive detour to the wrong place. The on-site sign just says "Coca Cola Falls," so trust the map term, not the signage.

Second, the season: the cola torrent is a spring show — by late summer it's a trickle winding through dry rock, so come for the vibe and the photo, not the roar.

And there's no cell service or signage out on the trail — download the pin BEFORE you lose service past Pine Falls, or you'll be guessing at a rail-trail junction.`,

  photos: [
    {
      src: '/photos/PXL_20260807_202443355.jpg',
      alt: 'The whole pun in one frame: a Coca-Cola Zero on the bridge rail, and behind it the bone-dry rocks where the spring torrent should be — zero sugar, zero gush.',
    },
    {
      src: '/photos/PXL_20260807_202617558.jpg',
      alt: 'By late summer the “falls” is a cola-brown trickle winding through the boulders — the water really is the colour of Coke.',
    },
    {
      src: '/photos/PXL_20260807_202307044.jpg',
      alt: 'The bridge and its live-edge “Coca Cola Falls” sign — the on-site name that’ll steer you wrong in Google Maps if you drop the “Upper.”',
    },
    {
      src: '/photos/PXL_20260807_202427482.jpg',
      alt: 'Where the falls would be: in August it’s mostly dry rock, driftwood, and a still pool up top. Spring gush not included.',
    },
    {
      src: '/photos/PXL_20260807_200226332.jpg',
      alt: 'The walk in — a clear, easy rail-trail through birch and spruce, about 22 minutes each way. Families with kids do it fine.',
    },
    {
      src: '/photos/PXL_20260807_202317785.jpg',
      alt: 'Proof I made the drive — at the Coca Cola Falls bridge, sleeveless in the mid-25 sun.',
    },
  ],
}

export default entry
