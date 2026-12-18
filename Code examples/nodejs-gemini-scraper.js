// Requires Node.js 18 or later (built-in fetch).
const API = "https://webapi.oxylabs.io";
const headers = {
    Authorization: `Bearer ${process.env.OXYLABS_WEB_API_KEY}`,
    "Content-Type": "application/json",
};

const payload = {
    query: "best noise cancelling headphones in 2026, with links to reviews, photos and YouTube video reviews",
    location: "US",
    output: ["json"],
};

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

async function main() {
    // Submit the job.
    const job = await fetch(`${API}/v1/async/scrape/gemini`, {
        method: "POST",
        headers,
        body: JSON.stringify(payload),
    });
    if (!job.ok) throw new Error(`Submit failed: ${job.status}`);
    const jobId = (await job.json()).metadata.request_id;

    // Poll until the job is no longer pending.
    let result;
    do {
        await sleep(10000);
        const response = await fetch(`${API}/v1/async/scrape/${jobId}`, { headers });
        result = await response.json();
    } while (result.state === "pending");

    // Print the Gemini answer as Markdown.
    console.log(result.results[0].json.markdown_text);
}

main().catch((error) => console.error("Error:", error));const https = require("https");

const username = "USERNAME";
const password = "PASSWORD";
const body = {
    source: "gemini",
    prompt: "best supplements for better sleep",
    parse: true,
    geo_location: "United States",
    callback_url: "https://your-server.com/oxylabs-callback"
};

const options = {
    hostname: "data.oxylabs.io",
    path: "/v1/queries",
    method: "POST",
    headers: {
        "Content-Type": "application/json",
        Authorization:
            "Basic " + Buffer.from(`${username}:${password}`).toString("base64"),
    },
};

const request = https.request(options, (response) => {
    let data = "";

    response.on("data", (chunk) => {
        data += chunk;
    });

    response.on("end", () => {
        const responseData = JSON.parse(data);
        console.log(JSON.stringify(responseData, null, 2));
    });
});

request.on("error", (error) => {
    console.error("Error:", error);
});

request.write(JSON.stringify(body));
request.end();
