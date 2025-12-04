
const assert = require('assert');

function extractParam(search, paramName) {
    // This function mimics the logic in popup.js.
    // Ideally, we would import the logic from popup.js, but since it's not a module,
    // we duplicate the logic here for testing purposes.
    // The regex used here MUST match the one in popup.js.

    const regex = new RegExp(`^.*[?&](${paramName}=.*?)(?:&|$).*$`);
    return search.replace(regex, "$1");
}

function testExtraction() {
    const testCases = [
        {
            search: "?case=12147684852241107557&q=537+U.S.+186",
            expectedQ: "q=537+U.S.+186",
            description: "q at end of string"
        },
        {
            search: "?q=537+U.S.+186&hl=en",
            expectedQ: "q=537+U.S.+186",
            description: "q followed by &"
        },
        {
            search: "?q=537+U.S.+186",
            expectedQ: "q=537+U.S.+186",
            description: "q is the only parameter"
        },
        {
            search: "?other=123&q=foo&bar=baz",
            expectedQ: "q=foo",
            description: "q in middle"
        },
        {
            search: "?hl=en&q=foo",
            expectedQ: "q=foo",
            description: "q at end, after other param"
        }
    ];

    let passed = 0;
    let failed = 0;

    console.log("Running extraction tests...");

    testCases.forEach(tc => {
        const result = extractParam(tc.search, 'q');
        if (result === tc.expectedQ) {
            passed++;
        } else {
            console.error(`FAIL: ${tc.description}`);
            console.error(`  Expected: '${tc.expectedQ}'`);
            console.error(`  Actual:   '${result}'`);
            failed++;
        }
    });

    // Test for hl parameter as well
    const hlResult = extractParam("?q=foo&hl=en", "hl");
    if (hlResult === "hl=en") {
        passed++;
    } else {
        console.error("FAIL: hl at end");
         console.error(`  Expected: 'hl=en'`);
        console.error(`  Actual:   '${hlResult}'`);
        failed++;
    }

    if (failed > 0) {
        console.error(`${failed} tests failed.`);
        process.exit(1);
    } else {
        console.log(`All ${passed} tests passed.`);
    }
}

testExtraction();
