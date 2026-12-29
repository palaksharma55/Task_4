# Task 4: Test Accessibility and Deploy

Test demo of a fictional retail storefront. All data is synthetic.

## Live demo
PASTE-YOUR-GITHUB-PAGES-LINK-HERE

## Tools
- HTML, CSS, JavaScript
- VS Code with a local server (localhost:5500), Microsoft Edge
- Claude (AI) helped write the code and documentation
- test.py: automated checks in headless Chromium (Python Playwright)

## Run locally
Open the folder in VS Code and start a local server, or run:

    python -m http.server 8000

Then open http://localhost:8000. Double-clicking index.html will not load the data.

- Empty data test: add ?data=empty to the address
- Invalid data test: add ?data=invalid to the address

## Workflow
practice-data.csv -> products.json -> index.html

- products.json: same 24 records, price and stock stored as numbers
- empty.json: empty list
- invalid.json: copy with stock = -1 on one record and price removed from another
- The original CSV is unchanged

## Accessibility
Skip link, labelled inputs, visible focus outline, status messages for screen readers,
errors shown as text, responsive layout.

## Test results
See validation-template.csv and the screenshots T01.png to T05.png.

## Assumptions
- Price is a whole number above 0; stock is a whole number, 0 or more.
- Currency is not given, so none is shown.
- 8 product IDs each appear 3 times. All 24 rows are kept and a warning is shown.
- Task 3 output was not available, so a new baseline was built.

## Limitations
- Not tested with a screen reader, a real phone, Firefox or Safari.
- Demo only: no cart, login or backend.