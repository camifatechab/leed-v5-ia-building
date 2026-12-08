/* Extra sample buildings for the assessment tool (the IA sample comes from each credit's "tool.sample").
   Add a building: copy one block, give it a new id, fill in what you know and leave the rest out.
   Values you leave out show as "missing" in the tool, which is the point of the demo. */
window.LEED_SAMPLES = [
  {
    id: "tr",
    label: "TR Building (partial data)",
    note: "Teaching & Research Building, Taiwan Tech. Only the EV parking data is known so far (from the LTc5 TR deck); other credits show what is still missing.",
    project: { name: "TR Building, Taiwan Tech (Teaching & Research)", use: "Education / classroom", scope: "Major renovation", gfa: null, floors: null, windowArea: null },
    credits: {
      LTc5: { totalSpaces: 58, evse: 3, evReady: 0, accessible: "no" }
    },
    source: "deck: Marc_LTC7 TR.pptx (B2 garage: about 58 bays, 3 Level 2 chargers, none at an accessible stall)"
  }
];
