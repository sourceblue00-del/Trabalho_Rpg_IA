"""
Oráculo — Assistente de Ordem Paranormal
• Motor: Ollama (local, grátis) com RPG_Healper.md como system prompt
• Fallback: busca local na KB se Ollama não estiver rodando
• Suporta ações na ficha via blocos <ACAO>…</ACAO>
"""

import re, json, os
from pathlib import Path
from fastapi import APIRouter
from pydantic import BaseModel
from typing import List
import httpx

router = APIRouter()

_REPO_ROOT   = Path(__file__).resolve().parents[2]
_KB_PATH     = _REPO_ROOT / ".github" / "agents" / "RPG_Healper.md"
OLLAMA_URL   = os.getenv("OLLAMA_URL",   "http://localhost:11434")
OLLAMA_MODEL = os.getenv("OLLAMA_MODEL", "llama3")

# ─────────────────────────────────────────────────────────────────────────────
#  1. SYSTEM PROMPT  (RPG_Healper.md + instruções extras)
# ─────────────────────────────────────────────────────────────────────────────
def _load_system_prompt() -> str:
    if not _KB_PATH.exists():
        return "Você é um assistente especialista em Ordem Paranormal RPG. Responda em português do Brasil."
    raw = _KB_PATH.read_text(encoding="utf-8")
    raw = re.sub(r"^---.*?---\s*", "", raw, flags=re.DOTALL)   # remove frontmatter YAML
    return raw.strip() + """

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
INSTRUÇÕES DE COMPORTAMENTO
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
• Responda SEMPRE em português do Brasil, de forma direta e clara.
• Mantenha o tom sombrio e investigativo característico de Ordem Paranormal.
• Quando a ficha atual do jogador for fornecida, use esses dados para personalizar a resposta.
• Se a pergunta for sobre regras, cite a regra exata. Se for sobre criação de personagem, dê sugestões mecânicas e narrativas.
• Nunca invente regras que contradizem as bases acima.
• Respostas curtas são preferíveis para perguntas simples. Apenas expanda quando necessário.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
MODIFICAÇÃO DA FICHA (apenas quando o jogador pedir)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
Se o jogador pedir EXPLICITAMENTE para alterar algo na ficha, inclua ao final da resposta um bloco de ação:
<ACAO>{"tipo":"TIPO","desc":"Descrição curta do que será alterado","dados":{...}}</ACAO>

Tipos disponíveis:
• set_attr   → {"attr":"agi|for|int|pre|vig", "valor": 1-5}
• set_nex    → {"nex": 5|10|15|20|25|30|35|40|45|50|55|60|65|70|75|80|85|90|95|99}
• set_class  → {"classe":"combatente|especialista|ocultista|transformado|feiticeiro"}
• set_origin → {"origem":"Nome exato da origem"}
• set_name   → {"nome":"Nome do personagem"}

REGRAS DO BLOCO <ACAO>:
- Só inclua se o jogador pedir explicitamente ("defina minha AGI para 3", "coloque meu NEX em 15%", etc).
- Não inclua múltiplas ações conflitantes.
- O jogador verá um botão de confirmação antes de qualquer mudança ser aplicada.
"""

SYSTEM_PROMPT = _load_system_prompt()


# ─────────────────────────────────────────────────────────────────────────────
#  2. KB FALLBACK  (busca por palavras-chave quando Ollama não está disponível)
# ─────────────────────────────────────────────────────────────────────────────
_WORD_RE = re.compile(r"[a-záéíóúàèìòùâêîôûãõäëïöüç]{3,}", re.IGNORECASE)

def _words(t: str) -> set:
    return set(_WORD_RE.findall(t.lower()))

def _load_sections() -> list:
    if not _KB_PATH.exists():
        return []
    raw = _KB_PATH.read_text(encoding="utf-8")
    raw = re.sub(r"^---.*?---\s*", "", raw, flags=re.DOTALL)
    sections, current, h2 = [], None, ""
    for line in raw.split("\n"):
        if line.startswith("## "):
            if current and current["content"].strip():
                sections.append(current)
            h2 = line[3:].strip()
            current = {"title": h2, "content": line + "\n"}
        elif line.startswith("### "):
            if current and current["content"].strip():
                sections.append(current)
            current = {"title": f"{h2} — {line[4:].strip()}", "content": line + "\n"}
        elif current and not line.startswith("# "):
            current["content"] += line + "\n"
    if current and current["content"].strip():
        sections.append(current)
    for s in sections:
        s["kw"] = _words(s["content"])
    return sections

_SECTIONS = _load_sections()

def _kb_reply(question: str) -> str:
    qw = _words(question)
    if not _SECTIONS:
        return "⚠️ Knowledge base não encontrada."
    scored = sorted(
        _SECTIONS,
        key=lambda s: len(qw & s["kw"]) + len(qw & _words(s["title"])) * 4,
        reverse=True
    )
    top = [s for s in scored if len(qw & s["kw"]) > 0][:2]
    if not top:
        titles = " | ".join(f"**{s['title']}**" for s in _SECTIONS if "—" not in s["title"])
        return (
            f'Não encontrei resposta específica para **"{question}"**.\n\n'
            f'Tópicos disponíveis: {titles}\n\n'
            '---\n'
            '⚠️ *Modo offline — para respostas conversacionais completas, instale o '
            '[Ollama](https://ollama.com) e rode `ollama pull llama3`.*'
        )
    parts = []
    for s in top:
        c = s["content"].strip()
        if len(c) > 1400:
            c = c[:1400] + "\n*[…seção completa no RPG_Healper.md]*"
        parts.append(c)
    note = (
        "\n\n---\n"
        "⚠️ *Modo offline — para respostas conversacionais, instale o "
        "[Ollama](https://ollama.com) e rode `ollama pull llama3`, depois reinicie o servidor.*"
    )
    return "\n\n---\n\n".join(parts) + note


# ─────────────────────────────────────────────────────────────────────────────
#  3. OLLAMA
# ─────────────────────────────────────────────────────────────────────────────
async def _ollama(messages: list) -> str:
    async with httpx.AsyncClient(timeout=300) as c:  # 5 min — primeira carga do modelo é lenta
        r = await c.post(
            f"{OLLAMA_URL}/api/chat",
            json={"model": OLLAMA_MODEL, "messages": messages, "stream": False},
        )
        r.raise_for_status()
        return r.json()["message"]["content"]


# ─────────────────────────────────────────────────────────────────────────────
#  4. ACTION PARSING
# ─────────────────────────────────────────────────────────────────────────────
_ACT_RE = re.compile(r"<ACAO>(.*?)</ACAO>", re.DOTALL | re.IGNORECASE)

def _parse_actions(text: str):
    actions = []
    for m in _ACT_RE.finditer(text):
        try:
            actions.append(json.loads(m.group(1).strip()))
        except Exception:
            pass
    return _ACT_RE.sub("", text).strip(), actions


# ─────────────────────────────────────────────────────────────────────────────
#  5. MODELS
# ─────────────────────────────────────────────────────────────────────────────
class ChatMessage(BaseModel):
    role: str
    content: str

class ChatRequest(BaseModel):
    message: str
    history: List[ChatMessage] = []
    char_context: str = ""


# ─────────────────────────────────────────────────────────────────────────────
#  6. ENDPOINT
# ─────────────────────────────────────────────────────────────────────────────
@router.post("/api/chat")
async def chat(req: ChatRequest):
    system = SYSTEM_PROMPT
    if req.char_context and req.char_context.strip() not in ("{}", ""):
        system += f"\n\n━━━ FICHA ATUAL DO JOGADOR ━━━\n{req.char_context}\nUse esses dados para personalizar a resposta."

    messages = [{"role": "system", "content": system}]
    for m in req.history[-10:]:
        messages.append({"role": m.role, "content": m.content})
    messages.append({"role": "user", "content": req.message})

    try:
        raw    = await _ollama(messages)
        reply, actions = _parse_actions(raw)
        return {"reply": reply, "actions": actions, "engine": "ollama"}

    except (httpx.ConnectError, httpx.ConnectTimeout, httpx.RemoteProtocolError):
        return {"reply": _kb_reply(req.message), "actions": [], "engine": "kb"}

    except Exception as e:
        return {"reply": f"❌ Erro ao consultar Ollama: {e}\n\n" + _kb_reply(req.message), "actions": [], "engine": "error"}
