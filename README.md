# Gemini Scraper

[![Oxylabs promo code](https://raw.githubusercontent.com/oxylabs/gemini-scraper/refs/heads/main/5-Gemini-Scraper.png)]([https://oxylabs.io/products/scraper-api/serp/gemini/?utm_source=github&utm_medium=referral&utm_content=gemini-scraper&utm_campaign=banner&groupid=877](https://oxylabs.io/products/web-api/scrape/serp/gemini?utm_source=github&utm_medium=referral&utm_content=gemini-scraper&groupid=877))

<p align="left">
  <a href="https://oxylabs.io/?utm_source=github&utm_medium=referral&utm_content=gemini-scraper&utm_campaign=banner&groupid=877"><img src="https://img.shields.io/badge/%F0%9F%9A%80_Get_Started-FF6B35?style=for-the-badge" alt="Get started"></a>
  <a href="https://developers.oxylabs.io/products/web-api?utm_source=github&utm_medium=referral&utm_content=gemini-scraper&utm_campaign=banner&groupid=877"><img src="https://img.shields.io/badge/%F0%9F%93%9A_Documentation-4A90E2?style=for-the-badge" alt="Documentation"></a>
  <a href="https://dashboard.oxylabs.io/?utm_source=github&utm_medium=referral&utm_content=gemini-scraper&utm_campaign=banner&groupid=877"><img src="https://img.shields.io/badge/%F0%9F%93%8A_Dashboard-2EA44F?style=for-the-badge" alt="Dashboard"></a>
  <a href="https://discord.gg/Pds3gBmKMH"><img src="https://img.shields.io/badge/%F0%9F%92%AC_Discord-5865F2?style=for-the-badge" alt="Discord"></a>
  <a href="https://www.youtube.com/@oxylabs"><img src="https://img.shields.io/badge/%E2%96%B6%EF%B8%8F_YouTube-FF0000?style=for-the-badge" alt="YouTube"></a>
</p>

This repository is a technical, developer-focused reference for the [**Gemini scraper**](https://oxylabs.io/products/web-api/scrape/serp/gemini?utm_source=github&utm_medium=referral&utm_content=gemini-scraper&groupid=877) available through the Oxylabs [Web API](https://oxylabs.io/products/web-api?utm_source=github&utm_medium=referral&utm_content=gemini-scraper&groupid=877). It explains what the scraper does, how requests and responses are shaped, and how the Google AI Gemini scraper differs from other LLM and AI scrapers.

The Gemini scraper lets you send a question to Google Gemini and receive structured data – the answer as plain text and Markdown, the sources Gemini cites, the images and videos it shows, and the follow-up questions it suggests. It is intended as a single reference point for web scraping Gemini data.

- [What is Google Gemini?](#what-is-google-gemini)
- [How it works](#how-it-works)
- [Request parameters](#request-parameters)
- [Key Gemini scraper features](#key-gemini-scraper-features)
- [Google Gemini vs ChatGPT: how the scrapers differ](#google-gemini-vs-chatgpt-how-the-scrapers-differ)
- [Output samples](#output-samples)
- [Output data dictionary](#output-data-dictionary)
- [Custom extraction with AI parsing](#custom-extraction-with-ai-parsing)
- [Batch and delivery](#batch-and-delivery)
- [Use with AI agents](#use-with-ai-agents)
- [Notes and limitations](#notes-and-limitations)
- [Related Oxylabs LLM and AI scrapers](#related-oxylabs-llm-and-ai-scrapers)
- [Practical use cases](#practical-use-cases)
- [Why choose Oxylabs?](#why-choose-oxylabs)
- [FAQ](#faq)
- [Learn more](#learn-more)
- [Contact us](#contact-us)

## What is Google Gemini?

Google Gemini is Google's conversational AI assistant. Like other large language models, it takes a natural-language question and returns a generated answer. In the Gemini app, it can also search the web, cite the websites it used, and show images and YouTube videos next to the answer.

The Oxylabs Gemini scraper wraps this interaction behind a single API call. Instead of returning the raw HTML of a web page that you would have to render and parse yourself, the API can return the answer as parsed data fields: your question, the plain-text answer, the same answer in Markdown, and whatever extra content Gemini showed with it. Rendering in a headless browser, proxy rotation, and server-side defense systems are handled by the API, so you provide a question and an API key rather than maintaining browsers and proxies. Check out the [Web API documentation](https://developers.oxylabs.io/products/web-api?utm_source=github&utm_medium=referral&utm_content=gemini-scraper&groupid=877) for in-depth knowledge about each feature.

## How it works

Gemini answers are generated in the browser, so collecting them with general web scraping tools means running a browser, waiting for the answer to finish, and writing a selector for every part of the screen. With Web API, the whole flow to start scraping Gemini takes four steps:

1. **Get an API key.** In the [Oxylabs dashboard](https://dashboard.oxylabs.io/?utm_source=github&utm_medium=referral&utm_content=gemini-scraper&groupid=877), create a Web API instance and generate an API key on it. Every request sends that key as a Bearer token.
2. **Submit a job.** Send a POST request to `/v1/async/scrape/gemini` with your question in `query` and `output` set to `["json"]`. The API replies with a job ID in `metadata.request_id`.
3. **Collect the result.** Poll `GET /v1/async/scrape/{request_id}` until the job is no longer `pending`, or let the API post the finished job to your `callback_url`.
4. **Read the answer.** The parsed Gemini response is under `results[0]`. If a job fails, its state is `faulted` and the response describes the error.

The Gemini scraper is asynchronous: there is no realtime path, so every request creates a job that you collect when it's done.

> [!TIP]
> To evaluate our products before purchasing, you may request a free trial by submitting an inquiry. Free trials are subject to approval and involve no upfront commitment.

### Request sample (Python)

First, install the Python requests library:

```bash
pip install requests
```

Then save your API key in an environment variable, so you never write it into your scripts, and create the following `.py` file:

```bash
export OXYLABS_WEB_API_KEY=your_api_key_here
```

```python
import os
import time

import requests

API = 'https://webapi.oxylabs.io'
HEADERS = {'Authorization': f"Bearer {os.environ['OXYLABS_WEB_API_KEY']}"}

# Structure payload.
payload = {
    'query': 'best noise cancelling headphones in 2026, with links to reviews, photos and YouTube video reviews',
    'location': 'US',
    'output': ['json'],
}

# Submit the job.
job = requests.post(f'{API}/v1/async/scrape/gemini', headers=HEADERS, json=payload, timeout=60)
job.raise_for_status()
job_id = job.json()['metadata']['request_id']

# Poll with a GET request until the job is no longer pending.
while True:
    result = requests.get(f'{API}/v1/async/scrape/{job_id}', headers=HEADERS, timeout=60).json()
    if result['state'] != 'pending':
        break
    time.sleep(10)

# Print the Gemini answer as Markdown.
print(result['results'][0]['json']['markdown_text'])
```

The script submits your question to the Gemini scraper, polls until the job is done, and prints the answer. You can find examples for cURL, Node.js, PHP, Go, C#, Java, and a plain HTTP request [**here**](https://github.com/oxylabs/gemini-scraper/tree/main/Code%20examples).

## Request parameters

Basic setup and customization options for the `gemini` source:

| Parameter | Description | Type |
| --- | --- | --- |
| `query` * | The question to send to Gemini. Up to 8,000 characters. | string |
| `output` | Formats to return: `json` (the parsed fields), `markdown`, `html`, `screenshot`. Default `["html"]`. | array of strings |
| `json` | Custom extraction with `{"prompt": string}` or `{"schema": object}`, never both. Overrides the built-in parser. | object |
| `location` | Two-letter country code to send the question from, e.g. `US` or `DE`. | string |
| `device` | `desktop` (default) or `mobile`. | string |
| `callback_url` | Webhook the finished job is posted to. | string |
| `storage` | Delivers the result to your bucket: `{"type": string, "url": string}`. `type` is `s3`, `s3_gzip`, `s3_compatible`, `gcs`, or `tos`. | object |

\* – mandatory parameter

Check out the [Gemini scraper reference](https://developers.oxylabs.io/api-reference/dedicated-scrapers/llm-and-ai-scrapers?utm_source=github&utm_medium=referral&utm_content=gemini-scraper&groupid=877#gemini) to learn more.

## Key Gemini scraper features

The Gemini scraper exposes a few capabilities worth calling out:

- **Questions of any size.** You pass your question or instruction in `query`. It can be up to 8,000 characters. A longer one is rejected with a `400` error before a job is created. This is the only required parameter.
- **Location targeting.** Set `location` to a country code, so answers reflect the market you care about rather than a default region. The answer may also vary between `desktop` and `mobile`, which you choose with `device`.
- **Citations and sources.** When Gemini has web search enabled for an answer, the output includes a `citations` array with each source's title, address, the part of the answer it supports, and a snippet, while `additional_results.sources_results` lists the search results Gemini consulted.
- **Images, videos, and follow-ups.** The images and YouTube videos Gemini shows, the links written into the answer, and the follow-up questions Gemini suggests under it are returned as their own fields.

## Google Gemini vs ChatGPT: how the scrapers differ

Gemini and ChatGPT are two of several LLM and AI scrapers available through the same API. Both take a question and return parsed data through the same request pattern: the same API key, the same async job flow, the same `results[]` envelope, and the same parse status (`12000` for a successful parse). Each scraper then defines its own parsed fields and its own set of parameters.

The table below is a side-by-side specification reference, not a ranking. Which scraper fits your use case depends on whose answers you want to observe.

| Aspect | Google Gemini | ChatGPT |
| --- | --- | --- |
| Endpoint | `/v1/async/scrape/gemini` | `/v1/async/scrape/chatgpt` |
| Question limit | `query`, up to 8,000 characters | `query`, up to 4,000 characters |
| Web search control | – (Gemini decides when to search) | `search` – `true` to browse the web, `false` to answer from training data |
| Location and device | `location` and `device` | `location` and `device` |
| Delivery | Async and batch (up to 5,000 questions) | Async and batch (up to 5,000 questions) |
| Citations | `title`, `url`, `text`, `description` | The same, plus `domain` and `source` |
| Markdown output | `markdown_text` | `markdown_text`, plus `markdown_json` |
| Images | `additional_results.images_results` | `images` |
| Videos | `additional_results.videos_results` | – |
| Follow-up questions | `related_queries` | – |
| Products and ads | – | `shopping_products`, `ads` |
| Name of the answering version | `model` | – |

Compared with other LLM and AI scrapers, the practical distinctions are in the parsed fields each one returns and in its limits and parameters. For more information on LLM scraping, refer to the [LLM & AI Scrapers documentation](https://developers.oxylabs.io/api-reference/dedicated-scrapers/llm-and-ai-scrapers?utm_source=github&utm_medium=referral&utm_content=gemini-scraper&groupid=877).

## Output samples

Below is a trimmed sample of the parsed output for the request above. You can find the full [output file](output-gemini-scraper.json) in this repository.

```json
{
  "state": "done",
  "results": [
    {
      "json": {
        "prompt": "best noise cancelling headphones in 2026, with links to reviews, photos and YouTube video reviews",
        "response_text": "The Sony WH-1000XM6 stands out as the best overall noise-cancelling headphone in 2026, balancing class-leading active no ...",
        "markdown_text": "The **Sony WH-1000XM6** stands out as the best overall noise-cancelling headphone in 2026, balancing class-leading activ ...",
        "citations": [
          {
            "description": "With the XM6, Sony has fixed the small design flaws of its predecessor \nwhile bumping up the overall performance. The result is a headphone that's \narguably edged...",
            "text": "The **Sony WH-1000XM6** stands out as the best overall noise-cancelling headphone in 2026, balancing class-leading active noise cancellation (ANC), studio-grade sound tuning, and a foldable design.",
            "title": "Best Noise Cancelling Headphones of 2026, Tested - CNET",
            "url": "https://www.cnet.com/tech/mobile/best-noise-canceling-headphones/"
          },
          ...
        ],
        "links": [
          {
            "text": "What Hi-Fi? 2026 Buyer's Guide",
            "url": "https://www.whathifi.com/best-buys/headphones/best-noise-cancelling-headphones"
          },
          ...
        ],
        "related_queries": [
          "Compare the Sony WH-1000XM6 and Bose QuietComfort Ultra 2nd Gen in detail across sound quality, ANC, comfort, and call clarity.",
          ...
        ],
        "additional_results": {
          "sources_results": [...],
          "images_results": [
            {
              "image_from_url": "https://www.crutchfield.com/p_018QCULT2B/Bose-QuietComfort-Ultra-Headphones-2nd-Gen-Black.html",
              "image_url": "https://images.crutchfieldonline.com/ImageHandler/trim/869/652/products/2025/36/018/g018QCULT2B-o_other0.jpg",
              "title": "Bose QuietComfort Ultra Headphones 2nd Gen"
            },
            ...
          ],
          "videos_results": [
            {
              "thumbnail": "https://i.ytimg.com/vi/m_DZQKkJQ8c/maxresdefault.jpg",
              "title": "Sony WH-1000XM6 vs AirPods Max 2 vs Bose QC Ultra 2: Which one should you buy?",
              "url": "http://www.youtube.com/watch?v=m_DZQKkJQ8c"
            },
            ...
          ]
        },
        "model": "4 Hydrogen",
        "raw_response": [...]
      },
      "metadata": {
        "statuses": {
          "http_request": { "code": 200, "tag": "HTTP_OK" },
          "json_parse": { "code": 12000, "tag": "PARSE_SUCCESS" }
        }
      }
    }
  ],
  "metadata": {
    "timestamp": 1797521265,
    "request_id": "7539350520729759745"
  }
}
```

### Markdown and HTML

For AI tools that use these answers, the `markdown_text` field holds the answer as clean Markdown. You can also request `output: ["markdown"]` for the whole Gemini screen converted to Markdown, sign-in links included, or `["html"]` for the source.

## Output data dictionary

The scraper returns the standard API envelope, with the parsed Gemini fields in the `results` array.

**Envelope fields**

| Field | Description | Type |
| --- | --- | --- |
| `state` | `pending` while the job runs, `done` when it's finished, `faulted` if it failed. | string |
| `results[].json` | Parsed Gemini response, if requested. | object |
| `results[].markdown` | The Gemini screen as Markdown, if requested. | string |
| `results[].html` | The Gemini source, if requested. | string |
| `results[].metadata.url` | The Gemini conversation the answer came from. | string |
| `results[].metadata.statuses.http_request` | Status of the request to Gemini: `code` (`200` on success) and `tag`. | object |
| `results[].metadata.statuses.json_parse` | Parse status: `code` (`12000` – successful) and `tag`. Any other number means the parser failed to extract some or all fields. | object |
| `params` | The request as executed, with defaults filled in. | object |
| `metadata.timestamp` | Unix timestamp in seconds. | integer |
| `metadata.request_id` | The job ID. Include it in support tickets. | string |

**Gemini-specific fields**

| Field | Description | Type |
| --- | --- | --- |
| `prompt` | The submitted question. | string |
| `response_text` | Plain-text answer from Gemini. | string |
| `markdown_text` | Complete answer in Markdown. | string |
| * `citations` | Sources cited in the answer: `title` (the cited page's title), `url`, `text` (the part of the answer the source supports), and `description` (a snippet from the cited source). | array |
| * `additional_results.sources_results` | Search results Gemini consulted while answering: `url`, and optional `title`. | array |
| * `additional_results.images_results` | Images shown in the answer: `title`, `image_url`, and optional `image_from_url` – the site the image comes from. | array |
| * `additional_results.videos_results` | YouTube videos shown in the answer: `url`, `title`, and optional `thumbnail`. | array |
| * `related_queries` | Follow-up questions Gemini suggests under the answer. | array of strings |
| * `links` | Links written inside the answer: `url` and `text`. `text` can be empty if the link has no visible text. | array |
| `model` | The Gemini version that answered, as Gemini names it. | string |
| `raw_response` | Raw response from Gemini. | array of strings |

\* – conditional, returned only when Gemini shows that content. A simple answer with no citations, links, images, or videos won't return the corresponding fields.

## Custom extraction with AI parsing

If the built-in fields aren't the shape your application needs, add a custom extraction object with a natural-language `prompt` or a `schema`. The API then extracts exactly those fields instead of the built-in ones, with no selectors to write. For example, to pull brand mentions out of the answer as data for competitive research:

```json
{
  "query": "best noise cancelling headphones in 2026",
  "output": ["json"],
  "json": {
    "prompt": "List every headphone brand named in the answer, in order of appearance"
  }
}
```

The result then holds only the fields you asked for, such as `"headphone_brands": ["Sony", "Bose", "Apple", "Sennheiser", "Anker Soundcore", "B&W"]`. AI parsing uses significantly more account credit than the built-in parser. See [AI Parsing](https://developers.oxylabs.io/products/web-api/scrape/ai-parsing?utm_source=github&utm_medium=referral&utm_content=gemini-scraper&groupid=877) for schema patterns.

## Batch and delivery

The scraper delivers results in two ways, so you can start with one question and scale data collection to thousands with the same setup:

| Mode | Endpoint | Max questions per request | Best for |
| --- | --- | --- | --- |
| Async single | `POST /v1/async/scrape/gemini` | 1 | Single questions and testing |
| Async batch | `POST /v1/async/scrape/batch/gemini` | 5,000 | Bulk question sets and automation |

In a batch request, `query` is an array of questions, and every other parameter applies to all of them. The example below sends two questions in one batch:

```bash
curl 'https://webapi.oxylabs.io/v1/async/scrape/batch/gemini' \
  -H "Authorization: Bearer $OXYLABS_WEB_API_KEY" \
  -H 'Content-Type: application/json' \
  -d '{
        "query": [
            "best noise cancelling headphones in 2026",
            "best wireless earbuds for running"
        ],
        "location": "US",
        "output": ["json"]
    }'
```

Each accepted question becomes its own job, listed in the response's `data` array with an ID in `metadata.request_id`. Questions the API rejects, such as one over 8,000 characters, are listed in an `errors` array instead. Each job's data can then be collected by polling, posted to your `callback_url`, or written straight to your own cloud storage bucket with `storage`. See the [Delivery Modes documentation](https://developers.oxylabs.io/products/web-api/scrape/delivery-modes?utm_source=github&utm_medium=referral&utm_content=gemini-scraper&groupid=877) for polling, callbacks, and storage details.

## Use with AI agents

Web API works with AI agents as well as scripts, so an agent can scrape Gemini answers on its own. Install the Agent Skills with one command:

```bash
npx skills add oxylabs/web-api-skills
```

To connect agents through typed tools, use the [MCP server](https://developers.oxylabs.io/ai-workflows/mcp?utm_source=github&utm_medium=referral&utm_content=gemini-scraper&groupid=877) alongside the skills; the two work together. To check the current endpoints and parameters at runtime instead of hardcoding them, call `GET /v1/scrapers`, or send `OPTIONS` to an endpoint.

You can also connect the API to AI tools and automation platforms such as Cursor, LangChain, n8n, and CrewAI, and connect the results to your own data systems. See the [for agents guide](https://developers.oxylabs.io/products/web-api/for-agents?utm_source=github&utm_medium=referral&utm_content=gemini-scraper&groupid=877) for a full working client.

## Notes and limitations

- **JavaScript rendering** is handled by the API, so you do not need to include rendering parameters in the payload.
- **No realtime delivery.** Gemini jobs are async only; use polling, a callback, or cloud storage to collect them.
- **Search behavior.** Gemini decides on its own when to search the web; unlike ChatGPT, there is no `search` parameter to switch it on or off.
- **Desktop vs mobile.** The composition of the answer may vary depending on whether the query was made from a desktop or mobile device.
- **Conditional fields.** `citations`, `links`, `related_queries`, and the `additional_results` lists are returned only when Gemini shows that content.
- **Variable answers.** Answers may differ between identical requests, and parsed fields follow Gemini's current layout, so they can change when Gemini changes it.

## Related Oxylabs LLM and AI scrapers

Gemini is part of a family of LLM and AI scrapers. If you are researching AI scrapers more broadly, these related repositories scrape other AI apps with the same Web API patterns:

- [ChatGPT Scraper](https://github.com/oxylabs/chatgpt-scraper) – send questions to ChatGPT and collect answers, citations, products, and ads.
- [Google AI Mode Scraper](https://github.com/oxylabs/google-ai-mode-scraper) – collect the answers of Google Search's AI Mode and the sources they cite.

## Practical use cases

The Gemini scraper suits teams that scrape AI answers at scale and need them as data for analysis, without running their own web scraping infrastructure.

| Use case | What Gemini contributes |
| --- | --- |
| Brand monitoring in AI answers | Data on where a brand is mentioned and how it's described in Gemini answers |
| Competitive research | Which competitors Gemini recommends, and which websites it cites for them |
| AI search visibility | Which websites, search results, images, and videos Gemini surfaces for a topic |
| Answer change analysis | Data on how the answer to the same question changes over time or between countries |
| AI training datasets | Real-world question and answer data at scale, for training or evaluating models |
| Grounding AI apps | Current Gemini answers and their sources, for agents and automation workflows |

## Why choose Oxylabs?

- **Maintenance-free:** The API handles all the infrastructure, from proxy management to IP rotation and bot traffic management systems. You don't spend engineering time on maintenance or on adapting to website changes.
- **High success rates:** Built on our industry-leading infrastructure, the API keeps a consistent data flow for all your web scraping tasks.
- **Advanced features:** The API renders Gemini in a headless browser, handles server-side traffic challenges, offers geo-targeting with `location`, and adds AI parsing, webhooks, cloud storage delivery, and batches of up to 5,000 questions.
- **One API for more than Gemini:** The same API key covers web search, web scraping of any website, and dedicated scrapers for other websites and AI apps, so one integration serves all your scraping automation.

## FAQ

### Is it legal to scrape Gemini?

The legality of scraping Gemini depends on the way it is done and the applicable jurisdiction. While Oxylabs provides the infrastructure to collect publicly available or user-submitted data from it, it is the responsibility of the user to ensure compliance with Google's Terms of Service and local regulations.

### Is the Gemini scraper the same as the Gemini API?

No. The Gemini API and Google AI Studio are Google's developer tools for building apps on Gemini. The Gemini scraper collects the answer as the Gemini web app shows it to users, including the cited sources, images, videos, and suggested follow-up questions. Use the Gemini API to build on top of Gemini, and the Gemini scraper to observe what Gemini tells people.

### What's the Gemini prompt size limit?

The maximum length is 8,000 characters. Longer questions are rejected with a `400` error before a job is created. If your use case requires longer inputs, split the text into smaller chunks and send them as separate requests.

### Why are some fields missing from my data?

Fields such as `citations`, `links`, `related_queries`, and the image and video lists appear only when Gemini shows that content. A short answer without web search results, images, or videos won't include them.

## Learn more

For the full parameter list, all language examples, and additional details, see the official [Gemini scraper documentation](https://developers.oxylabs.io/api-reference/dedicated-scrapers/llm-and-ai-scrapers?utm_source=github&utm_medium=referral&utm_content=gemini-scraper&groupid=877#gemini).

## Contact us

If you have questions or need support, reach out at <support@oxylabs.io>, or via live chat in the [Oxylabs Dashboard](https://dashboard.oxylabs.io/en/?utm_source=github&utm_medium=referral&utm_content=gemini-scraper&groupid=877). For enterprise inquiries, contact your dedicated account manager.
