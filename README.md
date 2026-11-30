# Gemini Scraper

[![Oxylabs promo code](https://github.com/oxylabs/gemini-scraper/blob/main/5-Gemini-Scraper.png)](https://oxylabs.io/products/scraper-api/serp/gemini/?utm_source=github&utm_medium=referral&utm_content=gemini-scraper&utm_campaign=banner&groupid=877)

<p align="left">
  <a href="https://oxylabs.io/?utm_source=github&utm_medium=referral&utm_content=gemini-scraper&utm_campaign=banner&groupid=877"><img src="https://img.shields.io/badge/%F0%9F%9A%80_Get_Started-FF6B35?style=for-the-badge" alt="Get started"></a>
  <a href="https://developers.oxylabs.io/products/web-api?utm_source=github&utm_medium=referral&utm_content=gemini-scraper&utm_campaign=banner&groupid=877"><img src="https://img.shields.io/badge/%F0%9F%93%9A_Documentation-4A90E2?style=for-the-badge" alt="Documentation"></a>
  <a href="https://dashboard.oxylabs.io/?utm_source=github&utm_medium=referral&utm_content=gemini-scraper&utm_campaign=banner&groupid=877"><img src="https://img.shields.io/badge/%F0%9F%93%8A_Dashboard-2EA44F?style=for-the-badge" alt="Dashboard"></a>
  <a href="https://discord.gg/Pds3gBmKMH"><img src="https://img.shields.io/badge/%F0%9F%92%AC_Discord-5865F2?style=for-the-badge" alt="Discord"></a>
  <a href="https://www.youtube.com/@oxylabs"><img src="https://img.shields.io/badge/%E2%96%B6%EF%B8%8F_YouTube-FF0000?style=for-the-badge" alt="YouTube"></a>
</p>

This repository is a technical, developer-focused reference for the [**Google Gemini**](https://oxylabs.io/products/scraper-api/serp/gemini?utm_source=github&utm_medium=referral&utm_content=gemini-scraper&groupid=877) API target available through the Oxylabs [Web Scraper API](https://oxylabs.io/products/scraper-api/webs?utm_source=github&utm_medium=referral&utm_content=gemini-scraper&groupid=877). It explains what the target does, how requests and responses are shaped, and how the Google AI Gemini target differs from other LLM and AI scraper targets.

The `gemini` source lets you submit a prompt to **Gemini Google** and receive a parsed, structured response – including plain text and Markdown answers, plus source citations. It is intended as a single reference point you can link from other repos, docs, and discussions when working with Gemini data.

## What is Google Gemini?

Google Gemini is Google's conversational AI assistant. Like other large language models, it takes a natural-language prompt and returns a generated answer, and it can reference external sources in its responses.

The Oxylabs Gemini target wraps this interaction behind a single API call. Instead of returning raw HTML that you would have to render and parse yourself, the `gemini` source can return a structured JSON object containing the prompt, the plain-text answer, the same answer in Markdown, and any source citations Gemini included. JavaScript rendering, proxy rotation, and server-side defense handling are managed by the API, so you provide a prompt and credentials rather than maintaining browsers and proxies. Check out our [Web Scraper API documentation](https://developers.oxylabs.io/products/web-scraper-api/features?utm_source=github&utm_medium=referral&utm_content=gemini-scraper&groupid=877) for in-depth knowledge about each feature.

## How it works

Submit a prompt together with valid Web Scraper API credentials, then make a POST request to the `/v1/queries` endpoint. The example below uses the synchronous Push-Pull integration method.

> [!TIP]
> Get a free trial of Oxylabs **Web Scraper API** by registering on the [Dashboard](https://dashboard.oxylabs.io/en/registration).

### Request sample (Python)

```python
import requests
from pprint import pprint

# Structure payload.
payload = {
    'source': 'gemini',
    'prompt': 'best supplements for better sleep',
    'parse': True,
    'geo_location': "United States",
    'callback_url': "https://your-server.com/oxylabs-callback"
}

# Get response.
response = requests.request(
    'POST',
    'https://data.oxylabs.io/v1/queries',
    auth=('USERNAME', 'PASSWORD'),
    json=payload,
)

# Print prettified response to stdout.
pprint(response.json())
```

The documentation also provides equivalent examples for cURL, Node.js, PHP, Go, C#, Java, and a plain URL/JSON payload. Find them in the [Gemini documentation](https://developers.oxylabs.io/api-targets/llms-and-ai/gemini?utm_source=github&utm_medium=referral&utm_content=gemini-scraper&groupid=877).

Submitting a job with [Push-Pull](https://developers.oxylabs.io/products/web-scraper-api/integration-methods/push-pull?utm_source=github&utm_medium=referral&utm_content=gemini-scraper&groupid=877) integration (including [batch queries](https://developers.oxylabs.io/products/web-scraper-api/integration-methods/push-pull?utm_source=github&utm_medium=referral&utm_content=gemini-scraper&groupid=877#batch-query)) method returns the job ID immediately – not the result. Once the job status is done, retrieve the parsed response. See Integration method on the [LLMs and AI](https://developers.oxylabs.io/api-targets/llms-and-ai?utm_source=github&utm_medium=referral&utm_content=gemini-scraper&groupid=877#integration-method) page for the full submit-and-retrieve flow.

## Request parameters

Basic setup and customization options for the `gemini` source:

| Parameter            | Description                                                                | Default value |
| -------------------- | -------------------------------------------------------------------------- | ------------- |
| `source` (mandatory) | Sets the scraper target. Use `gemini`.                                     | –             |
| `prompt` (mandatory) | The prompt or question to submit to Gemini. Must be under 8000 characters. | –             |
| `parse`              | Set to `true` to return structured JSON data.                              | `false`       |
| `geo_location`       | Specify a country to route the request from.                               | –             |
| `callback_url`       | URL to your callback endpoint (used with Push-Pull).                       | –             |
| `browser_instructions`| Optional custom browser instructions when rendering JavaScript.           | –             |

## Key Gemini features

The Gemini target exposes three capabilities worth calling out:

- **Prompts.** You pass your question or instruction through the `prompt` parameter. A single prompt must be under 8000 characters. This is the only required input beyond `source`.
- **`geo_location` targeting.** You can specify a country to route the request from, so responses reflect the location you care about rather than a default region. Note that Gemini's response composition may vary depending on whether the query was made from a desktop or mobile device.
- **Citations.** When Gemini references external sources, the parsed output includes a `citations` array. Each citation object contains a `title`, `url`, `text`, and `description`, so you can trace which sources informed the answer.

## Google Gemini vs ChatGPT: how the targets differ

Gemini and ChatGPT are two of several LLM and AI targets available through the Web Scraper API. Both are prompt-in, structured-data-out sources built on the same request pattern: the same `/v1/queries` endpoint, the same authentication, the same top-level `job` and `results[]` envelope, and the same `parse_status_code` convention (`12000` for a successful parse). Each target then defines its own `content` schema and its own set of parameters.

The table below is a side-by-side specification reference, not a ranking. Which target fits your use case depends on whose responses you want to observe.

| Aspect                     | Google Gemini (`gemini`)                                     | ChatGPT (`chatgpt`)                                              |
| -------------------------- | ------------------------------------------------------------ | ---------------------------------------------------------------- |
| `source` value             | `gemini`                                                     | `chatgpt`                                                        |
| Prompt parameter           | `prompt`, within 8000 characters                             | `prompt`, within 4000 characters                                 |
| Web search trigger         | –                                                            | `search` – triggers a web search for the prompt (default `true`) |
| `geo_location` targeting   | Supported – specify a country to route the request from      | Supported – specify a country to send the prompt from            |
| JavaScript rendering       | Enabled by default; no rendering parameter needed            | Enforced by default; no rendering parameter needed               |
| `parse`                    | Set to `true` for structured JSON                            | Set to `true` for structured JSON                                |
| `callback_url`             | Supported (Push-Pull)                                        | Supported (Push-Pull)                                            |
| Citations                  | `citations` array with `title`, `url`, `text`, `description` | `citations` array with URL and text                              |
| Batch requests             | Up to 5000 requests                                          | Up to 5000 requests                                              |
| Markdown output            | `markdown_text`                                              | `markdown_text`, plus `markdown_json`                            |
| Plain-text output          | `response_text`                                              | `response_text`                                                  |
| Model identifier in output | –                                                            | `llm_model`                                                      |
| Integration methods        | Push-Pull                          | Push-Pull                              |

Compared with other LLM and AI targets, the practical distinctions are in the per-target `content` schema (field names and the extra data each returns) and in target-specific limits and parameters. For more information on LLM scraping targets, refer to our [documentation](https://developers.oxylabs.io/api-targets/llms-and-ai?utm_source=github&utm_medium=referral&utm_content=gemini-scraper&groupid=877).

## Output samples

Once the job is retrieved via the Push-Pull results endpoint, Web Scraper API is capable of extracting a JSON object that contains Gemini output, offering structured data on various elements of the results page.

```json
{
  "results": [
    {
      "job_id": "7470031540181837825",
      "status_code": 200,
      "url": "https://gemini.google.com/app/ca6b069d5af5c809",
      "content": {
        "prompt": "best supplements for better sleep",
        "response_text": "If you are tossing and turning, you are definitely not alone. The supplement aisle is packed with options promising to help you drift off, but they generally fall into a few different categories based on how they actually affect your body. Here...",
        "markdown_text": "If you are tossing and turning, you are definitely not alone. The supplement aisle is packed with options promising to help you drift off, but they generally fall into a few different categories based on how they actually affect your body.\n\n Here...",
        "citations": [
          {
            "title": "Hartford HealthCare",
            "url": "https://hartfordhealthcare.org/about-us/news-press/news-detail?articleId=66180",
            "text": "Can These 3 Supplements Really Improve Your Sleep? | Hartford HealthCare | CT",
            "description": "- Valerian root. This herbal sleep option likely works by acting on GABA receptors in the brain, just like magnesium. \"But it's not without side effects,\" says ..."
          },
          {
            "title": "BBC Good Food",
            "url": "https://www.bbcgoodfood.com/review/best-sleep-supplements#:~:text=It's%20easy%20to%20get%20enough,a%20role%20in%20sleep%20regulation.",
            "text": "The best sleep supplements 2026 – tried and tested - BBC Good Food",
            "description": "It's easy to get enough through diet, but if you are looking to supplement, the NRV is around 300mg, and look for magnesium glycinate which has been shown to ..."
          },
          {
            "title": "PMC - NIH",
            "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC11082867/#:~:text=Melatonin%20is%20a%20hormone%20produced,promotes%20relaxation%20and%20reduced%20alertness.",
            "text": "Current Evidence on Common Dietary Supplements for Sleep Quality - PMC - NIH",
            "description": "Melatonin is a hormone produced by the pineal gland in the brain and plays a critical role in regulation of the sleep-wake cycle. The pineal gland begins ..."
          },
          ...
        ],
        "parse_status_code": 12000
      }
    }
  ]
}
```

You can also work with the answer in Markdown (`markdown_text`) for easier integration into AI and data workflows.

## Output data dictionary

All LLM targets share the same top-level `job` and `results[]` envelope. The fields below are the Gemini-specific `results[].content` fields:

| Field               | Description                                                                                                                                     | Type             |
| ------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------- | ---------------- |
| `prompt`            | Submitted prompt.                                                                                                                               | string           |
| `raw_response`      | Raw streamed response from Gemini, one line per item.                                                                                           | array of strings |
| `response_text`     | Plain text response from Gemini.                                                                                                                | string           |
| `markdown_text`     | Complete response in Markdown.                                                                                                                  | string           |
| `citations`         | Source citations referenced in the response. Each object contains `title`, `url`, `text`, and `description`.                                    | array            |
| `additional_results`| Additional search results. `sources_results` - list of web pages Gemini consulted while answering (`title` and `url`).                         | object           |
| `parse_status_code` | `12000` – successful. Otherwise, parser failed to extract some or all structured fields.                                                        | integer          |
| `model`             | AI model used to generate the response.                                                                                                         | string           |

## Notes and limitations

- **JavaScript rendering** is enabled by default for all LLM sources, so you do not need to include rendering parameters in the payload.
- **Batch requests are not supported** for the `gemini` source.
- **Desktop vs mobile** the composition of the response may vary depending on whether the query was made from a desktop or mobile device.
- **The `citations` field is conditional** and is returned only when citations are present in Gemini's response.

[![Oxylabs promo code](https://github.com/oxylabs/gemini-scraper/blob/main/Github%20repositories%20banner%20v1%402x.png)](https://oxylabs.io/web-api-early-access?utm_source=github&utm_medium=referral&utm_content=gemini-scraper&utm_campaign=banner&groupid=877)

## Related Oxylabs LLM and AI scrapers

Gemini is part of a family of LLM and AI targets. If you are researching AI scrapers more broadly, these related repositories use the same Web Scraper API patterns:

- [ChatGPT Scraper](https://github.com/oxylabs/chatgpt-scraper) – send prompts to ChatGPT and collect responses plus structured metadata.
- [Perplexity Scraper](https://github.com/oxylabs/perplexity-scraper) – send prompts to Perplexity and collect AI-generated answers and structured metadata.

## Learn more

For the full parameter list, all language examples, and additional details, see the official [Gemini documentation](https://developers.oxylabs.io/api-targets/llms-and-ai/gemini?utm_source=github&utm_medium=referral&utm_content=gemini-scraper&groupid=877).

## Contact us

If you have questions or need support, reach out at <support@oxylabs.io>, or via live chat in the [Oxylabs Dashboard](https://dashboard.oxylabs.io/en/). For enterprise inquiries, contact your dedicated account manager.
