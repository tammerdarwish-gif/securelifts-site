# Manual Business Data Review

Date: 2026-08-23

Work Order 01 address confirmation restored for release: 2026-12-29 (owner-supplied work order dated 2026-11-03; initial local implementation 2026-12-22).

## Canonical code identity

- Public name: SecureLifts
- Legal entity: AAA Garage Door Inc.
- Display relationship: AAA Garage Door Inc. DBA SecureLifts
- Website: https://securelifts.com
- Primary phone: (866) 828-1818 / +1-866-828-1818
- Primary email: info@securelifts.com
- Service area: South Florida; Miami-Dade, Broward and Palm Beach counties
- Miami hours: Monday–Friday 8:00 AM–5:00 PM; Saturday 9:00 AM–4:00 PM; Sunday closed
- BBB description: BBB A+ Rated; do not describe SecureLifts as BBB Accredited

These values are centralized in `lib/siteIdentity.ts`.

## Confirmed primary location

Management confirmed on 2026-08-24 that `8570 NW 70th St., Miami, FL 33166` is staffed by SecureLifts, has permanent SecureLifts signage and receives customers during published business hours. It is now the website's canonical storefront address and is emitted in the business schema.

Management confirmed the published hours on 2026-08-24. These hours are centralized in `lib/siteIdentity.ts`, displayed on the contact page and emitted through `OpeningHoursSpecification` in the business schema.

Management confirmed on 2026-08-24 that the correct website claim is `BBB A+ Rated`. The live BBB profile shows an A+ rating and explicitly states that SecureLifts is not BBB Accredited. Website components must not use the BBB Accredited label or accreditation seal.

## Confirmed second operating location

The owner-supplied Work Order 01 confirms `5000 Lake Worth Road, Unit 505, Greenacres, FL 33463` as the second physical operating location and explicitly authorizes listing it on the website. This supersedes the earlier hold on displaying the Greenacres address. Both physical locations share the typed location collection in `lib/siteIdentity.ts`; `primaryLocation` remains an alias for Miami for existing consumers.

Greenacres-specific hours, customer visiting arrangements, staffing/signage details, coordinates and Google Business Profile links are not supplied by this work order. Do not copy Miami's hours or staffed-storefront claim to Greenacres. Listing the confirmed address is not a claim that a separate Google profile has been verified.

The approved service corridor is Jupiter through Homestead across Miami-Dade, Broward and Palm Beach counties. Broward is a service market, not a third physical office. Website implementation and deployment status are recorded separately in `docs/securelifts-growth-progress.md`.

## Conflicts reported outside current source code

Historical combinations involving 7501 NW 52nd St., 7516 NW 54th St., 8461 Lake Worth Rd. and several older telephone numbers still require account-level correction across BBB, Chamber, Bing Places, Apple Business Connect, social/manufacturer listings and data aggregators. Best Pick and Google currently use the confirmed 8570 NW 70th St. location, though external telephone numbers still require review.

## Required management confirmations

- Whether legacy/tracking telephone numbers remain operational and where they are intentionally used.
- Verified license number, hours, warranties, affiliations, dealer status, review counts and other proof before publication.

Do not create fake branches, virtual-office listings or unstaffed profiles.
