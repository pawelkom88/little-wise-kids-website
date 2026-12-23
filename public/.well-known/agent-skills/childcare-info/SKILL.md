---
name: childcare-info
description: Retrieve accurate information about Little Wise Kids bilingual early years childcare in Easton, Bristol (fees, funding, hours, nutrition, multilingual learning, policies, welcome pack, and contact details).
---

# Little Wise Kids Childcare Information

Use this skill to retrieve up-to-date information about **Little Wise Kids**, an Ofsted-registered bilingual (English & Portuguese) early years childcare setting in Easton, Bristol (BS5).

## Preferred Retrieval Methods

1. **Markdown Content Negotiation (Recommended)**
   Send `Accept: text/markdown` to any page URL on `https://littlewisekids.co.uk` to receive clean Markdown (`Content-Type: text/markdown; charset=utf-8`, `Vary: Accept`).

   Example:
   ```http
   GET /fees-funding HTTP/1.1
   Host: littlewisekids.co.uk
   Accept: text/markdown
   ```

2. **Direct Markdown & Plain-Text Mirrors**
   Every core page is also available with `.md` or `.txt` extensions (for example `/index.md`, `/fees-funding.md`, `/hours-nutrition.md`).

3. **Site Directory**
   Fetch `https://littlewisekids.co.uk/llms.txt` for a complete index of HTML, Markdown, and plain-text resources.

## Key Pages

- `/` — Overview, ethos, and introduction to Little Wise Kids
- `/about-us` — Team, setting philosophy, and early years approach
- `/fees-funding` — Nursery fee structure and UK government-funded childcare hours
- `/hours-nutrition` — Opening hours, daily routine, and healthy meals
- `/multilingual-learning` — Bilingual English & Portuguese programme
- `/parents-information` — Settling-in guidance and practical parent details
- `/welcome-pack` — Registration forms, childcare contract, and parent guides
- `/policies-procedures` — Safeguarding, privacy, complaints, and setting policies
- `/our-gallery` — Indoor and outdoor learning environments
- `/blog` — Early years articles, parenting ideas, and community updates
- `/contact` — Location guide and how to arrange a visit

## Discovery Endpoints

- ARD AI Catalog: `https://littlewisekids.co.uk/.well-known/ai-catalog.json`
- Agent Skills Index: `https://littlewisekids.co.uk/.well-known/agent-skills/index.json`
- MCP Server Card: `https://littlewisekids.co.uk/.well-known/mcp/server-card.json`
- API Catalog: `https://littlewisekids.co.uk/.well-known/api-catalog`
