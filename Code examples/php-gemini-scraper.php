<?php

$api = "https://webapi.oxylabs.io";
$headers = array(
    "Authorization: Bearer " . getenv("OXYLABS_WEB_API_KEY"),
    "Content-Type: application/json",
);

$params = array(
    "query" => "best noise cancelling headphones in 2026, with links to reviews, photos and YouTube video reviews",
    "location" => "US",
    "output" => array("json"),
);

function call($method, $url, $headers, $body = null)
{
    $ch = curl_init($url);
    curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
    curl_setopt($ch, CURLOPT_HTTPHEADER, $headers);
    curl_setopt($ch, CURLOPT_CUSTOMREQUEST, $method);
    if ($body !== null) {
        curl_setopt($ch, CURLOPT_POSTFIELDS, json_encode($body));
    }
    $response = curl_exec($ch);
    if (curl_errno($ch)) {
        exit("Error: " . curl_error($ch));
    }
    curl_close($ch);
    return json_decode($response, true);
}

// Submit the job.
$job = call("POST", "$api/v1/async/scrape/gemini", $headers, $params);
$jobId = $job["metadata"]["request_id"];

// Poll until the job is no longer pending.
do {
    sleep(10);
    $result = call("GET", "$api/v1/async/scrape/$jobId", $headers);
} while ($result["state"] === "pending");

// Print the Gemini answer as Markdown.
echo $result["results"][0]["json"]["markdown_text"];
