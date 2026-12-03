# ShadowTrace — Module 2 Contribution

**Student:** Md. Ashif Mridha  
**Student ID:** 232-35-270  
**Course:** SE331 · **Lab:** C2 · **Semester:** Fall 2026 · **Group:** 05

## Assigned contribution
**Module 2: Calculate Exposure Severity Score**

### Included file
- `backend/utils/riskEngine.js` — calculates a 0–100 exposure score, maps the score to a risk level, and returns risk factors. The file also exports `buildRecommendations`; the assigned contribution being submitted here is the exposure severity/risk calculation.

## How the score is calculated
1. Collect unique exposed data types from the matching records.
2. Add data-type weights, capped at 45.
3. Add the highest record-severity weight.
4. Add a matching-record volume score, capped at 17.
5. Cap the final score at 100 and assign Low, Medium, High, or Critical.

If there are no matching records, the function returns score `0` and level `No known match`.

## Scope boundary
This package contains only the code assigned to Ashif for Module 2. Adding monitored accounts, matching dataset records, recommendation presentation, and other monitoring features belong to the integrated application/team modules and are not claimed here.

## GitHub
Upload the contents of this folder while preserving the `backend/utils/` path. Suggested commit message:

`Add Md Ashif Mridha Module 2 exposure severity score`
