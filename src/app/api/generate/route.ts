import { NextRequest, NextResponse } from "next/server";
export async function POST(req: NextRequest) {
  try {
    const { gameGenre, platform, disabilityFocus, currentPhase } = await req.json();
    const prompt = `You are a gaming accessibility specialist. Provide accessibility recommendations:
- **Game Genre:** ${gameGenre}
- **Platform:** ${platform}
- **Disability Focus:** ${disabilityFocus}
- **Development Phase:** ${currentPhase}

Include: 1) Motor/Physical Accommodations, 2) Visual Accessibility Features, 3) Audio Accessibility, 4) Cognitive/learning Adjustments, 5) Implementation Priority, 6) Testing Methods, 7) Compliance with WCAG & AGIG.`;
    const response = await fetch("https://api.deepseek.com/v1/chat/completions", {
      method: "POST",
      headers: { "Authorization": `Bearer ${process.env.OPENAI_API_KEY}`, "Content-Type": "application/json" },
      body: JSON.stringify({ model: "deepseek-chat", messages: [
        { role: "system", content: "You are a gaming accessibility specialist and inclusive design expert." },
        { role: "user", content: prompt }
      ], temperature: 0.8, max_tokens: 2000 }),
    });
    if (!response.ok) return NextResponse.json({ error: await response.text() }, { status: response.status });
    const data = await response.json();
    return NextResponse.json({ result: data.choices?.[0]?.message?.content || "No response." });
  } catch (err: unknown) {
    return NextResponse.json({ error: err instanceof Error ? err.message : "Unknown error" }, { status: 500 });
  }
}
