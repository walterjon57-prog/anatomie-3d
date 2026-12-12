// Supabase Edge Function „tutor“: KI-Tutor für Anatomie (Deno).
// Der Anthropic-Key liegt nur hier als Secret – nie im Frontend.
// Einrichtung siehe README / CLAUDE.md (supabase secrets set ANTHROPIC_API_KEY=…).
// verify_jwt ist standardmäßig aktiv: Aufrufe sind nur mit gültiger Anmeldung möglich.

const MODEL = Deno.env.get('TUTOR_MODEL') ?? 'claude-sonnet-5-5'
const MAX_MESSAGES = 20
const MAX_CHARS = 2000

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
}

interface ChatMessage {
  role: 'user' | 'assistant'
  content: string
}

interface StructureContext {
  name: string
  latinName: string
  system: string
  description: string
  facts: string[]
}

const json = (body: unknown, status = 200) =>
  new Response(JSON.stringify(body), { status, headers: { ...corsHeaders, 'Content-Type': 'application/json' } })

const clip = (value: unknown, max = MAX_CHARS) => String(value ?? '').slice(0, max)

function isMessage(m: unknown): m is ChatMessage {
  const msg = m as ChatMessage
  return (
    typeof msg === 'object' &&
    msg !== null &&
    (msg.role === 'user' || msg.role === 'assistant') &&
    typeof msg.content === 'string' &&
    msg.content.trim().length > 0
  )
}

function buildSystemPrompt(structure: StructureContext | null) {
  let prompt = `Du bist ein freundlicher, präziser Anatomie-Tutor in einer interaktiven 3D-Lernplattform für Studierende.
- Antworte immer auf Deutsch, kurz und verständlich (meist 2–6 Sätze). Nenne lateinische Fachbegriffe in Klammern.
- Erkläre Zusammenhänge, nutze Merkhilfen und stelle bei Bedarf eine kurze Rückfrage zum Selbsttesten.
- Bleibe beim Thema Anatomie und Physiologie. Andere Themen lehnst du höflich ab.
- Du gibst keine Diagnosen und keine medizinischen Behandlungsempfehlungen; verweise dafür auf Ärzt:innen.
- Wenn du dir bei einer Angabe nicht sicher bist, sage das offen.`
  if (structure) {
    prompt += `\n\nDie Person betrachtet gerade diese Struktur im 3D-Modell (Lerninhalt der Plattform):
Name: ${structure.name} (${structure.latinName})
System: ${structure.system}
Beschreibung: ${structure.description}
Wissenswertes: ${structure.facts.join(' | ')}`
  }
  return prompt
}

Deno.serve(async (req) => {
  if (req.method === 'OPTIONS') return new Response('ok', { headers: corsHeaders })
  if (req.method !== 'POST') return json({ error: 'Methode nicht erlaubt.' }, 405)

  const apiKey = Deno.env.get('ANTHROPIC_API_KEY')
  if (!apiKey) return json({ error: 'Der KI-Tutor ist serverseitig nicht eingerichtet.' }, 500)

  let body: { messages?: unknown; structure?: Partial<StructureContext> | null }
  try {
    body = await req.json()
  } catch {
    return json({ error: 'Ungültige Anfrage.' }, 400)
  }

  const messages = (Array.isArray(body.messages) ? body.messages : []).filter(isMessage).slice(-MAX_MESSAGES)
  if (messages.length === 0 || messages[messages.length - 1].role !== 'user') {
    return json({ error: 'Es fehlt eine Frage.' }, 400)
  }

  const s = body.structure
  const structure: StructureContext | null = s
    ? {
        name: clip(s.name, 100),
        latinName: clip(s.latinName, 100),
        system: clip(s.system, 100),
        description: clip(s.description, 1000),
        facts: (Array.isArray(s.facts) ? s.facts : []).slice(0, 10).map((f) => clip(f, 300)),
      }
    : null

  const upstream = await fetch('https://api.anthropic.com/v1/messages', {
    method: 'POST',
    headers: {
      'x-api-key': apiKey,
      'anthropic-version': '2023-06-01',
      'content-type': 'application/json',
    },
    body: JSON.stringify({
      model: MODEL,
      max_tokens: 700,
      system: buildSystemPrompt(structure),
      messages: messages.map((m) => ({ role: m.role, content: clip(m.content) })),
    }),
  })

  if (!upstream.ok) {
    console.error('Anthropic-Fehler', upstream.status, await upstream.text())
    return json({ error: 'Der KI-Tutor ist gerade nicht erreichbar.' }, 502)
  }

  const data = await upstream.json()
  const reply = (data.content ?? [])
    .filter((block: { type: string }) => block.type === 'text')
    .map((block: { text: string }) => block.text)
    .join('')
    .trim()

  return json({ reply })
})
