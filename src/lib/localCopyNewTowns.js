// Per-(service × city) copy for the five newer service-area towns (Nov 30, 2026):
// Mableton, Lithia Springs, Roswell, Alpharetta, Canton. Merged into localCopy in localCopy.js.
//
// - roof-replacement and storm-damage-roof-repair entries back the standalone pages
//   /roof-replacement-<town>/ and /storm-damage-roof-repair-<town>/.
// - roof-repair entries render on /service-areas/<town>/ under #roof-repair (CityAreaPage),
//   matching the Nov 3, 2026 consolidation (PR #74). There are NO /roof-repair-<town>/ URLs.
//
// Same rules as localCopy.js: written for one service in one city, no prices, no invented
// stats, review counts, response times, warranty terms or licensing claims. Housing figures
// are the Census ACS 2020-2024 numbers already cited in cityAreaExtras.js.
//
// VERIFY before merge (internal notes, never rendered):
//   roof-replacement/mableton: confirm the City of Mableton's current re-roof permit trigger (structural only, or all re-roofs) before publishing.
//   roof-replacement/lithia-springs: confirm Douglas County's current re-roof permit requirement (all re-roofs, or structural work only) before publishing.
//   roof-repair/roswell: confirm whether minor like-for-like roof repairs need review in the City of Roswell historic district.
//   roof-replacement/roswell: confirm the current City of Roswell review steps and timing for re-roofs in the historic district.
//   storm-damage-roof-repair/roswell: confirm the creek corridors to name (Big Creek, Vickery Creek) before publishing.
//   storm-damage-roof-repair/roswell: confirm with the City of Roswell whether like-for-like roof repair needs a Certificate of Appropriateness.
//   roof-repair/alpharetta: confirm the typical HOA rule for minor repairs, and check the owner's covenants case by case.
//   roof-replacement/alpharetta: confirm the crew's standard method for re-flashing at existing stucco walls, such as cutting a reglet or using surface-mounted counter-flashing, before publishing any method detail.
//   all: permit triggers (City of Mableton, Douglas County, City of Canton / Cherokee County);
//        low-slope (<2:12) systems offered; synthetic underlayment standard (Canton replacement);
//        'we don't do tree work' (Lithia Springs repair FAQ); 'family-owned since 2019';
//        IRC R908.3.1.1 bars re-cover over 2+ layers (copy says 3, matching live localCopy).

export const newTownCopy = {
  "roof-repair": {
    "mableton": {
      "intro": "Most Mableton roof calls aren't storms. They're a stain on a bedroom ceiling, a drip near a bathroom vent, or a few shingles in the yard after a windy night. Pipe boots, flashing and loose shingles fail on their own schedule, and most of them can be fixed without a new roof. iRoofer Contractors, a family-owned crew based in Dallas, GA since 2019, does roof repair across Mableton. We find the cause, photograph it, and give you a written scope before any work starts. Call (470) 236-1410 or [book a free roof inspection](/contact/).",
      "sections": [
        {
          "h": "What a Mableton roof check turns up",
          "p": "In August 2026 we checked the roof on a ranch home with a screened porch in Mableton. The gray architectural-style shingles looked fairly new from the street. Up close, we found shingle strips torn loose along a hip and in the field with underlayment showing, a slipped shingle course above the gutter, and damaged flashing on a pipe boot. All three are typical repairs, and all three were photographed and marked so the owner could see them. [See the job photos](/projects/#mableton-roof-repair)."
        },
        {
          "h": "Repairs we make most in Mableton",
          "blocks": [
            {
              "items": [
                "Pipe boots. The rubber collar around a plumbing vent cracks in the sun and lets water run down the pipe. Replacing it is quick, and catching it early saves the decking underneath.",
                "Slipped shingles. A course that slides down, often just above the gutter, usually means failed or misplaced nails. We reset it with proper nailing.",
                "Torn or missing shingles. Replaced and sealed, blended as closely as today's colors allow, after we check the underlayment beneath.",
                "Porch and carport tie-ins. On ranches, the joint where a screened porch or carport roof meets the house is a frequent leak point, especially when the porch roof is nearly flat.",
                "Wall and chimney flashing. On older homes it was often caulked rather than stepped. We replace it with lapped metal."
              ]
            }
          ]
        },
        {
          "h": "Low-slope porches: the right fix, not just a patch",
          "p": "Many Mableton ranches have a porch or addition with very little pitch. Asphalt shingles need at least a 2:12 slope to shed water. Below that, water backs up under them no matter how well they're nailed, and patching just resets the clock. If a porch roof keeps leaking, we'll check the slope and tell you honestly whether it needs a low-slope material instead."
        },
        {
          "h": "Older and newer homes fail differently",
          "p": "On mid-century homes we often find a second layer of shingles, worn boots and flashing that's been resealed many times. On 2000s subdivision homes, the early problems are usually builder-grade pipe boots, thin ridge vents and missing kick-out flashing at two-story walls. Knowing the house's age tells us where to look first. The inspection tells us what's actually wrong."
        },
        {
          "h": "Inspection first",
          "p": "Every repair starts with a free [roof inspection](/services/roof-inspection/), including the attic when we can get in and a drone on roofs that aren't safe to walk. We install Owens Corning shingles as an Owens Corning Contractor Rewards member. Most repairs don't need a permit. If one turns structural, we check whether your address goes to the City of Mableton or Cobb County."
        },
        {
          "h": "Storm damage, or time to replace?",
          "p": "If the damage showed up after wind or hail, start with [storm damage roof repair in Mableton](/storm-damage-roof-repair-mableton/) so it's documented before it's fixed. If we're finding wear on every slope, we'll show you the photos and talk through [roof replacement in Mableton](/roof-replacement-mableton/).",
          "blocks": [
            "How we scope repairs anywhere in our area: [roof repair services](/roof-repair-dallas-ga/) and [roof leak repair](/roof-leak-repair-dallas-ga/)."
          ]
        }
      ],
      "faq": [
        {
          "q": "Shingles slid down above my gutter. Is that serious?",
          "a": "It usually means the nails failed or were placed wrong. It's a straightforward repair if it's caught before water gets under the course."
        },
        {
          "q": "My screened porch roof leaks every heavy rain. Why?",
          "a": "Often the porch roof is too flat for shingles, or the tie-in to the house was never flashed properly. We check both."
        },
        {
          "q": "Do roof repairs in Mableton need a permit?",
          "a": "Routine shingle and flashing repairs usually don't. Structural work does, through the City of Mableton or Cobb County depending on your address."
        }
      ]
    },
    "lithia-springs": {
      "intro": "Under the heavy tree cover in Lithia Springs, roofs tend to leak in the same few places: the valleys, around the chimney, and along the eaves where clogged gutters push water back under the shingles. Most of those leaks can be repaired without a new roof. iRoofer Contractors, a family-owned crew based in Dallas, GA since 2019, does roof repair across Lithia Springs. We find the source, photograph it, and give you a written repair scope. Call (470) 236-1410 or [book a free roof inspection](/contact/).",
      "sections": [
        {
          "h": "The attic tells us how long it's been leaking",
          "p": "Before we go up on the roof, we go into the attic if we can. Old water stains on the rafters and decking are a history of the leak. Dark, dry rings mean it's been happening for a while. Fresh, wet wood means it's active. Soft decking around a stain tells us the repair may need new wood, not just new shingles. On older Lithia Springs homes, that history often explains a leak that's \"come and gone\" for years."
        },
        {
          "h": "Leaks we fix most in Lithia Springs",
          "blocks": [
            {
              "items": [
                "Valleys. Leaves and pine needles pile up, hold moisture, and wear the shingles down from the top. We clear the valley, check the lining, and repair or rebuild it.",
                "Chimneys. Step and counter-flashing on older brick chimneys that's rusted or been smeared with sealant. We replace the metal so the joint sheds water on its own.",
                "Gutter backup at the eaves. Packed gutters hold water against the fascia and let it back up under the first course of shingles. The leak shows up at an exterior wall or soffit. Fixing it means repairing the roof edge and the gutter together.",
                "Old patches that never matched. Earlier repairs with the wrong shingle, face-nailed or tarred down. We redo them properly and blend them as closely as today's colors allow.",
                "Pipe boots. Cracked rubber collars, the most common small leak on any roof."
              ]
            }
          ]
        },
        {
          "h": "Trees and the roof",
          "p": "On every Lithia Springs inspection, we note limbs hanging over the roof and photograph any that are rubbing shingles or dropping debris into valleys. We don't do tree work, but we'll tell you which limbs are causing roof wear so you can have them trimmed before they cause a bigger repair."
        },
        {
          "h": "Older roofs: repair now, plan ahead",
          "p": "Census estimates for 2020 to 2024 put the median Lithia Springs home at 1987 construction, and many of the houses along Bankhead Highway, Lee Road and Thornton Road are older. On an aging roof, a good repair can buy real time. We'll fix the leak and tell you honestly what else we saw, so you can plan a replacement on your schedule instead of after the next storm."
        },
        {
          "h": "For rental owners",
          "p": "If you own a rental here, we can trace and repair the leak, then send you dated photos and the scope so you can approve it from anywhere."
        },
        {
          "h": "Inspection first",
          "p": "Every repair starts with a free [roof inspection](/services/roof-inspection/). We use a drone on roofs that aren't safe to walk, and we install Owens Corning shingles as an Owens Corning Contractor Rewards member. Routine repairs usually don't need a permit. Structural work goes through Douglas County, and we handle it."
        },
        {
          "h": "After a storm, or when it's time to replace",
          "p": "If a limb or a storm caused the damage, start with [storm damage roof repair in Lithia Springs](/storm-damage-roof-repair-lithia-springs/) so it's documented. If we're finding wear on every slope, we'll show you the photos and walk through [roof replacement in Lithia Springs](/roof-replacement-lithia-springs/).",
          "blocks": [
            "How we scope repairs anywhere in our area: [roof repair services](/roof-repair-dallas-ga/) and [roof leak repair](/roof-leak-repair-dallas-ga/)."
          ]
        }
      ],
      "faq": [
        {
          "q": "Water stains show up on my exterior wall, not the ceiling. Is it the roof?",
          "a": "Often it's gutter backup at the eaves. Water spills over the back of a clogged gutter and gets under the first course of shingles or behind the fascia. We check both."
        },
        {
          "q": "My chimney has been resealed several times and still leaks. Why?",
          "a": "Sealant wears out. The lasting fix is new step and counter-flashing lapped with the shingles."
        },
        {
          "q": "Do you trim trees?",
          "a": "No, but we'll photograph limbs that are wearing the roof so a tree service knows what to cut."
        },
        {
          "q": "Do roof repairs in Lithia Springs need a permit?",
          "a": "Routine shingle and flashing repairs usually don't. Structural work goes through Douglas County."
        }
      ]
    },
    "roswell": {
      "intro": "A lot of Roswell leaks have nothing to do with worn-out shingles. They start where two roofs meet: a bonus room over the garage, an addition tied into a taller wall, or a chimney on a 1980s colonial that's been resealed more times than anyone remembers. iRoofer Contractors, a family-owned crew based in Dallas, GA since 2019, makes repairs across Roswell. We find the joint that's failing, photograph it, and fix it properly instead of putting more sealant over it. Call (470) 236-1410 or [book a free roof inspection](/contact/).",
      "sections": [
        {
          "h": "Roof repair in Roswell: where the water really gets in",
          "p": "On a tall house, water that gets in high up can travel a long way before it shows. A stain over a first-floor window can start at a second-story wall. We trace it from the attic or bonus-room knee wall when we can get in, then on the roof, and we don't quote until we've found the actual entry point. You get a photo of it and a written scope."
        },
        {
          "h": "Repairs we make most on Roswell homes",
          "blocks": [
            {
              "items": [
                "Tie-in flashing. Where a lower roof meets a two-story wall, step flashing should be woven in with each shingle course, with a kick-out at the bottom. On many local homes it was caulked or skipped, and water runs behind the siding.",
                "Chimney flashing. Step and counter-flashing on older brick chimneys that has rusted, pulled out of the mortar, or been patched with sealant. We reset or replace the metal so the joint sheds water on its own.",
                "Skylights. Leaks at the curb or flashing kit, not always the glass. Sometimes the right repair is reflashing. Sometimes the unit is past saving, and we'll tell you.",
                "Lifted shingles on steep slopes. Wind lifts tabs on tall rakes and ridges. We reseal or replace them and check that the nailing underneath is sound.",
                "Pipe boots and vents. Cracked rubber collars, a common leak on any roof in the Georgia sun."
              ]
            }
          ]
        },
        {
          "h": "Steep-slope repairs, done safely",
          "p": "Many Roswell roofs are steeper than 8/12. A repair crew needs roof jacks and fall protection to work there, not just a ladder and good balance. That takes a little more setup, and we include it in the written quote. For the inspection itself, we use a drone on roofs that are too steep or too fragile to walk without risk."
        },
        {
          "h": "Repairs in the historic district",
          "p": "The cottages and older homes around Canton Street call for a lighter touch. A repair should match what's there in color and profile, and on a reviewed property it may need sign-off before work starts. We photograph the existing roof up close so the replacement material can be matched, and we tell you honestly if an exact match no longer exists."
        },
        {
          "h": "Inspection first",
          "p": "Every repair starts with a free [roof inspection](/services/roof-inspection/): attic, roof surface and drone photos where needed. We install Owens Corning shingles as an Owens Corning Contractor Rewards member, and we blend repair shingles as closely as today's colors allow."
        },
        {
          "h": "After a storm, or when repair stops making sense",
          "p": "If the trouble started after hail or wind, start with [storm damage roof repair in Roswell](/storm-damage-roof-repair-roswell/) so the damage gets documented before it's repaired. If we keep finding the same wear on every slope, we'll show you the photos and talk through [roof replacement in Roswell](/roof-replacement-roswell/). It's still your call."
        }
      ],
      "faq": [
        {
          "q": "Why does my roof leak where the garage roof meets the house?",
          "a": "That joint is one of the most common leak points on Roswell homes. Step flashing that was caulked instead of lapped, or a missing kick-out flashing, lets water get behind the wall."
        },
        {
          "q": "Can you repair a steep roof without damaging it?",
          "a": "Yes. We work from roof jacks with fall protection and keep foot traffic to the area being repaired."
        },
        {
          "q": "Can you match the shingles on my older Roswell home?",
          "a": "We'll photograph the existing shingles and look for the closest current match. If a true match isn't available, we'll tell you before the work starts."
        },
        {
          "q": "Do historic-district homes need approval for a repair?",
          "a": "Sometimes. We check the requirements for your address before scheduling."
        }
      ]
    },
    "alpharetta": {
      "intro": "In Alpharetta, most of the leaks we're called about come from the roof's transitions, not its open field: valleys, skylight curbs, dormer walls and bonus rooms tied into the main house. Find the transition that failed and fix it properly, and you often don't need a new roof at all. iRoofer Contractors, a family-owned crew based in Dallas, GA since 2019, does leak diagnostics and repairs across Alpharetta. You get a photo of the cause and a written scope before we touch anything. Call (470) 236-1410 or [book a free roof inspection](/contact/).",
      "sections": [
        {
          "h": "Leak diagnostics on a busy roofline",
          "p": "Water on an Alpharetta ceiling may have entered three planes away. It can run down a valley, slip under a lapped shingle, and follow a rafter into a different room. We trace it from inside first, through the attic or a bonus-room access panel, then outside, working uphill from the stain. We use a drone to see planes we can't safely reach. We quote once we've found the entry point."
        },
        {
          "h": "Where Alpharetta roofs leak",
          "blocks": [
            {
              "items": [
                "Valleys. They carry water from two slopes at once, collect leaves, and wear faster than the rest of the roof. A worn or poorly cut valley is a frequent source of leaks here.",
                "Skylight curbs. Most skylight leaks come from the flashing around the frame, not the glass. Reflashing often fixes it. If the unit itself has failed, we'll say so.",
                "Dormer and wall step flashing. Every dormer has two walls of step flashing. If either one was caulked instead of lapped, water finds the gap.",
                "Bonus rooms over garages. The tie-in where the lower roof meets the house is a classic leak point, especially without a kick-out flashing.",
                "Pipe boots and vents. Cracked rubber collars, on any roof, in any neighborhood."
              ]
            }
          ]
        },
        {
          "h": "Repairs that pass the HOA eye test",
          "p": "A repair in a covenant neighborhood should disappear into the roof. We match replacement shingles as closely as today's colors allow and photograph the result. If the original color has been discontinued and a patch would show, we tell you before the work starts, not after. Most HOAs don't require approval for a small like-for-like repair, but some do. If yours needs approval, we'll give you the product details for the request."
        },
        {
          "h": "Leaks and insurance",
          "p": "Homeowners often ask whether insurance covers a leak. That depends on your policy and on the cause. Policies generally treat sudden storm damage differently from wear that built up over time. We can't decide that for you, but we can document the cause clearly. If a leak traces back to hail or wind, we'll say so and photograph the evidence. See [storm damage roof repair in Alpharetta](/storm-damage-roof-repair-alpharetta/) and [roof insurance claims help](/services/roof-insurance-claims/)."
        },
        {
          "h": "Inspection first",
          "p": "Every repair starts with a free [roof inspection](/services/roof-inspection/). We repair homes, not commercial buildings, and we install Owens Corning shingles as an Owens Corning Contractor Rewards member."
        },
        {
          "h": "When repair stops making sense",
          "p": "If valleys, flashing and shingles are failing on several planes at once, which is common on roofs from Alpharetta's 1990s building wave, we'll show you the photos and walk you through [roof replacement in Alpharetta](/roof-replacement-alpharetta/). If a repair will hold, that's what we quote."
        }
      ],
      "faq": [
        {
          "q": "My skylight leaks. Do I need a new skylight?",
          "a": "Not always. Most skylight leaks are at the flashing around the curb. We check the unit and the flashing and tell you which one failed."
        },
        {
          "q": "Why does my bonus room leak in heavy rain?",
          "a": "The joint where its roof meets the main wall is a common entry point. Missing kick-out flashing or caulked step flashing is the usual cause."
        },
        {
          "q": "Will insurance pay for my roof leak?",
          "a": "It depends on your policy and on what caused the leak. We document the cause with photos. Your carrier decides coverage."
        },
        {
          "q": "Can you match my shingles so the HOA doesn't object?",
          "a": "We find the closest current match and tell you up front if the original color is no longer made."
        }
      ]
    },
    "canton": {
      "intro": "Most roof repairs we do in Canton aren't on old roofs. They're on houses from the 2000s, where one detail the builder skipped finally lets water in: a pipe boot that cracked, a missing kick-out flashing, or a ridge cap the wind worked loose. iRoofer Contractors is a family-owned crew based in Dallas, GA since 2019. We find where the water actually gets in, show you a photo of it, and fix that spot so a small repair stays small. Call (470) 236-1410 or [book a free roof inspection](/contact/).",
      "sections": [
        {
          "h": "Roof repair in Canton: find the entry point first",
          "p": "Where the ceiling stain shows up and where the water got in are usually two different places. Water lands on the deck, rides a rafter downhill, and drips wherever gravity lets go of it. So we look from underneath first, with a flashlight in the attic if there's access, and then work uphill on the roof until we find the opening. You see a photo of it, and you get the repair in writing before anyone picks up a tool."
        },
        {
          "h": "What fails first on newer Canton roofs",
          "blocks": [
            {
              "items": [
                "Pipe boots. The rubber seal around each plumbing vent pipe dries out and splits years before the shingles around it are done. On young Canton roofs, it's the leak we fix more than any other.",
                "Kick-out flashing. Where a roof edge runs into a two-story wall, a small bent piece of metal should push water into the gutter. When it's missing, water runs behind the siding and shows up as rot or a stain on the wall below.",
                "Step flashing at walls and chimneys. When the builder ran a bead of caulk where each piece of metal should have been lapped under the next shingle course, the joint lasts only as long as the caulk does.",
                "Ridge and hip caps. On higher ground, wind lifts the caps along the ridgeline first. Once the seal breaks, rain gets driven underneath.",
                "Hail-bruised spots. A shingle bruised in a storm a few years ago can lose its granules and open up. If we think a leak traces back to hail, we'll tell you and document it. See [storm and hail damage roof repair in Canton](/storm-damage-roof-repair-canton/)."
              ]
            }
          ]
        },
        {
          "h": "Winter \"leaks\" that start in the attic",
          "p": "Not every winter drip is a roof leak. When an attic doesn't have enough airflow, warm, moist air from the house condenses on the cold underside of the roof deck at night and drips once the sun comes out. Homeowners see water on a ceiling and assume the shingles failed. North Cherokee gets more cold nights than most of the metro, so we check for this on Canton calls. If ventilation is the cause, we'll say so instead of patching shingles that were never the problem."
        },
        {
          "h": "How we schedule Canton repairs",
          "p": "Canton sits farther from our Dallas shop than most towns we cover. To make the trip count, we book Canton inspections together on set days, and you'll know your day when you call. If water is coming in now, say so when you call. We'll be honest about how soon we can tarp it, then come back for the permanent repair once the roof is dry."
        },
        {
          "h": "Inspection first, then the repair",
          "p": "The [roof inspection](/services/roof-inspection/) costs nothing. Attic first, then the roof surface on foot or, for a steep or brittle roof, by drone. We work on houses only, and we install Owens Corning shingles as an Owens Corning Contractor Rewards member. When we patch, we pick the nearest color match still in production and show you how it blends."
        },
        {
          "h": "Repair or replace: a straight answer",
          "p": "A single failed detail on an otherwise healthy roof gets a repair, full stop. When the photos show tired shingles on slope after slope, or you've paid to fix the same spot twice, we'll lay that out and you can weigh [roof replacement in Canton](/roof-replacement-canton/). We give you the facts. You make the decision."
        }
      ],
      "faq": [
        {
          "q": "Water shows up on my ceiling only on cold, sunny mornings. Is it the roof?",
          "a": "It might be attic condensation rather than a shingle leak. We check ventilation and the underside of the deck before we recommend any roof work."
        },
        {
          "q": "What is kick-out flashing, and do I need it?",
          "a": "It's a small piece of metal at the bottom of a roof-to-wall joint that sends water into the gutter instead of behind the siding. Many two-story homes are missing it. We add it as part of the repair when it's needed."
        },
        {
          "q": "How soon can you get to Canton?",
          "a": "We group Canton inspections by day and give you an honest window when you call. Tell us if water is coming in now."
        },
        {
          "q": "How much does roof repair cost in Canton?",
          "a": "We quote in writing after we've seen the roof. We don't publish prices because the fix depends on what's actually failed."
        }
      ]
    }
  },
  "roof-replacement": {
    "mableton": {
      "intro": "Two Mableton houses a block apart can need very different roof replacements. A brick ranch from the 1950s or 1960s off Floyd Road may have plank decking, a low-slope porch and two layers of shingles. A 2000s subdivision home near the Silver Comet Trail usually has plywood decking and builder-grade vents. iRoofer Contractors, a family-owned crew from Dallas, GA in business since 2019, replaces roofs on both. We check what's under the shingles before we quote, so the price matches the house. Call (470) 236-1410 or [request a free inspection](/contact/).",
      "sections": [
        {
          "h": "What's under an older Mableton roof",
          "p": "Census estimates for 2020 to 2024 put the median home in the Mableton census area at 1988 construction. That average hides a wide spread, and the older end of it brings conditions newer houses don't have:",
          "blocks": [
            {
              "items": [
                "Plank decking. Many mid-century homes have board sheathing instead of plywood. The boards can be sound, but gaps between them, or boards that have split, may not meet the shingle maker's nailing requirements. If so, we recommend new sheathing over or in place of the boards, and you see photos before we do it.",
                "Layers. Older roofs were often re-covered instead of torn off. We tear off to the deck on every replacement. Under the residential code, a roof that already has three layers has to come off anyway.",
                "Low-slope sections. Porches, carports and additions on ranches sometimes have very little pitch. Shingles need at least a 2:12 slope, and slopes up to 4:12 call for extra underlayment. Below 2:12, shingles are the wrong material, and we'll say so and quote what the section needs."
              ]
            }
          ]
        },
        {
          "h": "Newer Mableton subdivisions",
          "p": "On houses from the 2000s, a replacement is usually more straightforward. The work is mainly correcting what the builder did on the cheap: thin ridge vents without enough intake, missing kick-out flashing at two-story walls, and pipe boots near the end of their life. We fix those as part of the job, not as extras."
        },
        {
          "h": "Permits in Mableton's new city",
          "p": "Since March 2025 the City of Mableton, not Cobb County, has issued building permits inside city limits. Many homes with a Mableton mailing address are still under Cobb County. When a replacement needs a permit, such as when decking or framing is replaced, we confirm which office covers your parcel and pull the permit there. That keeps your paperwork clean if you ever sell or file a claim."
        },
        {
          "h": "How replacement day goes",
          "p": "Written scope and schedule first. On the day: protect landscaping and the driveway → tear-off to the deck → photograph the decking and show you any wood that needs replacing → ice and water barrier at the eaves and valleys, with extra underlayment on low-slope sections → new drip edge, flashing, pipe boots and vents → architectural shingles and ridge → magnetic nail sweep and haul-off → walkthrough and manufacturer warranty registration. We install Owens Corning shingles as an Owens Corning Contractor Rewards member. How long it takes depends on size, layers, decking and weather, and we tell you up front instead of guessing."
        },
        {
          "h": "Storm damage and price",
          "p": "If a storm is behind the replacement, document it before the roof comes off: [storm damage roof repair in Mableton](/storm-damage-roof-repair-mableton/) and [roof insurance claims help](/services/roof-insurance-claims/). We don't publish prices. Layers, decking, slope and the shingle you choose all change the number. Our [roof replacement cost guide](/blog/roof-replacement-cost-dallas-ga/) explains why, and you get a written figure after the inspection."
        }
      ],
      "faq": [
        {
          "q": "My 1960s ranch has board decking. Does it all have to be replaced?",
          "a": "Not necessarily. If the boards are sound and the gaps are tight enough for proper nailing, they can stay. If not, we recommend new sheathing, with photos first."
        },
        {
          "q": "Can you put shingles on my flat porch roof?",
          "a": "Only if it has at least a 2:12 slope. Flatter sections need a low-slope roofing material, and we'll quote that separately."
        },
        {
          "q": "Who issues the permit for my Mableton re-roof?",
          "a": "The City of Mableton inside city limits, and Cobb County outside them. We check your parcel."
        },
        {
          "q": "Do you tear off or go over?",
          "a": "We tear off to the deck every time."
        },
        {
          "q": "What does a new roof cost in Mableton?",
          "a": "We price it in writing after a free inspection."
        }
      ]
    },
    "lithia-springs": {
      "intro": "Many Lithia Springs houses are on their second or third roof, and a replacement here usually means undoing some history first: an extra layer of shingles, valleys worn down under decades of leaf fall, and chimney flashing that's been sealed over more than once. iRoofer Contractors, a family-owned crew from Dallas, GA in business since 2019, replaces roofs across Lithia Springs. We strip it to the deck, fix what we find, and handle the Douglas County permit. Call (470) 236-1410 or [request a free inspection](/contact/).",
      "sections": [
        {
          "h": "Roof replacement in Lithia Springs on older homes",
          "p": "Census estimates for 2020 to 2024 put the median Lithia Springs home at 1987 construction. Along Bankhead Highway, Lee Road and Thornton Road, a lot of houses are older than that. On roofs that age, the inspection usually turns up:",
          "blocks": [
            {
              "items": [
                "More than one layer. Re-covering instead of tearing off was common. We take every replacement down to the deck, and under the residential code, a roof that already has three layers has to come off anyway.",
                "Tired decking. Decades of small leaks soften the sheathing around valleys, chimneys and the eaves. We photograph the bare deck and show you any wood that needs replacing before we replace it.",
                "Old ventilation. Gable vents and a few box vents with little soffit intake. We balance intake and exhaust as part of the job."
              ]
            }
          ]
        },
        {
          "h": "Rebuilding valleys and chimneys under the trees",
          "p": "Heavy hardwood and pine cover around Sweetwater Creek means valleys fill with leaves and needles and stay damp. On a replacement, we line every valley with ice and water barrier before the shingles go on, and we rebuild chimney flashing with new step and counter-flashing instead of more sealant. Those two spots are where older roofs here fail first, so that's where a new roof should be strongest."
        },
        {
          "h": "Gutters and drainage come with the job",
          "p": "On a sloped, wooded lot, a new roof can still lead to a wet crawlspace if the gutters overflow or the downspouts empty against the foundation. During a replacement, we check gutter pitch, fascia condition behind the gutters, and where the downspouts drain. If the fascia has rotted, we replace it before new drip edge goes on. If the gutters need work, we'll include it in the scope or tell you it can wait. See [gutter repair and replacement](/gutter-repair-replacement-dallas-ga/)."
        },
        {
          "h": "Douglas County permitting",
          "p": "Lithia Springs is unincorporated, so permits and inspections run through Douglas County, not a city hall. If your house is near the Austell or Douglasville line, we check the parcel, because the jurisdiction may not match your mailing address. When a permit is needed, we pull it and keep the inspection paperwork with your job file."
        },
        {
          "h": "Replacing a roof on a rental",
          "p": "A little under half of Lithia Springs homes are owner-occupied. For owners who rent the house out, we send the full photo set of every slope and the deck, plus the written scope, so you can approve the replacement remotely. We coordinate access and the schedule with your tenant or property manager."
        },
        {
          "h": "How the job runs",
          "p": "Free inspection and written proposal → material choice → tear-off to the deck → decking photos and repairs → ice and water barrier in the valleys and at the eaves, underlayment over the rest → chimney, wall and vent flashing → shingles and ridge → magnetic sweep and haul-off → walkthrough and manufacturer warranty registration. We install Owens Corning shingles as an Owens Corning Contractor Rewards member."
        },
        {
          "h": "Storm damage and price",
          "p": "If a storm is behind the replacement, document it first: [storm damage roof repair in Lithia Springs](/storm-damage-roof-repair-lithia-springs/) and [roof insurance claims help](/services/roof-insurance-claims/). We don't publish prices. Layers, decking, pitch and the shingle you pick all change the number. See the [roof replacement cost guide](/blog/roof-replacement-cost-dallas-ga/)."
        }
      ],
      "faq": [
        {
          "q": "My roof has two layers. Can the new one go over them?",
          "a": "No. We tear off to the deck every time so the decking can be checked and repaired."
        },
        {
          "q": "Why do you check gutters during a roof replacement?",
          "a": "On wooded, sloped lots, overflowing gutters and badly placed downspouts send water against the foundation and rot the fascia. It's easiest to fix while the roof edge is open."
        },
        {
          "q": "Who issues the permit in Lithia Springs?",
          "a": "Douglas County. We confirm it for your parcel, especially near the Austell or Douglasville line."
        },
        {
          "q": "I'm a landlord. Can I approve the job remotely?",
          "a": "Yes. You get photos of every slope and the deck, plus a written scope."
        },
        {
          "q": "What does a roof replacement cost in Lithia Springs?",
          "a": "We price it in writing after a free inspection."
        }
      ]
    },
    "roswell": {
      "intro": "Replacing a roof in Roswell is mostly a planning job. The houses are tall, the pitches are steep, the lots can be tight, and some streets have review rules on what the new roof can look like. Get the plan right and the roofing goes smoothly. iRoofer Contractors is a family-owned crew from Dallas, GA, in business since 2019, and Roswell is on our regular north Fulton route. We put the staging plan, the exact shingle and the full scope in writing before anything is ordered. Call (470) 236-1410 or [request a free inspection](/contact/).",
      "sections": [
        {
          "h": "Roof replacement in Roswell on steep two-story homes",
          "p": "Many Roswell homes are two-story with pitches steeper than 8/12. On a roof like that, the crew works from roof jacks and staging instead of walking freely, and each section takes longer than it would on a ranch roof in Paulding County. We price that up front. It isn't a surprise on day one or a change order on day two.",
          "blocks": [
            "Steep roofs also shed water fast, which is good, but they put more load on the details: valleys carry a lot of water, and a two-story wall above a lower roof collects all the runoff from above. We rebuild valleys and step flashing at every roof-to-wall line, and we add kick-out flashing where it's missing, so the water ends up in the gutter and not behind the siding."
          ]
        },
        {
          "h": "Second and third roofs on late-1980s houses",
          "p": "Census estimates for 2020 to 2024 put Roswell's median home at 1989 construction. Many of those houses are on their second roof, and some are due for a third. That makes layer count the first thing we check. If a roof was re-covered once without a tear-off, there's more weight and more material to remove, and we quote that honestly. We take every replacement down to the deck regardless, because decking you can't see can't be inspected. Under the residential code, a roof that already has three layers must come off to the deck anyway."
        },
        {
          "h": "Planning around review and HOA rules",
          "p": "In the historic district around Canton Street and Mimosa Boulevard, exterior changes, roofing included, can fall under local review. We bring shingle boards to the inspection, tell you which options are realistic for a reviewed property, and put the exact product, profile and color in the written scope you'll need for that review.",
          "blocks": [
            "Outside the district, many Roswell neighborhoods have HOA rules on color and profile. We follow the same approach: the approved color goes in writing and the material order waits for your approval letter."
          ]
        },
        {
          "h": "Protecting the property on a tight lot",
          "p": "Tall roofs drop debris a long way. Before tear-off, we cover landscaping and the A/C unit below the drip edge, agree on where the dumpster goes so it won't block a shared driveway, and stage materials off the street when we can. Each day ends with a magnetic sweep of the yard and driveway, and on the last day we sweep again."
        },
        {
          "h": "How the job runs",
          "p": "Inspection and measuring, usually including drone photos of every plane → written proposal and staging plan → review or HOA approval if it applies → material delivery → tear-off to the deck → photos of any soft or damaged decking before we replace it → ice and water barrier in valleys and at the eaves, underlayment over the rest → flashing, vents and ventilation → shingles and ridge → cleanup → walkthrough with you and manufacturer warranty registration. We install Owens Corning shingles as an Owens Corning Contractor Rewards member. How long it takes depends on height, pitch, the number of roof planes and the weather. You get a realistic window at the estimate."
        },
        {
          "h": "Storm-driven replacements and price",
          "p": "If hail or wind is the reason you're replacing, get it documented before the old roof comes off. Start with [storm damage roof repair in Roswell](/storm-damage-roof-repair-roswell/) and [roof insurance claims help](/services/roof-insurance-claims/). We don't publish prices. Height, pitch, layers and decking all change the number. The [roof replacement cost guide](/blog/roof-replacement-cost-dallas-ga/) explains the factors, and you get a written figure after the inspection."
        }
      ],
      "faq": [
        {
          "q": "Why does a steep Roswell roof take longer to replace?",
          "a": "Crews work from roof jacks and staging on pitches above about 8/12, and every section takes more time and care. We build that into the quote and schedule."
        },
        {
          "q": "Can you replace a roof on a historic-district home?",
          "a": "Yes. We help you choose an option suited to a reviewed property and put the exact product and color in writing for the review before any material is ordered."
        },
        {
          "q": "My house has two layers of shingles. Can you go over them?",
          "a": "No. We tear off to the deck on every replacement so we can inspect and fix the decking."
        },
        {
          "q": "Will you protect my landscaping and A/C unit?",
          "a": "Yes. We cover what sits below the drip edge, plan the dumpster spot with you, and sweep for nails every day."
        },
        {
          "q": "What does a roof replacement cost in Roswell?",
          "a": "We price it in writing after a free inspection. Height and pitch matter more here than in most towns we serve."
        }
      ]
    },
    "alpharetta": {
      "intro": "Most Alpharetta roof replacements start with paperwork: the HOA's approved materials list, an architectural request, and a set of rules about where a dumpster can sit. The roofing comes after that, and it goes better when the paperwork is done right. iRoofer Contractors, a family-owned crew from Dallas, GA in business since 2019, replaces roofs across Alpharetta. We write the exact product and color into the scope, wait for your approval before ordering, and then build the roof right down to the flashing. Call (470) 236-1410 or [request a free inspection](/contact/).",
      "sections": [
        {
          "h": "A recent Alpharetta roof replacement",
          "p": "In 2026 we finished a full replacement on a two-story stucco home in Alpharetta. The finished job included new gray architectural-style shingles, new ridge and hip caps, and new white gutters and fascia trim along the roof edges. We photographed it from the ground and by drone when the work was done. [See the photos and scope](/projects/#alpharetta-roof-replacement)."
        },
        {
          "h": "Roof-to-wall details on stucco and siding homes",
          "p": "Many Alpharetta homes have stucco or siding walls rising above lower roof sections. Every place a roof meets one of those walls is a potential leak. Step flashing has to be woven in with the shingles. The wall cladding has to lap over it. And at the bottom of each run, a kick-out flashing has to send water into the gutter instead of behind the wall. Stucco is less forgiving than siding here, because water that gets behind it can stay hidden for a long time.",
          "blocks": [
            "On a replacement, we replace that metal instead of reusing it, and we take care not to damage the wall finish where the flashing meets it. If we find damage behind the wall that's beyond roofing work, we photograph it and tell you before going further."
          ]
        },
        {
          "h": "HOA approval before the material order",
          "p": "We put the manufacturer, product line and exact color in the written scope so your architectural request has real specifics in it. Most Alpharetta HOAs only accept requests from the owner of record, so you file it and we supply the details. The shingle order waits until you have approval. That avoids the most expensive mistake in a covenant neighborhood: a driveway full of shingles the HOA won't allow."
        },
        {
          "h": "Roofs from the 1990s building wave",
          "p": "Census estimates for 2020 to 2024 put Alpharetta's median home at 1996 construction. Many of those houses are on their second roof, and some are still on their first and showing it: granules in the gutters, curled edges on the south and west slopes, and skylights leaking at the curb. If a skylight is near the end of its life too, replacing or reflashing it during the re-roof is far simpler than doing it afterward. We'll point it out at the inspection."
        },
        {
          "h": "Replacement day in a covenant neighborhood",
          "p": "We agree on dumpster placement, delivery day and crew parking with you ahead of time, and we stay within any working-hour rules your HOA sets. On the day: tear-off to the deck → photos of any damaged decking before we replace it → ice and water barrier at the valleys and eaves, underlayment over the rest → new step, wall and kick-out flashing → balanced intake and exhaust ventilation → shingles, ridge and hip caps → gutters, if they're part of the scope → magnetic sweep of the yard, driveway and street → walkthrough and manufacturer warranty registration. We install Owens Corning shingles as an Owens Corning Contractor Rewards member."
        },
        {
          "h": "Insurance and price",
          "p": "If hail or wind started this, document it before replacing: [storm damage roof repair in Alpharetta](/storm-damage-roof-repair-alpharetta/) and [roof insurance claims help](/services/roof-insurance-claims/). We don't publish prices. Roofline complexity, valley footage, pitch, decking and the shingle you choose all affect the number. See the [roof replacement cost guide](/blog/roof-replacement-cost-dallas-ga/). We put the figure in writing after the inspection."
        }
      ],
      "faq": [
        {
          "q": "Will you file my HOA architectural request?",
          "a": "We prepare the product, color and scope details. Most HOAs require the homeowner to submit, so you file it, and we wait for approval before ordering."
        },
        {
          "q": "My house has stucco walls. Does that change the replacement?",
          "a": "It means more care at every roof-to-wall joint. We replace the step and kick-out flashing and protect the wall finish where the flashing meets it."
        },
        {
          "q": "Should I replace my skylights at the same time?",
          "a": "If they're near the end of their life, it's usually simpler during the re-roof. We'll tell you what we see at the inspection."
        },
        {
          "q": "Can you replace the gutters too?",
          "a": "Yes. On our recent Alpharetta job, the scope included new white gutters and fascia trim with the roof."
        },
        {
          "q": "What does a roof replacement cost in Alpharetta?",
          "a": "We price it in writing after a free inspection."
        }
      ]
    },
    "canton": {
      "intro": "A Canton roof has to handle more than the usual metro Atlanta summer. North Cherokee sits higher and sees more real winter weather, plus more of the hail that misses Atlanta. A replacement here is a chance to build for that instead of copying the builder-grade roof that came with the house. iRoofer Contractors is a family-owned crew from Dallas, GA, in business since 2019. We tear off to the deck, fix what's under it, and give you the scope in writing before anything is ordered. Call (470) 236-1410 or [request a free inspection](/contact/).",
      "sections": [
        {
          "h": "Roof replacement in Canton, built for the weather up here",
          "p": "The details that matter most in north Cherokee are at the edges and in the valleys. That's where ice and wind-driven rain get under a roof. On a Canton replacement we spend our time there:",
          "blocks": [
            {
              "items": [
                "Ice and water barrier along the eaves and in every valley, with synthetic underlayment over the rest of the deck",
                "Starter courses at the eaves and rakes so the first row seals down instead of lifting",
                "Shingles fastened to the manufacturer's instructions, with ridge and hip caps set for the wind that comes off the ridgelines",
                "New drip edge, step flashing and pipe boots instead of reusing tired metal and rubber"
              ]
            },
            "We install Owens Corning shingles as an Owens Corning Contractor Rewards member, and we register the manufacturer warranty in your name when the job is done."
          ]
        },
        {
          "h": "The first roofs on Canton's 2000s subdivisions",
          "p": "Census estimates for 2020 to 2024 put Canton's median home at 2005 construction. Many of those houses still have the roof the builder put on, and those roofs are reaching the age where repair or replace becomes a real question. When we inspect them, the same weak spot comes up again and again: ventilation built to the minimum. A ridge vent with soffits that are painted shut or blocked by insulation can't move air, and a hot, damp attic ages shingles from the underside.",
          "blocks": [
            "So every Canton replacement includes balanced attic ventilation, with enough intake at the soffits to match the exhaust at the ridge. It doesn't show from the street, but it does a lot to help a new roof last."
          ]
        },
        {
          "h": "When hail is the reason for the replacement",
          "p": "If a storm started this conversation, the order matters. Document first, then talk about replacement. We photograph every slope, mark test squares, and record the soft-metal dents that tie the damage to a date before anything comes off the roof. An insurance-funded replacement should still be built to the same standard as one you pay for yourself. Start with [storm and hail damage roof repair in Canton](/storm-damage-roof-repair-canton/) and [roof insurance claims help](/services/roof-insurance-claims/). We can meet your adjuster. Your policy decides what's covered."
        },
        {
          "h": "How a Canton replacement runs",
          "p": "Because Canton is a longer drive from our shop, we schedule the job as one block and tell you the dates in writing, so there's no guessing whether a crew is coming.",
          "blocks": [
            "Inspection and measuring, often by drone, then a written proposal. You pick the material. Then tear-off to the deck. We photograph the bare deck and show you any soft or damaged wood before we replace it. After that comes underlayment and ice barrier, flashing and vents, then shingles and ridge. We run a magnetic sweep of the yard and driveway, haul off the old roof, and walk the finished job with you. How long it takes depends on the roof's size, pitch, layers, decking and the weather. We'll give you a realistic schedule instead of a guess."
          ]
        },
        {
          "h": "Permits and neighborhood rules",
          "p": "Whether your house is inside Canton city limits or in unincorporated Cherokee County decides which office handles any permit. We check your parcel before we quote. Many Canton subdivisions also have an HOA with color or product rules. Send us the guidelines and we'll put the exact shingle and color in the written scope so your submittal is specific."
        },
        {
          "h": "What it costs",
          "p": "We don't publish prices. Size, pitch, layers, decking and the shingle you choose all change the number. Our [roof replacement cost guide](/blog/roof-replacement-cost-dallas-ga/) explains the factors, and you get a real figure in writing after the inspection."
        }
      ],
      "faq": [
        {
          "q": "Does Canton's weather change what goes on the roof?",
          "a": "Somewhat. We put more attention on ice and water protection at the eaves and valleys, starter courses, and properly fastened ridge and hip caps. We also balance attic ventilation on every job."
        },
        {
          "q": "My house was built in the 2000s. Is it time to replace?",
          "a": "Not automatically. Age tells us where to look. Granule loss, brittle or curling shingles on several slopes, and repeat leaks tell us what's actually going on. If a [roof repair in Canton](/service-areas/canton/#roof-repair) will hold, that's what we'll quote."
        },
        {
          "q": "Do you tear off or go over the old roof?",
          "a": "We tear off to the deck on every replacement, because you can't inspect decking you can't see."
        },
        {
          "q": "Who issues the permit for a Canton re-roof?",
          "a": "It depends on whether the parcel is in the City of Canton or unincorporated Cherokee County. We confirm it for your address."
        },
        {
          "q": "What does a new roof cost in Canton?",
          "a": "We price it in writing after a free inspection. The [cost guide](/blog/roof-replacement-cost-dallas-ga/) explains what drives the number."
        }
      ]
    }
  },
  "storm-damage-roof-repair": {
    "mableton": {
      "intro": "Storm damage in Mableton is usually partial: one slope, a hip, a dented vent, a few shingles in the yard. From the driveway it often looks like nothing happened, and that's exactly how this kind of damage ends up missing from a claim. iRoofer Contractors, a family-owned crew based in Dallas, GA since 2019, works Mableton as part of our regular west-metro service area. After a storm we inspect for free, tarp the roof if it's open, and photograph the damage with dates before anything is repaired. Call (470) 236-1410 or [book a free storm inspection](/contact/).",
      "sections": [
        {
          "h": "Storm damage roof repair in Mableton: what partial damage looks like",
          "p": "Mableton sits in the path of storms heading east across south Cobb toward the Chattahoochee, and they tend to take a bite out of a roof rather than strip it. More often we find:",
          "blocks": [
            {
              "items": [
                "Torn strips along a hip or ridge. Wind gets under an edge and tears pieces of shingle off, leaving underlayment exposed. It might be one hip and nowhere else.",
                "Creased tabs. A gust bends a shingle up and over, then drops it back in place. It looks normal, but the bond underneath has let go and the bend never fully recovers.",
                "Dented soft metal. Vents, gutters and downspouts with round hail dents that help tie roof damage to a specific storm.",
                "Limb strikes. Mature hardwoods along the creeks and older streets drop limbs that can crack decking."
              ]
            },
            "On a Mableton ranch we checked in August 2026, the roof still looked fairly new from the street. Up close, shingle strips had torn loose along a hip and in the open field, with underlayment showing. A roof check is how you find damage like that before the next hard rain does. [See the Mableton job photos](/projects/#mableton-roof-repair)."
          ]
        },
        {
          "h": "First steps if the roof is open",
          "blocks": [
            {
              "items": [
                "Keep people away from wet ceilings, light fixtures and outlets.",
                "Don't climb onto the roof. Torn and loosened shingles are slick.",
                "Catch the water, move what matters out of the drip line, and photograph everything with the date.",
                "Phone (470) 236-1410 and tell us it's actively leaking. You'll get a realistic arrival estimate, and we cover the opening once it's safe to climb."
              ],
              "ordered": true
            },
            "The tarp buys time. The permanent repair comes once the roof is dry enough to see everything that's damaged."
          ]
        },
        {
          "h": "The photo record",
          "p": "You get dated photos of each slope on a simple diagram, close-ups of torn and creased shingles and dented metal, attic photos when we can get in, and a plain written finding. We use a drone when walking the roof isn't safe or isn't useful. If there's no real storm damage, we say so. Our [Georgia hail damage roof checklist](/blog/georgia-hail-storm-roof-checklist/) covers what you can check from the ground first."
        },
        {
          "h": "Insurance: our part and yours",
          "p": "Our part is the record: photos, a written scope matched to them, and, if you'd like, a meeting with your adjuster at the house. We don't file claims or promise approvals. Your policy and your carrier decide coverage. When the evidence is too thin for a claim, you'll hear that from us, along with a straight price for fixing it. More: [roof insurance claims help](/services/roof-insurance-claims/)."
        },
        {
          "h": "City of Mableton or Cobb County?",
          "p": "Mableton is a young city, and its own permit office has only been running since March 2025. A Mableton mailing address doesn't tell you which side of the city line your house is on, and plenty of parcels still belong to Cobb County. Shingle and flashing fixes rarely need a permit. When a limb breaks rafters or decking, though, the repair becomes structural, and we look up your parcel and file with whichever office actually has it."
        },
        {
          "h": "Repair or replace after the storm",
          "p": "Damage limited to a hip or a slope usually means a [roof repair in Mableton](/service-areas/mableton/#roof-repair). Damage across the whole roof, or an older roof that was already near the end, usually leads to [roof replacement in Mableton](/roof-replacement-mableton/). We'll show you the photos and let you decide."
        }
      ],
      "faq": [
        {
          "q": "Only a few shingles blew off. Is it worth an inspection?",
          "a": "Yes. Where a few shingles tore loose, others nearby are often creased or unsealed. A free inspection finds them before they leak."
        },
        {
          "q": "Do you tarp roofs in Mableton?",
          "a": "Yes. Tell us water is coming in when you call, and we'll be honest about when we can get there."
        },
        {
          "q": "Who permits a storm repair at my Mableton address?",
          "a": "Inside city limits, the City of Mableton. Outside them, Cobb County. We check your parcel."
        },
        {
          "q": "Will you meet my insurance adjuster?",
          "a": "Yes, if you'd like us there. Your carrier decides coverage. We don't guarantee approval."
        },
        {
          "q": "What's a creased shingle?",
          "a": "One that wind bent back and let fall into place. You can usually spot the line across the tab up close, and adjusters treat it as strong wind evidence."
        }
      ]
    },
    "lithia-springs": {
      "intro": "In Lithia Springs, the storm call that can't wait usually involves a tree. The hardwoods and pines around Sweetwater Creek State Park and Mount Vernon Road make the neighborhoods what they are, and in a hard storm they're also what comes through the roof. iRoofer Contractors, a family-owned crew based in Dallas, GA since 2019, works Lithia Springs as a straight run from our shop. We tarp an open roof, document the damage before it's covered, and handle the Douglas County permit if the repair turns structural. Call (470) 236-1410 or [book a free storm inspection](/contact/).",
      "sections": [
        {
          "h": "Limb strikes: what to do first",
          "p": "A limb strike isn't like wind or hail damage. It's concentrated and often structural. That can mean cracked decking or a broken rafter, not just missing shingles.",
          "blocks": [
            {
              "items": [
                "Get everyone out of the room under the strike, and stay away from sagging ceilings and wet fixtures.",
                "Don't go on the roof, and don't try to pull the limb off yourself. It may be holding broken framing in place.",
                "Photograph the limb, the roof and the inside from every angle you safely can. Note the date and time.",
                "Call (470) 236-1410 and tell us the roof is open. We'll give you an honest window, then tarp and photograph the opening before it's covered so your claim has a clear record."
              ],
              "ordered": true
            },
            "If the tree itself still needs removing, a tree service usually has to come first. We'll coordinate the order with you so the roof isn't left open longer than necessary."
          ]
        },
        {
          "h": "Wind and hail along the I-20 corridor",
          "p": "Spring and summer storms that build west of Atlanta often follow I-20 straight through Douglas County. Not every storm brings a limb down, but the same storm can still damage a roof:",
          "blocks": [
            {
              "items": [
                "Straight-line wind lifts tabs and ridge caps and breaks the seal strips. The shingles often lie back down looking normal.",
                "Hail bruises shingles and dents vents, gutters and downspouts. The metal dents help tie roof damage to a specific storm.",
                "Debris like small branches and pine cones scuffs and punctures shingles in valleys and along the eaves."
              ]
            },
            "Some of this shows right away. Some shows up as a leak weeks later. A free inspection after a named storm gives you a dated record either way."
          ]
        },
        {
          "h": "Older roofs and the wear-versus-storm question",
          "p": "Census estimates for 2020 to 2024 put the median Lithia Springs home at 1987 construction. On an older roof, an insurer may look harder at whether damage came from the storm or from age. Good documentation matters even more here. We photograph each slope with dates, mark the storm evidence, like creased tabs, fresh bruises and dented metal, separately from normal wear, and give you a plain finding. If what we see is mostly age, we'll tell you that too."
        },
        {
          "h": "For rental owners",
          "p": "A little under half of Lithia Springs homes are owner-occupied. If you own a rental and live elsewhere, we send the full photo set and written scope so you can approve the tarp, the claim documentation and the repair without making the drive. Tell us who should get the report and who can let us into the attic."
        },
        {
          "h": "The claim and the permit",
          "p": "We document, write a scope an adjuster can check, and can meet the adjuster on site. We don't file claims or guarantee approvals, because your policy decides coverage. More: [roof insurance claims help](/services/roof-insurance-claims/).",
          "blocks": [
            "Lithia Springs isn't an incorporated city, so permits run through Douglas County. Routine shingle repair usually doesn't need one. Replacing broken decking or rafters after a limb strike may. We confirm the jurisdiction for your parcel, especially near the Austell or Douglasville line, and pull the permit when it's required."
          ]
        },
        {
          "h": "Repair or replace",
          "p": "A single limb strike on a sound roof usually means a structural fix plus a [roof repair in Lithia Springs](/service-areas/lithia-springs/#roof-repair). Widespread storm damage on an older roof often leads to [roof replacement in Lithia Springs](/roof-replacement-lithia-springs/). You'll have photos to decide with."
        }
      ],
      "faq": [
        {
          "q": "A limb is lying on my roof. Should I pull it off?",
          "a": "No. It may be holding broken framing in place. Stay off the roof, take photos, and call us. A tree service may need to remove it first."
        },
        {
          "q": "Is my older roof still worth a storm inspection?",
          "a": "Yes. We separate storm damage from normal wear in the photos so you know what you're dealing with before you file."
        },
        {
          "q": "I own a rental in Lithia Springs. Can you work without me there?",
          "a": "Yes. We send the photos and the written scope to you and coordinate access with your tenant or property manager."
        },
        {
          "q": "Who issues storm repair permits in Lithia Springs?",
          "a": "Douglas County, because Lithia Springs is unincorporated. We confirm it for your parcel."
        },
        {
          "q": "Will you meet my adjuster?",
          "a": "Yes, if you want us there. Your carrier decides coverage."
        }
      ]
    },
    "roswell": {
      "intro": "After a storm in Roswell, the roof most likely to be damaged is also the hardest to check: a steep two-story elevation, wet, with dormers and a bonus-room tie-in. That's not a roof anyone should climb on a guess. iRoofer Contractors, a family-owned crew based in Dallas, GA since 2019, works Roswell on a regular route through north Fulton. We look at the roof first, often by drone, then document the damage, tarp it if it's open, and tell you plainly whether you have a claim. Call (470) 236-1410 or [book a free storm inspection](/contact/).",
      "sections": [
        {
          "h": "Why we fly first on Roswell roofs",
          "p": "A large share of Roswell homes have pitches steeper than 8/12, and many are tall colonials from the mid-1980s on. Right after a storm, those slopes are slick, and loosened shingles can slide underfoot. A drone lets us photograph every plane, ridge and valley without adding foot traffic to a roof that's already damaged. When it's safe to go up, we set roof jacks and get close to the details a camera can't judge, like whether a creased tab will still lie flat or whether flashing has pulled away from a wall."
        },
        {
          "h": "What north Fulton storms do to homes here",
          "p": "Hard spring and summer cells usually reach Roswell from the northwest. On local homes, the damage tends to fall into four patterns:",
          "blocks": [
            {
              "items": [
                "Wind on tall elevations. Rakes and ridges on two-story roofs catch the most wind. Tabs lift, crease and lie back down, so the roof looks fine from the yard.",
                "Wind-driven rain at tie-ins. Where a bonus room or addition meets a taller wall, rain driven sideways gets behind step flashing that was caulked rather than lapped.",
                "Hail. Bruised shingles on the slopes facing the storm, plus round dents in vents, gutter aprons and downspouts.",
                "Falling limbs. Mature hardwoods in older neighborhoods and along the creeks drop limbs that crack decking, not just shingles."
              ]
            }
          ]
        },
        {
          "h": "Roof insurance claims in Roswell: what we do, and what we don't",
          "p": "We don't file claims, negotiate settlements, or act as public adjusters, and we don't promise approval. Your carrier decides coverage under your policy. Here's what we do:",
          "blocks": [
            {
              "items": [
                "Document. Dated photos of every slope on a roof diagram, marked test squares, soft-metal dent photos, and attic photos when we can get in.",
                "Scope. A written scope of work an adjuster can check against the same evidence.",
                "Meet the adjuster. If you want us there, we walk the roof or review the drone set with your adjuster so the scope gets settled with photos in hand.",
                "Say so when there's no claim. If the damage won't support a claim, we tell you and quote the repair directly. That keeps you from spending a deductible on a claim that will likely be denied."
              ],
              "ordered": true
            },
            "More detail: [roof insurance claims help](/services/roof-insurance-claims/) and our [Georgia hail damage roof checklist](/blog/georgia-hail-storm-roof-checklist/)."
          ]
        },
        {
          "h": "Historic district and HOA homes after a storm",
          "p": "If your house is in the historic district around Canton Street and Mimosa Boulevard, what goes back on the roof may be subject to local review, even when it's storm damage. We note the existing shingle, color and profile in the storm report, so the repair scope and any review request start from the same record. In HOA neighborhoods, we put the approved color in writing before anything is ordered.",
          "blocks": [
            "Matching matters too. A storm-damaged slope on an older roof may need shingles that are no longer made in the same color. We photograph close-ups for matching and tell you honestly whether a repair will blend."
          ]
        },
        {
          "h": "Temporary protection on a two-story roof",
          "p": "If the roof is open, tell us when you call. Tarping a steep, tall roof takes staging and the right anchoring, so we'll give you an honest window rather than promise a time we can't keep. Until we get there, keep people away from wet ceilings and fixtures, catch what you can, and take photos."
        },
        {
          "h": "After the storm: repair or replace",
          "p": "Localized damage, like a few slopes of lifted tabs or one limb strike, usually means a targeted [roof repair in Roswell](/service-areas/roswell/#roof-repair). Widespread hail on a roof that was already near its end usually means a conversation about [roof replacement in Roswell](/roof-replacement-roswell/). You'll have the photos to decide."
        }
      ],
      "faq": [
        {
          "q": "Can you inspect my steep Roswell roof right after a storm?",
          "a": "Yes. We often start with a drone so nobody has to walk a wet, steep roof, then go up with roof jacks when it's safe."
        },
        {
          "q": "Will you help with my roof insurance claim?",
          "a": "We document the damage, write the scope and can meet your adjuster. We don't file the claim or guarantee approval. Your carrier decides coverage."
        },
        {
          "q": "My house is in the Canton Street historic district. Does that change a storm repair?",
          "a": "It can. Review may apply to what goes back on the roof. We document the existing roof in detail and check the requirements for your address."
        },
        {
          "q": "A crew knocked on my door after the storm. Should I sign?",
          "a": "Get a dated photo report from a local company first, and read any agreement carefully before signing, especially one that commits you to a contractor before the claim is decided."
        },
        {
          "q": "Is the storm inspection free?",
          "a": "Yes, with photos either way, and no obligation."
        }
      ]
    },
    "alpharetta": {
      "intro": "Alpharetta roofs give storm damage plenty of places to hide: several gables, dormers, a bonus room, skylights, and a lot of valley footage. After wind or hail, the question isn't just whether the roof was hit. It's where, how badly, and whether a repair can still match a roof your HOA has to approve. iRoofer Contractors, a family-owned crew based in Dallas, GA since 2019, serves Alpharetta as part of our north Fulton route. We inspect for free, document every plane, and tell you plainly whether the damage supports a claim. Call (470) 236-1410 or [book a free storm inspection](/contact/).",
      "sections": [
        {
          "h": "Storm damage on complex Alpharetta rooflines",
          "p": "A simple gable roof has two slopes to check. A typical Alpharetta two-story might have a dozen planes, plus the valleys and wall lines between them. Hail and wind don't hit them evenly. Slopes facing the storm take the hits, while sheltered planes can look untouched. That's why we photograph every plane, not just the front, and plot each photo on a roof diagram so you and your adjuster can see exactly where the damage is.",
          "blocks": [
            "We fly a drone over the whole roof, then get up close where it's safe. On a recent Alpharetta replacement, a top-down drone photo showed every roof plane and pipe in one frame. That's the kind of view that keeps a complicated roof from being under-documented. [See the Alpharetta project photos](/projects/#alpharetta-roof-replacement)."
          ]
        },
        {
          "h": "What the storm report includes",
          "blocks": [
            {
              "items": [
                "Dated photos of every plane, marked on a roof diagram",
                "Soft-metal checks: dents in vents, gutter aprons, downspouts and skylight frames that tie damage to a storm",
                "Creased or lifted tabs along rakes, ridges and hips",
                "Valley and skylight close-ups, where wind-driven rain gets in on busy rooflines",
                "Attic or bonus-room photos when we can get in",
                "A plain finding: storm damage worth a claim, damage that's cheaper to repair directly, or nothing storm-related"
              ]
            }
          ]
        },
        {
          "h": "Partial damage and the matching problem",
          "p": "North Fulton storms often damage a few slopes and leave the rest of the roof fine. On a roof from the 1990s or 2000s, the original shingle color may not be made anymore. A patch can show from the street, and in a covenant neighborhood, that can become an HOA problem as well as a looks problem. We photograph close-ups for color matching and tell you honestly whether a repair will blend. Your policy and your carrier decide how a mismatch is handled. We document it so the question gets asked."
        },
        {
          "h": "HOA rules still apply after a storm",
          "p": "A storm doesn't suspend your neighborhood's covenants. If the damage leads to replacement, most Alpharetta HOAs will still want an architectural request with the manufacturer, product line and color. We put those specifics in the written scope and hold the material order until you have approval. That keeps an insurance-funded job from stalling with a dumpster in the driveway."
        },
        {
          "h": "The claim and the adjuster",
          "p": "We don't file claims or promise approvals. We write a scope an adjuster can verify from the same photos, and if you want us there, we meet the adjuster on site. If the evidence won't support a claim, we say so and quote the repair, so you're not spending a deductible on a claim that will likely be denied. More: [roof insurance claims help](/services/roof-insurance-claims/)."
        },
        {
          "h": "Leaks that start after the storm",
          "p": "Some storm damage doesn't drip until weeks later, when a lifted tab or a dented skylight flashing finally lets a hard rain through. If a new stain shows up after a storm season, call before you assume it's age. We'll document what we find so you can decide what to do next."
        },
        {
          "h": "Repair or replace",
          "p": "A few damaged planes usually mean a targeted [roof repair in Alpharetta](/service-areas/alpharetta/#roof-repair). Widespread hail on an aging roof usually leads to [roof replacement in Alpharetta](/roof-replacement-alpharetta/). Either way, you'll have the photos and a written scope to decide with."
        }
      ],
      "faq": [
        {
          "q": "Only one side of my roof looks damaged. Is that normal?",
          "a": "Yes. Slopes facing the storm take most of the hail and wind. We check and photograph every plane so the sheltered sides are documented too."
        },
        {
          "q": "Can a repair match my existing shingles?",
          "a": "Sometimes. Older colors are often discontinued. We photograph for matching and tell you honestly before any work starts."
        },
        {
          "q": "Do I still need HOA approval if insurance is paying?",
          "a": "Usually, yes. We prepare the product and color details for your submittal and wait for approval before ordering."
        },
        {
          "q": "Will you meet my adjuster?",
          "a": "Yes, if you want us there. We don't guarantee approval. Your carrier decides coverage."
        },
        {
          "q": "I found a new leak a few weeks after a storm. Could it be storm-related?",
          "a": "It could be. Book an inspection and we'll document the cause with photos either way."
        }
      ]
    },
    "canton": {
      "intro": "Most storm calls we get from Canton are about hail, and most hail damage can't be seen from the driveway. A bruised shingle still sheds water this spring. It may not in a few years. iRoofer Contractors is a family-owned crew based in Dallas, GA since 2019, and Canton and north Cherokee County are part of our regular service area. After a storm we inspect for free, tarp a roof that's open, and document what we find with dated photos before anyone talks about a claim. Call (470) 236-1410 or [book a free roof inspection](/contact/).",
      "sections": [
        {
          "h": "Storm damage roof repair in Canton starts with the evidence",
          "p": "Hail rarely punches a hole in an asphalt shingle. It fractures the mat underneath and knocks the granules off in a round spot, and that spot ages faster than the shingle around it. You can usually feel a bruise more easily than you can see one.",
          "blocks": [
            "An adjuster wants more than a bruise, though. They want proof that hail actually fell at your address. So before we judge a single shingle, we check the metal that dents easily: gutters and their aprons, downspouts, the caps on roof vents, and flashing. Round dents there tie the roof damage to a real storm and give a rough idea of the hail size. We also look at which slopes took the hits, because hail damage is usually heaviest on the sides facing the storm."
          ]
        },
        {
          "h": "If water is coming in right now",
          "blocks": [
            {
              "items": [
                "Move people and valuables away from any sagging or dripping ceiling, and keep clear of wet light fixtures.",
                "Stay off the roof. Wet, storm-loosened shingles are how people get hurt.",
                "Catch the water and take photos inside and out. Write down the date and time of the storm.",
                "Call (470) 236-1410 and say the roof is open. From our Dallas shop, Canton is one of our longer trips, so we'll tell you realistically when a crew can arrive, and the tarp goes on once it's safe to climb."
              ],
              "ordered": true
            },
            "Think of a tarp as a raincoat for the house, not a fix. We fasten it so it holds through the next blow without punching new holes in good decking, then come back for the permanent work once the roof is dry."
          ]
        },
        {
          "h": "Newer roofs hide hail damage too",
          "p": "Census estimates for 2020 to 2024 put Canton's median home at 2005 construction. That makes it one of the youngest housing markets we serve. A lot of owners here assume a roof that young came through fine because nothing is dripping. A shingle with a cracked mat keeps losing its protective granules, and when it finally lets water through, nobody connects the drip to a storm from two seasons ago. If a hail storm crossed your street and your roof hasn't been looked at, a free inspection gives you a dated record either way."
        },
        {
          "h": "Drone inspections and the photo report",
          "p": "On steep roofs, wet roofs, or roofs where a walk would do more harm than good, we fly a drone over every slope. When walking is safe, we get up close. Either way you get the same report:",
          "blocks": [
            {
              "items": [
                "A diagram of your roof with every photo pinned to the slope it came from, each one dated",
                "Marked test squares showing hail hits per area",
                "Close-ups of dented soft metal, creased tabs and lifted ridge or hip caps",
                "Pictures from the attic, if there's access, of any wet wood, staining or pinholes of light",
                "Our honest conclusion in one line: repair, replace, or no storm damage worth claiming"
              ]
            },
            "Want to look before you call? The [Georgia hail damage roof checklist](/blog/georgia-hail-storm-roof-checklist/) walks through what's safe to look at from your yard."
          ]
        },
        {
          "h": "The claim, the adjuster, and the crews that follow storms",
          "p": "Filing the claim is yours to do, and whether it's paid is up to your carrier under the policy you bought. We can't promise an outcome. Our job is evidence. We give you a written scope tied to the photos, item by item, and if you ask us to, we'll be on site when the adjuster comes out and point to each marked test square ourselves. When the evidence isn't there, we tell you, and we price the repair directly so you're not spending a deductible on a claim that won't hold. How we fit into the claim process: [roof insurance claims help](/services/roof-insurance-claims/).",
          "blocks": [
            "After a big hail day in Cherokee County, out-of-town crews tend to knock on doors within days. Ask anyone at the door for their street address and a dated photo report of your own roof. And don't sign an agreement that locks you to their company before your insurer has even looked at the damage."
          ]
        },
        {
          "h": "City of Canton or Cherokee County: who permits the repair",
          "p": "Whether a storm repair needs a permit, and who issues it, depends on whether your parcel is inside Canton city limits or in unincorporated Cherokee County. A Canton mailing address doesn't settle it. We check your parcel before we schedule permanent work. If the repair turns structural, such as replacing sheathing or rafters, we pull the permit with the right office and give you the inspection sign-off."
        },
        {
          "h": "Repair or replace after a Canton hail storm",
          "p": "If the damage is confined to a slope or two and the shingles can still be matched, a targeted [roof repair in Canton](/service-areas/canton/#roof-repair) is usually the right call. If the test squares come back heavy on every side of the house, or an older roof just took one storm too many, the conversation turns to [roof replacement in Canton](/roof-replacement-canton/), and the photo set is what you decide on. Either way, it's your decision."
        }
      ],
      "faq": [
        {
          "q": "My Canton roof isn't leaking. Is a hail inspection still worth it?",
          "a": "Yes, and it's free. Hail damage on a shingle roof is usually a bruise, not a hole, so the leak can come years later. A dated inspection now gives you a record even if you decide not to file."
        },
        {
          "q": "Should I call my insurance company or a roofer first?",
          "a": "Many homeowners start with a free inspection so they know whether there's real damage before they file. If water is coming in, protect the house first. Your policy may require you to take reasonable steps to prevent further damage."
        },
        {
          "q": "Can you tarp a roof in Canton?",
          "a": "Yes. Tell us water is entering when you call. Canton is a longer drive from our Dallas shop, so we'll be honest about when we can get there."
        },
        {
          "q": "Who permits storm repairs at a Canton address?",
          "a": "It depends on whether the parcel is inside Canton city limits or in unincorporated Cherokee County. We confirm it for your address and handle the permit when the work requires one."
        },
        {
          "q": "Will someone walk on my roof, or do you fly a drone?",
          "a": "Both, depending on the roof. Right after a storm, a steep or soaked roof gets the drone first. When footing is safe, we go up and mark test squares by hand."
        },
        {
          "q": "Can you guarantee my claim gets approved?",
          "a": "No, and be wary of anyone who says they can. We document the damage and can meet your adjuster. Your carrier decides coverage under your policy."
        }
      ]
    }
  }
};
