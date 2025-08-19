// Vercel Serverless Function for Lydia AI
// Creates a signed WebSocket URL for an ElevenLabs Conversational Agent
// Keep your ELEVENLABS_API_KEY in Vercel env vars.

export default async function handler(req, res) {
  try {
    // Accept agentId from query; if missing, fall back to Lydia's default
    const DEFAULT_AGENT_ID = "agent_9901k319scqeftdt2x9nb1ht8p6j";
    const { agentId } = req.query || {};
    const finalAgentId = (agentId && String(agentId).trim()) || DEFAULT_AGENT_ID;

    const xiKey = process.env.ELEVENLABS_API_KEY;
    if (!xiKey) {
      return res.status(500).json({ error: "Missing ELEVENLABS_API_KEY on server. Set it in Vercel → Settings → Environment Variables." });
    }

    const r = await fetch(
      `https://api.elevenlabs.io/v1/convai/conversation/get-signed-url?agent_id=${encodeURIComponent(finalAgentId)}`,
      { headers: { "xi-api-key": xiKey } }
    );

    if (!r.ok) {
      const text = await r.text();
      return res.status(r.status).json({ error: text });
    }
    const data = await r.json();
    return res.status(200).json({ signedUrl: data.signed_url });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ error: "Failed to retrieve signed URL" });
  }
}
