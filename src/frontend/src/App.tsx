import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Slider } from "@/components/ui/slider";
import { Textarea } from "@/components/ui/textarea";
import {
  ChevronDown,
  Download,
  Facebook,
  Gauge,
  Gift,
  Linkedin,
  Mic,
  Music2,
  Play,
  Square,
  Twitter,
  Youtube,
  Zap,
} from "lucide-react";
import { motion } from "motion/react";
import { useEffect, useRef, useState } from "react";

const SAMPLE_TEXT =
  "Welcome to Voice Reader Pro — the most natural, customizable text-to-speech experience right in your browser. Select a voice, adjust the speed and pitch, then hit Speak to hear your text come alive.";

const FEATURES = [
  {
    icon: Mic,
    title: "Multiple Voices",
    desc: "Choose from dozens of high-quality browser voices across many languages and accents.",
  },
  {
    icon: Gauge,
    title: "Adjustable Speed",
    desc: "Control playback rate from 0.5× slow to 2.0× fast — perfect for any listening pace.",
  },
  {
    icon: Music2,
    title: "Pitch Control",
    desc: "Fine-tune the pitch to get a deeper narrator tone or a lighter, energetic voice.",
  },
  {
    icon: Gift,
    title: "Free to Use",
    desc: "Core features are completely free, powered by your browser's built-in speech engine.",
  },
];

const BRAND_BLUE = "oklch(var(--brand-blue))";
const BRAND_BLUE_DARK = "oklch(var(--brand-blue-dark))";
const MUTED = "oklch(var(--muted-foreground))";

function WaveformVisualizer({ isSpeaking }: { isSpeaking: boolean }) {
  const bars = Array.from({ length: 28 }, (_, i) => i);
  return (
    <div className="flex items-center justify-center gap-[3px] h-16">
      {bars.map((i) => (
        <div
          key={i}
          className="w-[3px] rounded-full"
          style={{
            backgroundColor: "oklch(var(--brand-green))",
            height: `${Math.random() * 40 + 10}px`,
            opacity: isSpeaking ? 1 : 0.35,
            animation: isSpeaking
              ? `wave-bar ${0.6 + (i % 5) * 0.12}s ease-in-out infinite`
              : "none",
            animationDelay: `${(i % 7) * 0.08}s`,
            transformOrigin: "center",
          }}
        />
      ))}
    </div>
  );
}

function HeroMockCard({ isSpeaking }: { isSpeaking: boolean }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7, delay: 0.2 }}
      className="rounded-2xl shadow-hero overflow-hidden"
      style={{ background: "#0B1220" }}
    >
      <img
        src="/assets/generated/voice-reader-hero-mockup.dim_520x380.png"
        alt="Voice Reader Pro interface"
        className="w-full object-cover opacity-80"
      />
      <div className="px-6 py-5" style={{ background: "#111827" }}>
        <div className="flex items-center gap-3 mb-4">
          <div
            className="w-8 h-8 rounded-full flex items-center justify-center"
            style={{ background: "oklch(var(--brand-green))" }}
          >
            <Zap size={14} className="text-white" />
          </div>
          <span className="text-sm font-semibold" style={{ color: "#C9D6E8" }}>
            Voice Reader Pro
          </span>
          {isSpeaking && (
            <span
              className="ml-auto text-xs px-2 py-0.5 rounded-full font-medium"
              style={{
                background: "oklch(var(--brand-green) / 0.2)",
                color: "oklch(var(--brand-green))",
              }}
            >
              Speaking…
            </span>
          )}
        </div>
        <WaveformVisualizer isSpeaking={isSpeaking} />
        <div className="mt-4 flex gap-2">
          {["Natural", "English (US)", "1.0×"].map((tag) => (
            <span
              key={tag}
              className="text-xs px-2.5 py-1 rounded-full border"
              style={{ borderColor: "#2A3547", color: "#8898AA" }}
            >
              {tag}
            </span>
          ))}
        </div>
      </div>
    </motion.div>
  );
}

export default function App() {
  const [voices, setVoices] = useState<SpeechSynthesisVoice[]>([]);
  const [selectedVoiceIdx, setSelectedVoiceIdx] = useState("0");
  const [rate, setRate] = useState(1.0);
  const [pitch, setPitch] = useState(1.0);
  const [text, setText] = useState(SAMPLE_TEXT);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const synthRef = useRef(window.speechSynthesis);

  useEffect(() => {
    const synth = synthRef.current;
    const populate = () => {
      const v = synth.getVoices();
      if (v.length) setVoices(v);
    };
    populate();
    synth.onvoiceschanged = populate;
    return () => {
      synth.cancel();
    };
  }, []);

  function speakText() {
    const synth = synthRef.current;
    if (synth.speaking) synth.cancel();
    if (!text.trim()) return;
    const utterance = new SpeechSynthesisUtterance(text);
    if (voices[Number(selectedVoiceIdx)]) {
      utterance.voice = voices[Number(selectedVoiceIdx)];
    }
    utterance.rate = rate;
    utterance.pitch = pitch;
    utterance.onstart = () => setIsSpeaking(true);
    utterance.onend = () => setIsSpeaking(false);
    utterance.onerror = () => setIsSpeaking(false);
    synth.speak(utterance);
  }

  function stopText() {
    synthRef.current.cancel();
    setIsSpeaking(false);
  }

  function downloadAudio() {
    if (!text.trim()) return;
    const url = `https://translate.google.com/translate_tts?ie=UTF-8&q=${encodeURIComponent(text)}&tl=en&client=tw-ob`;
    const a = document.createElement("a");
    a.href = url;
    a.download = "speech.mp3";
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
  }

  function scrollToDemo() {
    document.getElementById("demo")?.scrollIntoView({ behavior: "smooth" });
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-white border-b border-border shadow-xs">
        <div className="max-w-6xl mx-auto px-6 py-4 flex items-center gap-8">
          <div className="flex items-center gap-2 shrink-0">
            <div
              className="w-8 h-8 rounded-lg flex items-center justify-center"
              style={{ background: BRAND_BLUE }}
            >
              <Mic size={16} className="text-white" />
            </div>
            <span className="font-bold text-foreground text-base tracking-tight">
              Voice Reader Pro
            </span>
          </div>
          <nav className="hidden md:flex items-center gap-7 flex-1">
            {["Home", "Features", "Try It", "Support"].map((item) => (
              <a
                key={item}
                href={`#${item.toLowerCase().replace(" ", "-")}`}
                className="text-sm font-medium transition-colors"
                style={{ color: MUTED }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.color = BRAND_BLUE;
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.color = MUTED;
                }}
                data-ocid={`nav.${item.toLowerCase().replace(" ", "-")}.link`}
              >
                {item}
              </a>
            ))}
          </nav>
          <button
            type="button"
            className="ml-auto shrink-0 px-5 py-2 rounded-xl text-sm font-semibold text-white shadow-btn transition-all"
            style={{ background: BRAND_BLUE }}
            onMouseEnter={(e) => {
              e.currentTarget.style.background = BRAND_BLUE_DARK;
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.background = BRAND_BLUE;
            }}
            data-ocid="header.get_pro.button"
          >
            Get Pro
          </button>
        </div>
      </header>

      {/* Hero */}
      <section
        id="home"
        className="max-w-6xl mx-auto px-6 py-20 md:py-28 grid md:grid-cols-2 gap-16 items-center"
      >
        <motion.div
          initial={{ opacity: 0, x: -24 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
        >
          <div
            className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-semibold mb-6"
            style={{
              background: "oklch(var(--brand-blue) / 0.1)",
              color: BRAND_BLUE,
            }}
          >
            <Zap size={12} />
            Powered by Web Speech API
          </div>
          <h1 className="text-5xl md:text-6xl font-extrabold leading-[1.08] tracking-tight text-foreground mb-6">
            Turn any text into natural speech
          </h1>
          <p
            className="text-base leading-relaxed mb-8"
            style={{ color: MUTED }}
          >
            Voice Reader Pro lets you listen to any text right in your browser —
            with multiple voices, adjustable speed, and pitch control. No
            downloads required.
          </p>
          <div className="flex items-center gap-4">
            <button
              type="button"
              onClick={scrollToDemo}
              className="px-6 py-3 rounded-xl font-semibold text-white shadow-btn transition-all"
              style={{ background: BRAND_BLUE }}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = BRAND_BLUE_DARK;
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = BRAND_BLUE;
              }}
              data-ocid="hero.get_started.button"
            >
              Get Started
            </button>
            <a
              href="#features"
              className="flex items-center gap-1.5 text-sm font-medium transition-colors"
              style={{ color: MUTED }}
              data-ocid="hero.see_features.link"
            >
              See features <ChevronDown size={14} />
            </a>
          </div>
        </motion.div>
        <div>
          <HeroMockCard isSpeaking={isSpeaking} />
        </div>
      </section>

      {/* Demo Section */}
      <section
        id="try-it"
        className="py-16 md:py-24"
        style={{ background: "oklch(var(--surface-light))" }}
      >
        <div className="max-w-4xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            id="demo"
            className="bg-white rounded-2xl shadow-card p-8 md:p-10"
          >
            <div className="text-center mb-8">
              <h2 className="text-3xl font-bold text-foreground mb-2">
                Try Voice Reader Online
              </h2>
              <p className="text-sm" style={{ color: MUTED }}>
                Paste any text below and click Speak — no sign-up needed
              </p>
            </div>

            <Textarea
              id="voice-text"
              value={text}
              onChange={(e) => setText(e.target.value)}
              rows={6}
              placeholder="Type or paste your text here…"
              className="w-full text-base resize-none rounded-xl border-border focus-visible:ring-primary/40 mb-8"
              data-ocid="demo.textarea"
            />

            <div className="grid md:grid-cols-[1fr_auto] gap-8 items-start">
              {/* Controls */}
              <div className="space-y-6">
                <div className="space-y-2">
                  <Label className="text-sm font-medium text-foreground">
                    Select Voice
                  </Label>
                  <Select
                    value={selectedVoiceIdx}
                    onValueChange={setSelectedVoiceIdx}
                  >
                    <SelectTrigger
                      className="w-full rounded-xl border-border"
                      data-ocid="demo.voice.select"
                    >
                      <SelectValue placeholder="Choose a voice…" />
                    </SelectTrigger>
                    <SelectContent>
                      {voices.length === 0 ? (
                        <SelectItem value="0">Default Voice</SelectItem>
                      ) : (
                        voices.map((v, i) => (
                          <SelectItem
                            key={`${v.name}-${v.lang}`}
                            value={String(i)}
                          >
                            {v.name} ({v.lang})
                          </SelectItem>
                        ))
                      )}
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <Label className="text-sm font-medium text-foreground">
                      Playback Speed
                    </Label>
                    <span
                      className="text-sm font-semibold tabular-nums"
                      style={{ color: BRAND_BLUE }}
                    >
                      {rate.toFixed(1)}×
                    </span>
                  </div>
                  <Slider
                    min={0.5}
                    max={2.0}
                    step={0.1}
                    value={[rate]}
                    onValueChange={([v]) => setRate(v)}
                    className="w-full"
                    data-ocid="demo.speed.toggle"
                  />
                  <div
                    className="flex justify-between text-xs"
                    style={{ color: MUTED }}
                  >
                    <span>0.5×</span>
                    <span>2.0×</span>
                  </div>
                </div>

                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <Label className="text-sm font-medium text-foreground">
                      Pitch
                    </Label>
                    <span
                      className="text-sm font-semibold tabular-nums"
                      style={{ color: BRAND_BLUE }}
                    >
                      {pitch.toFixed(1)}
                    </span>
                  </div>
                  <Slider
                    min={0}
                    max={2}
                    step={0.1}
                    value={[pitch]}
                    onValueChange={([v]) => setPitch(v)}
                    className="w-full"
                    data-ocid="demo.pitch.toggle"
                  />
                  <div
                    className="flex justify-between text-xs"
                    style={{ color: MUTED }}
                  >
                    <span>Low</span>
                    <span>High</span>
                  </div>
                </div>
              </div>

              {/* Action buttons */}
              <div className="flex md:flex-col gap-6 justify-center items-center">
                <div className="flex flex-col items-center gap-2">
                  <button
                    type="button"
                    onClick={speakText}
                    className="w-20 h-20 rounded-full flex items-center justify-center transition-all shadow-md hover:scale-105 active:scale-95"
                    style={{
                      background: isSpeaking
                        ? "oklch(var(--brand-green-dark))"
                        : "oklch(var(--brand-green))",
                      boxShadow: "0 4px 20px oklch(var(--brand-green) / 0.35)",
                    }}
                    data-ocid="demo.speak.button"
                  >
                    <Play size={28} className="text-white ml-1" fill="white" />
                  </button>
                  <span
                    className="text-xs font-medium"
                    style={{ color: MUTED }}
                  >
                    {isSpeaking ? "Speaking…" : "Speak Text"}
                  </span>
                </div>
                <div className="flex flex-col items-center gap-2">
                  <button
                    type="button"
                    onClick={stopText}
                    className="w-20 h-20 rounded-full flex items-center justify-center transition-all shadow-md hover:scale-105 active:scale-95"
                    style={{
                      background: "oklch(var(--stop-btn))",
                      boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
                    }}
                    data-ocid="demo.stop.button"
                  >
                    <Square
                      size={24}
                      style={{ color: "oklch(var(--stop-btn-icon))" }}
                      fill="oklch(var(--stop-btn-icon))"
                    />
                  </button>
                  <span
                    className="text-xs font-medium"
                    style={{ color: MUTED }}
                  >
                    Stop
                  </span>
                </div>
                <div className="flex flex-col items-center gap-2">
                  <button
                    type="button"
                    onClick={downloadAudio}
                    className="w-20 h-20 rounded-full flex items-center justify-center transition-all shadow-md hover:scale-105 active:scale-95"
                    style={{
                      background: BRAND_BLUE,
                      boxShadow: "0 4px 20px oklch(var(--brand-blue) / 0.35)",
                    }}
                    data-ocid="demo.download.button"
                  >
                    <Download size={24} className="text-white" />
                  </button>
                  <span
                    className="text-xs font-medium"
                    style={{ color: MUTED }}
                  >
                    Download
                  </span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="max-w-6xl mx-auto px-6 py-20 md:py-28">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-14"
        >
          <h2 className="text-3xl font-bold text-foreground mb-3">
            Why Voice Reader Pro?
          </h2>
          <p className="text-base max-w-xl mx-auto" style={{ color: MUTED }}>
            Everything you need to listen smarter — all built into your browser.
          </p>
        </motion.div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {FEATURES.map((f, i) => (
            <motion.div
              key={f.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="bg-white rounded-2xl p-6 shadow-card border border-border"
              data-ocid={`features.item.${i + 1}`}
            >
              <div
                className="w-11 h-11 rounded-xl flex items-center justify-center mb-4"
                style={{ background: "oklch(0.93 0.04 160)" }}
              >
                <f.icon size={20} style={{ color: "oklch(0.52 0.14 160)" }} />
              </div>
              <h3 className="font-semibold text-foreground mb-2">{f.title}</h3>
              <p className="text-sm leading-relaxed" style={{ color: MUTED }}>
                {f.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer style={{ background: "oklch(var(--surface-footer))" }}>
        <div className="max-w-6xl mx-auto px-6 py-14">
          <div className="grid md:grid-cols-4 gap-10 mb-10">
            <div>
              <div className="flex items-center gap-2 mb-3">
                <div
                  className="w-8 h-8 rounded-lg flex items-center justify-center"
                  style={{ background: BRAND_BLUE }}
                >
                  <Mic size={16} className="text-white" />
                </div>
                <span className="font-bold text-foreground">
                  Voice Reader Pro
                </span>
              </div>
              <p className="text-sm leading-relaxed" style={{ color: MUTED }}>
                Browser-native text-to-speech that works everywhere, instantly.
              </p>
            </div>
            {[
              {
                title: "Product",
                links: ["Features", "Pricing", "Download", "Changelog"],
              },
              {
                title: "Resources",
                links: ["Documentation", "API Reference", "Blog", "Status"],
              },
              {
                title: "Legal",
                links: ["Privacy Policy", "Terms of Service", "Cookie Policy"],
              },
            ].map((col) => (
              <div key={col.title}>
                <h4 className="text-sm font-semibold text-foreground mb-4">
                  {col.title}
                </h4>
                <ul className="space-y-2.5">
                  {col.links.map((link) => (
                    <li key={link}>
                      <a
                        href="/"
                        className="text-sm transition-colors"
                        style={{ color: MUTED }}
                        onMouseEnter={(e) => {
                          e.currentTarget.style.color = BRAND_BLUE;
                        }}
                        onMouseLeave={(e) => {
                          e.currentTarget.style.color = MUTED;
                        }}
                      >
                        {link}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <div className="pt-8 border-t border-border flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="text-sm" style={{ color: MUTED }}>
              © {new Date().getFullYear()}.{" "}
              <a
                href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(window.location.hostname)}`}
                className="hover:underline"
                target="_blank"
                rel="noreferrer"
              >
                Built with ♥ using caffeine.ai
              </a>
            </p>
            <div className="flex items-center gap-4">
              {[
                {
                  Icon: Facebook,
                  label: "Facebook",
                  href: "https://facebook.com",
                },
                {
                  Icon: Twitter,
                  label: "Twitter",
                  href: "https://twitter.com",
                },
                {
                  Icon: Youtube,
                  label: "YouTube",
                  href: "https://youtube.com",
                },
                {
                  Icon: Linkedin,
                  label: "LinkedIn",
                  href: "https://linkedin.com",
                },
              ].map(({ Icon, label, href }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  target="_blank"
                  rel="noreferrer"
                  className="transition-colors"
                  style={{ color: MUTED }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.color = BRAND_BLUE;
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.color = MUTED;
                  }}
                >
                  <Icon size={18} />
                </a>
              ))}
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
