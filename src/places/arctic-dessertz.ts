import type { PlaceEntry } from '../types'

// ── BGA Places · Entry #004 ──
// The first LOCAL entry, and the first where the test was the whole point:
// walked into a dessert place and ordered off the SAVOURY menu on purpose.
const entry: PlaceEntry = {
  slug: 'arctic-dessertz',
  name: 'Arctic Dessertz',
  region: 'Winnipeg',
  kind: 'food',

  visitedOn: '2026-07-31',
  driveKm: 'local',

  verdict: 'bga',
  takeaway:
    'Come for the dessert and it earns the stamp — the sweets are light and genuinely lovely. Just know the savoury is plated for the photo, not the plate.',

  body: `I walked into a dessert place and ordered off the savoury menu on purpose. That's the real test — not whether they nail the thing they're famous for (of course they will), but whether they actually commit to the thing they're *not* known for, or just bolt it on to catch the brunch crowd. So I skipped the sweets and took the Turkish Eggs.

The eggs were poached perfectly — genuinely, no notes there. But the plate came spread edge to edge: a lake of garlic yogurt, chili butter, a couple blistered tomatoes, and two little triangles of grilled sourdough. Looks generous. It isn't. Set it next to the other classics — the Halloumi Fold, the Royal Stack — and those are composed, honestly proportioned, you see exactly what you're getting. The Turkish Eggs is the one dish smeared wide to fill the plate and read as "more," when it's the same portion as the rest. And here's the tell that it's presentation over proportion: there isn't enough bread to carry all that yogurt, so I ate the eggs and the toast and left half a plate of yogurt behind.

The dessert, though — different story. My buddy's pistachio milk cake was light, delicate, and genuinely delicious; one bite told me everything. So that's the read, and it earns the stamp: come for the sweets, they deliver. The savoury's built for the camera.`,

  theCatch: `It's a dessert shop — treat the savoury as a bonus, never the reason. The Turkish Eggs especially: it's spread to fake abundance, so you're paying for a plate that looks fuller than it eats. Order a dessert (light, lovely, the real strength) and you'll leave happy. Order the brunch expecting the same care and you'll leave with half a plate of yogurt you couldn't finish.`,

  price: '~$21 Turkish Eggs · ~$20 milk-cake squares.',
  getThe:
    'dessert — the pistachio milk cake was light and lovely (tiramisu would’ve been my pick). Whatever you do, don’t come for the savoury.',

  photos: [
    {
      src: '/photos/PXL_20260801_022319779.jpg',
      alt: 'The Turkish Eggs as served — poached eggs and chili butter over a lake of garlic yogurt that fills the whole plate, with just two triangles of sourdough to carry it.',
    },
    {
      src: '/photos/PXL_20260801_023055315.jpg',
      alt: 'The tell: eggs and toast gone, half a plate of garlic yogurt left behind — spread to look like more than it eats.',
    },
    {
      src: '/photos/PXL_20260801_022614989.jpg',
      alt: 'The other half of the verdict — the pistachio milk cake, light and genuinely delicious. Come for this.',
    },
  ],
}

export default entry
