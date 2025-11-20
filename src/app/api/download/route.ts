const deck = `# Agentic Operations OS — Onboarding Deck

## Why Agentic
- Ship adaptive automations with human oversight
- Built-in observability, versioning, and policy guardrails
- Enterprise ready with SOC2 controls and audit trails

## Launch Plan
1. Map mission-critical workflows and guardrails
2. Compose agents and human checkpoints in the visual orchestrator
3. Simulate, observe, and promote to production with progressive rollout

## Next Steps
- Schedule a strategy session
- Invite stakeholders to shared command center
- Enable native integrations for data parity
`;

export function GET() {
  return new Response(deck, {
    status: 200,
    headers: {
      "Content-Type": "text/markdown; charset=utf-8",
      "Content-Disposition": 'attachment; filename="agentic-onboarding.md"',
      "Cache-Control": "public, max-age=60",
    },
  });
}
