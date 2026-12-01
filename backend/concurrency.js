async function sendRequest(port, requestId) {

    const start = Date.now();

    try {

        const response = await fetch(
            `http://localhost:${port}/api/category/v1/get-menu`
        );

        const data = await response.json();

        console.log(
            `Request ${requestId} | Port ${port} | Status ${response.status} | Time ${Date.now() - start}ms`
        );

    } catch (error) {

        console.log(`Request ${requestId} failed:`, error.message);
    }
}


async function testConcurrency() {

    const requests = [];

    // Five requests to Server 1

    for (let i = 1; i <= 5; i++) {

        requests.push(
            sendRequest(5000, `S1-${i}`)
        );
    }

    // Five requests to Server 2

    for (let i = 1; i <= 5; i++) {

        requests.push(
            sendRequest(5001, `S2-${i}`)
        );
    }

    await Promise.all(requests);

    console.log("ALL REQUESTS COMPLETED");
}

testConcurrency();