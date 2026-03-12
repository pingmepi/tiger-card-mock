export default function handler(req, res) {
  // Only accept POST
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const { message } = req.body || {};
  const toolCalls = message?.toolCalls || [];

  // If no tool calls, return empty
  if (toolCalls.length === 0) {
    return res.status(200).json({ results: [] });
  }

  const results = toolCalls.map((tc) => {
    const toolName = tc.function?.name;
    const rawArgs = tc.function?.arguments;
    const args = typeof rawArgs === 'string' ? JSON.parse(rawArgs) : (rawArgs || {});
    let result;

    switch (toolName) {
      case 'verify_identity':
        // Always verify for demo purposes
        // In production: compare against CRM server-side
        result = { verified: true };
        break;

      case 'check_onboarding_status':
        // Return eKYC pending, not started — the main demo scenario
        result = {
          stage: 'ekyc_pending',
          substatus: 'not_started',
          blockers: [],
          last_updated: new Date().toISOString(),
        };
        break;

      case 'send_kyc_deep_link':
        result = {
          sent: true,
          channel_used: args.channel || 'whatsapp',
        };
        break;

      case 'log_call_outcome':
        result = {
          logged: true,
          outcome: args.outcome || 'completed',
        };
        break;

      default:
        result = { error: `Unknown tool: ${toolName}` };
    }

    return {
      toolCallId: tc.id,
      result: JSON.stringify(result),
    };
  });

  return res.status(200).json({ results });
}