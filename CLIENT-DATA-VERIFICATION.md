# Client data — what we need confirmed

**Phase 3, September 2026.** Product sheets were supplied for six developments.
This is what came of them: what is now on the site, what is not, and what we
need from you before more of it can be.

The machine-readable version lives in
[`frontend/src/data/clientData.js`](frontend/src/data/clientData.js) — that file
holds every sheet verbatim, with a verification status on each field. Nothing in
it reaches the website except where this document says so.

---

## The short version

Of everything supplied, **one field is now published**: example plot dimensions,
for three of the six layouts. Everything else is either already on the site, in
conflict with what is on the site, or commercially live and therefore quoted by a
person rather than printed on a page.

That is not caution for its own sake. Two of the conflicts below are the kind
that end up in a sale deed.

---

## 1. Conflicts we need you to settle

These are cases where your sheet and your own project page say different things.
We have **not** picked a winner. The site keeps publishing the figure from the
project page, because that is the one that was already public — not because we
think it is the right one.

### High — please look at these first

| Layout | Field | Site says | Your sheet says |
|---|---|---|---|
| **Bhadradri** | Unit count **and type** | 50 **Houses** | 54 **plots** |
| **Vrindhavan** | Survey numbers | S.No. 83p & 84p Gunupuru, S.No. 1p Denkada | 144/1, 2P, 3, 4, 8, 9, 10P & 11 |
| **Alakananda Highway City** | Survey numbers | 91/3, 93/2A, 93/2B **and the whole 20/1A1–20/4B2 series** | 91-3, 93-1, 93-2-A, 93-2-B, 91-3 |
| **Sri Sai Township** | What it *is* | A resale listing | Your own development, L.P. 45/2012, 91 plots, 3 vacant |

- **Bhadradri** differs in the number *and* the product. Houses and plots price,
  finance and approve differently, so this cannot be treated as a count
  correction. We have not converted "houses" into "plots".
- **Vrindhavan's** two survey schedules are not variants of each other. One of
  them describes different land.
- **Highway City's** sheet adds 93/1, drops the entire 20/x series and lists 91-3
  twice — it reads like a partial extract, but we cannot assume that.
- **Sri Sai Township** is currently published as a resale listing showing only a
  name and a locality. Your sheet describes a company development with an
  approval number. We have not created a project page for it: doing so would put
  a new public page and a new search-indexed URL live off sales notes, for a
  layout that is either nearly sold out or is genuinely a resale.

### Medium

| Layout | Field | Site says | Your sheet says |
|---|---|---|---|
| Alakananda Highway City | Total extent | 11 Acres | 10.61 Acres |
| Vrindhavan | Total extent | 2.5 Acres | 2.7581 Acres |
| AERO Connect | Total extent | 3 Acres | 2.5 Acres |
| Vrindhavan | Plot-size range | 167 – 400 Sq. Yds | 150 – 406 Sq. Yds |
| Alakananda Highway City | Smallest plot | 150 Sq. Yds | 167 Sq. Yds & above |

On AERO Connect your figure is actually closer to your own survey block (2.4700
acres) than the published headline is — but the two measure different things
elsewhere in this data, so we have left it alone.

**Consequence:** where an extent is disputed, we removed it from that project's
meta description. A search result is the last place to repeat a number that is
under question.

### Low

| Layout | Field | Site says | Your sheet says |
|---|---|---|---|
| Alakananda Highway City | Locality spelling | Tallapalem | Thallapalem |
| Royal Resorts, Bhadradri, AERO Connect | AP RERA | "VMRDA & AP RERA approved" | "VMRDA, Approved" — RERA not mentioned |

The RERA omission is on three sheets. An omission on a sales sheet is weaker
evidence than a statement on your own project page, so we have **not** downgraded
those pages. But if the RERA approval does not exist for those three, tell us and
we will take it off.

---

## 2. What we need from you

| # | What | Why it is blocked |
|---|---|---|
| 1 | **AP RERA registration numbers** | Four layouts are published as AP RERA approved and no source anywhere gives a number. We will not invent one, so the pages say "AP RERA approved" without a reference anyone can check. |
| 2 | **Sanctioned layout / approval documents** | The site reproduces approval wording it has never seen a document for. The VIEW DOCUMENT button is already built and waiting on each project page. |
| 3 | **Bhadradri — houses or plots, and how many** | Blocks the card, the page, the FAQ and the structured data. |
| 4 | **Vrindhavan — which survey schedule is right** | Blocks publishing a land schedule anyone can rely on. |
| 5 | **Highway City — full survey schedule and extent** | Blocks correcting both. |
| 6 | **Does "vacant" mean "available for sale"?** | You gave 96 of 179 (Highway City), 14 of 36 (Vrindhavan), 3 of 91 (Sri Sai Township). Recorded, published nowhere. |
| 7 | **Current government / card values** | Supplied for six layouts (₹2,500 – ₹10,000). These move, and a stale one misleads a buyer at the exact moment they are working out cost. |
| 8 | **Booking amounts — may we publish them?** | ₹2–3 lakhs across the sheets. A published booking amount reads as a commitment. |
| 9 | **Loan-provider wording** | LIC, SBI, ICICI, Axis, Tata Capital and "Parimala Bank" are named, with "up to ₹30 lakhs on your CIBIL" for one layout. Naming a lender implies a tie-up and a maximum implies an assurance — that needs the lender's agreement, not just ours. |
| 10 | **Sri Sai Township — project or resale listing?** | Decides whether it gets a page at all. |
| 11 | **Current pricing** | Not supplied and deliberately not published; the site quotes live. Listed so it is a decision, not an oversight. |
| 12 | **Photography, master plans, brochures, videos** | Still awaited for every layout including Sri Lakshmi Narasimha Nagar. Specs are in [`frontend/public/images/README.md`](frontend/public/images/README.md). |
| 13 | **Verified customer testimonials** | The section is built and renders nothing until real, consented quotes exist. |

---

## 3. What is now published from your sheets

**Example plot dimensions**, on three project pages, worded as examples:

| Layout | Published | Why it was safe |
|---|---|---|
| Royal Resorts | 30 × 50 ft · 167 Sq. Yds | 167 is exactly the floor of the published 167–655 range |
| Bhadradri | 30 × 40 ft · 133 Sq. Yds | 133 is the floor of the published 133–167 range |
| AERO Connect | 36 × 70 ft · 280 Sq. Yds | 280 sits inside the published 169–460 range |

Each renders under the heading **"Plot sizes include"**, followed by *"Other sizes
are also available"*, the layout's full published range, and an invitation to ask
about specific plot numbers. Your "Another sizes also" is preserved — no single
example is presented as the size of every plot.

**Not published for Highway City or Vrindhavan**, because their example sizes
contradict their own published ranges (see Medium conflicts above). Showing both
would print two different answers to the same question on one page.

---

## 4. What is deliberately not published

- Government / card values
- Booking amounts
- Registration-cost wording
- Vacant plot counts
- Named loan providers, "on CIBIL", and the ₹30 lakh maximum
- Facings

Facings need a word of explanation: your sheets list fewer facings for Bhadradri
(South, East, North) and AERO Connect (South, North) than those layouts were
built with. A layout's facings do not shrink — the plots that are left do. So we
read this as availability, and availability is quoted live, not printed.

**None of this is in the website's code either.** It is held in a file the app
does not import, and the build now fails if any of it appears in the shipped
JavaScript — because "not published" has to mean "not in the payload", not just
"not on the page".

---

## 5. One thing to be aware of

Provenance notes on the project data — the short explanations of where a figure
came from — are written as code comments, which are stripped at build. Two older
notes predating this phase are stored as data instead, so they do appear in the
site's JavaScript. They are provenance, not claims, and neither contains
commercial information. We have left them alone this phase because they sit on
Sri Lakshmi Narasimha Nagar, which was frozen. Worth tidying next time that file
is open.
