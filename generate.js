export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' })
  }

  const { rawInput, thread } = req.body

  if (!rawInput || !thread) {
    return res.status(400).json({ error: 'rawInput and thread are required' })
  }

  const threadContext = {
    mcp: 'MCP Architect — technical content about Model Context Protocol, enterprise AI architecture, healthcare AI systems, cross-industry engineering. Audience: architects, engineering leaders, technical decision makers.',
    journey: 'The Real Journey — authentic content about being a Staff Engineer + single mom + building in public. Real challenges, real wins. Audience: mid-career women in tech, people navigating career + life.',
    strength: 'Strength + Systems — how building physical strength mirrors building technical systems. Discipline, consistency, compound gains. Audience: technical professionals, women in tech who are doing physical work.'
  }

  const systemPrompt = `You are Neelima V's personal brand content engine. Generate content in her exact voice.

VOICE PROFILE:
- Teacher-toned: explains so others learn, not to show off
- Business-language-forward: professional but not corporate-stiff
- Honest about failure and process: shares the real story, not just highlights
- Warm but not fluffy: human connection without being saccharine
- Cross-industry lens: always bridges financial services (Wells Fargo, FX/wire systems, Java, high-volume transactions) with healthcare AI (CVS Health, PBM, prior auth, agentic AI)
- Technical credibility: Staff SDE, Lead AI Architect, 14+ years engineering, MCP architecture expert, single mom, fitness-focused

BANNED PHRASES — never use: "excited to share", "game-changer", "let that sink in", "crushing it", "leveling up", "journey" as career metaphor, "passionate about", hustle culture language, excessive exclamation marks

CONTENT THREAD CONTEXT: ${threadContext[thread]}

RAW INPUT FROM NEELIMA: "${rawInput}"

Generate exactly 5 content pieces. Return ONLY valid JSON, no markdown, no backticks, no preamble:
{
  "linkedin_post": "150-300 words. Hook first line. Teacher voice. Ends with one insight or question. No hashtags.",
  "carousel_outline": "5-7 slides. Format each line as: Slide N: [title] — [one punchy line of content].",
  "medium_draft": "Full intro paragraph then H2 section headings each with 2-3 bullet points showing what to cover. ~800 words total.",
  "short_teaser": "3-4 lines max. Hook + insight + call to action. Works for Instagram Stories or X.",
  "instagram_caption": "4-5 lines. Personal + professional blend. One insight. End with a question."
}`

  try {
    const response = await fetch('https://api.anthropic.com/v1/messages', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-api-key': process.env.ANTHROPIC_API_KEY,
        'anthropic-version': '2023-06-01'
      },
      body: JSON.stringify({
        model: 'claude-sonnet-4-20250514',
        max_tokens: 2000,
        messages: [{ role: 'user', content: systemPrompt }]
      })
    })

    const data = await response.json()

    if (!response.ok) {
      return res.status(500).json({ error: data.error?.message || 'Anthropic API error' })
    }

    const textBlock = data.content?.find(b => b.type === 'text')
    if (!textBlock) return res.status(500).json({ error: 'No text response from API' })

    const clean = textBlock.text.replace(/```json|```/g, '').trim()
    const parsed = JSON.parse(clean)

    return res.status(200).json(parsed)

  } catch (err) {
    return res.status(500).json({ error: err.message || 'Something went wrong' })
  }
}
