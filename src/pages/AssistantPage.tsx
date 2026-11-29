import { useEffect, useRef, useState } from "react";
import { Sparkles, Send, Bot, User, Trash2 } from "lucide-react";
import { useApp } from "../lib/store";
import { t } from "../lib/i18n";
import { supabase } from "../lib/supabase";
import { useNavigate } from "../lib/router";
import { tx } from "../lib/format";
import { useDestinations } from "../lib/hooks";
import type { Destination } from "../lib/types";

interface ChatMessage {
  id: string;
  user_id: string | null;
  role: "user" | "assistant";
  content: string;
  created_at: string;
}

interface Suggestion { ro: string; en: string; de: string; fr: string; }

const SUGGESTIONS: Suggestion[] = [
  { ro: "Ce castele să vizitez în Transilvania?", en: "Which castles should I visit in Transylvania?", de: "Welche Burgen soll ich in Siebenbürgen besuchen?", fr: "Quels châteaux visiter en Transylvanie ?" },
  { ro: "Planifică un weekend la Marea Neagră", en: "Plan a weekend at the Black Sea", de: "Plane ein Wochenende am Schwarzen Meer", fr: "Planifie un week-end à la mer Noire" },
  { ro: "Cele mai bune trasee montane în Bucegi", en: "Best mountain trails in Bucegi", de: "Beste Bergwanderrouten im Bucegi", fr: "Les meilleurs sentiers de montagne dans les Bucegi" },
  { ro: "Ce să mănânc tradițional în România?", en: "What traditional food should I try?", de: "Welches traditionelle Essen sollte ich probieren?", fr: "Quelle cuisine traditionnelle goûter ?" },
];

export function AssistantPage() {
  const { lang, session } = useApp();
  const nav = useNavigate();
  const [dests] = useDestinations();
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState("");
  const [busy, setBusy] = useState(false);
  const [loading, setLoading] = useState(true);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    (async () => {
      if (!session?.user) { setLoading(false); return; }
      const { data } = await supabase
        .from("chat_messages")
        .select("*")
        .eq("user_id", session.user.id)
        .order("created_at", { ascending: true });
      setMessages((data ?? []) as ChatMessage[]);
      setLoading(false);
    })();
  }, [session]);

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: "smooth" });
  }, [messages]);

  const generateAnswer = (q: string): string => {
    const needle = q.toLowerCase();
    const matched: Destination[] = [];
    for (const d of dests ?? []) {
      const text = (tx(d.name, lang) + " " + tx(d.description, lang) + " " + d.region + " " + d.category).toLowerCase();
      if (text.split(/\s+/).some((w) => w.length > 4 && needle.includes(w))) matched.push(d);
    }
    const keywords: Record<string, string[]> = {
      castle: ["castle", "castel", "burg", "château"],
      mountain: ["mountain", "munte", "berg", "montagne"],
      city: ["city", "oraș", "stadt", "ville"],
      "danube-delta": ["delta", "dună", "donau", "danube"],
      seaside: ["sea", "mare", "meer", "litoral", "beach", "plaj"],
      monastery: ["monastery", "mănăst", "kloster", "monastère"],
    };
    for (const [cat, kws] of Object.entries(keywords)) {
      if (kws.some((k) => needle.includes(k))) {
        const catDests = (dests ?? []).filter((d) => d.category === cat).slice(0, 3);
        if (catDests.length) {
          const intro: Record<string, string> = {
            ro: `Te recomand următoarele destinații din categoria ${cat}:`,
            en: `I recommend these ${cat} destinations:`,
            de: `Ich empfehle diese ${cat}-Ziele:`,
            fr: `Je recommande ces destinations ${cat} :`,
          };
          return intro[lang] + "\n\n" + catDests.map((d) => `• ${tx(d.name, lang)} — ${tx(d.description, lang)}`).join("\n");
        }
      }
    }
    if (matched.length) {
      const intro: Record<string, string> = {
        ro: "Iată ce am găsit pentru tine:",
        en: "Here's what I found for you:",
        de: "Hier ist, was ich gefunden habe:",
        fr: "Voici ce que j'ai trouvé :",
      };
      return intro[lang] + "\n\n" + matched.slice(0, 3).map((d) => `• ${tx(d.name, lang)} — ${tx(d.description, lang)}`).join("\n");
    }
    const fallback: Record<string, string> = {
      ro: "Sunt ghidul tău virtual pentru România. Întreabă-mă despre castele, munți, Delta Dunării, orașe, restaurante sau evenimente!",
      en: "I'm your virtual guide to Romania. Ask me about castles, mountains, the Danube Delta, cities, restaurants, or events!",
      de: "Ich bin dein virtueller Guide für Rumänien. Frag mich nach Burgen, Bergen, dem Donaudelta, Städten, Restaurants oder Events!",
      fr: "Je suis votre guide virtuel pour la Roumanie. Posez-moi des questions sur les châteaux, montagnes, le delta du Danube, villes, restaurants ou événements !",
    };
    return fallback[lang];
  };

  const send = async (text: string) => {
    if (!session?.user) { nav({ name: "signin" }); return; }
    const content = text.trim();
    if (!content || busy) return;
    setInput("");
    setBusy(true);

    const userMsg: ChatMessage = {
      id: "tmp-" + Date.now(),
      user_id: session.user.id,
      role: "user",
      content,
      created_at: new Date().toISOString(),
    };
    setMessages((m) => [...m, userMsg]);

    const { data: savedUser } = await supabase
      .from("chat_messages")
      .insert({ user_id: session.user.id, role: "user", content })
      .select("*")
      .maybeSingle();

    await new Promise((r) => setTimeout(r, 600));
    const answer = generateAnswer(content);
    const assistantMsg: ChatMessage = {
      id: "tmp-a-" + Date.now(),
      user_id: session.user.id,
      role: "assistant",
      content: answer,
      created_at: new Date().toISOString(),
    };
    setMessages((m) => [...m, assistantMsg]);
    await supabase.from("chat_messages").insert({ user_id: session.user.id, role: "assistant", content: answer });

    if (savedUser) {
      setMessages((m) => m.map((x) => x.id === userMsg.id ? savedUser as ChatMessage : x));
    }
    setBusy(false);
  };

  const clearChat = async () => {
    if (!session?.user) return;
    await supabase.from("chat_messages").delete().eq("user_id", session.user.id);
    setMessages([]);
  };

  return (
    <div className="bg-ink-50 pt-16">
      <div className="relative overflow-hidden border-b border-ink-200 bg-gradient-to-br from-ink-950 via-ink-900 to-romania-blue/50">
        <div className="pointer-events-none absolute -right-20 -top-20 h-72 w-72 rounded-full bg-romania-red/30 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-20 -left-20 h-72 w-72 rounded-full bg-gold-500/20 blur-3xl" />
        <div className="relative mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3">
            <span className="grid h-12 w-12 place-items-center rounded-xl bg-gradient-to-br from-gold-400 to-romania-red">
              <Sparkles className="h-6 w-6 text-white" />
            </span>
            <div>
              <h1 className="display text-3xl font-semibold text-white sm:text-4xl">{t("ai_title", lang)}</h1>
              <p className="text-white/75">{t("ai_subtitle", lang)}</p>
            </div>
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-4xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="flex h-[70vh] min-h-[500px] flex-col overflow-hidden rounded-2xl border border-ink-200 bg-white shadow-soft">
          {/* header */}
          <div className="flex items-center justify-between border-b border-ink-100 px-4 py-3">
            <div className="flex items-center gap-2">
              <span className="grid h-8 w-8 place-items-center rounded-full bg-gradient-to-br from-gold-400 to-romania-red">
                <Bot className="h-4 w-4 text-white" />
              </span>
              <div>
                <p className="text-sm font-semibold text-ink-900">My Romania Assistant</p>
                <p className="text-[11px] text-green-600">● online</p>
              </div>
            </div>
            {messages.length > 0 && (
              <button onClick={clearChat} className="flex items-center gap-1 text-xs text-ink-500 hover:text-romania-red">
                <Trash2 className="h-3.5 w-3.5" /> Clear
              </button>
            )}
          </div>

          {/* messages */}
          <div ref={scrollRef} className="flex-1 space-y-4 overflow-y-auto bg-ink-50/50 p-4">
            {loading ? (
              <div className="flex items-center justify-center gap-2 py-12 text-sm text-ink-500">
                <div className="h-4 w-4 animate-spin rounded-full border-2 border-ink-200 border-t-romania-red" />
                {t("loading", lang)}
              </div>
            ) : messages.length === 0 ? (
              <div className="flex flex-col items-center gap-6 py-10 text-center">
                <span className="grid h-16 w-16 place-items-center rounded-2xl bg-gradient-to-br from-gold-400 to-romania-red">
                  <Sparkles className="h-8 w-8 text-white" />
                </span>
                <p className="max-w-sm text-sm text-ink-600">{t("ai_greeting", lang)}</p>
                <div className="grid w-full gap-2 sm:grid-cols-2">
                  {SUGGESTIONS.map((s, i) => (
                    <button
                      key={i}
                      onClick={() => send(s[lang])}
                      className="rounded-xl border border-ink-200 bg-white px-4 py-3 text-left text-sm text-ink-700 transition-all hover:-translate-y-0.5 hover:border-romania-blue hover:shadow-soft"
                    >
                      {s[lang]}
                    </button>
                  ))}
                </div>
              </div>
            ) : (
              messages.map((m) => (
                <div key={m.id} className={`flex gap-3 ${m.role === "user" ? "flex-row-reverse" : ""}`}>
                  <span className={`mt-0.5 grid h-8 w-8 shrink-0 place-items-center rounded-full ${m.role === "user" ? "bg-ink-900" : "bg-gradient-to-br from-gold-400 to-romania-red"}`}>
                    {m.role === "user" ? <User className="h-4 w-4 text-white" /> : <Bot className="h-4 w-4 text-white" />}
                  </span>
                  <div className={`max-w-[75%] whitespace-pre-line rounded-2xl px-4 py-2.5 text-sm ${m.role === "user" ? "bg-ink-900 text-white" : "bg-white text-ink-800 border border-ink-200"}`}>
                    {m.content}
                  </div>
                </div>
              ))
            )}
            {busy && (
              <div className="flex gap-3">
                <span className="mt-0.5 grid h-8 w-8 place-items-center rounded-full bg-gradient-to-br from-gold-400 to-romania-red">
                  <Bot className="h-4 w-4 text-white" />
                </span>
                <div className="rounded-2xl bg-white px-4 py-3 text-sm text-ink-400 border border-ink-200">
                  <span className="inline-flex gap-1">
                    <span className="h-2 w-2 animate-bounce rounded-full bg-ink-300" style={{ animationDelay: "0ms" }} />
                    <span className="h-2 w-2 animate-bounce rounded-full bg-ink-300" style={{ animationDelay: "150ms" }} />
                    <span className="h-2 w-2 animate-bounce rounded-full bg-ink-300" style={{ animationDelay: "300ms" }} />
                  </span>
                </div>
              </div>
            )}
          </div>

          {/* input */}
          <form
            onSubmit={(e) => { e.preventDefault(); send(input); }}
            className="flex items-center gap-2 border-t border-ink-100 p-3"
          >
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder={session ? t("ai_placeholder", lang) : t("nav_signin", lang)}
              className="flex-1 rounded-full border border-ink-200 bg-ink-50 px-4 py-2.5 text-sm outline-none focus:border-romania-blue focus:bg-white"
            />
            <button type="submit" disabled={busy || !input.trim()} className="grid h-10 w-10 place-items-center rounded-full bg-romania-red text-white transition-transform hover:scale-105 disabled:opacity-50">
              <Send className="h-4 w-4" />
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
