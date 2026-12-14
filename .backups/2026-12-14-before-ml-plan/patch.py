import os, re, sys, json
V = sys.argv[1]  # .../Obsidian/obsidian
LT = os.path.join(V, "Life Tracker")

CLOCK = ('const ntClock = v => { if (v === null || v === undefined || v === "") return null; '
         'if (typeof v === "number") { if (v <= 24) return v * 60; if (v >= 1440) return Math.floor(v / 100) * 60 + v % 100; return v; } '
         'const s = v.toFormat ? v.toFormat("HH:mm") : String(v); '
         'const m = s.trim().toLowerCase().replace(/\\s+/g, "").match(/^(\\d{1,2})(?:[:.]?(\\d{2}))?(am|pm)?$/); if (!m) return null; '
         'let h = +m[1], mi = +(m[2] || 0); if (h > 23 || mi > 59) return null; '
         'if (m[3] === "pm" && h < 12) h += 12; if (m[3] === "am" && h === 12) h = 0; return h * 60 + mi; };')
SLEEPH = ('const ntSleepH = p => { if (!p) return 0; const a = ntClock(p.sleep_time), b = ntClock(p.wake_time); '
          'if (a !== null && b !== null) { let d = b - a; if (d <= 0) d += 1440; return Math.round(d / 6) / 10; } '
          'return Number(p.sleep_hours) || 0; };')
ON = 'const ntOn = (p, h) => h === "sleep" ? (p.sleep === true || ntSleepH(p) >= 7) : p[h] === true;'
HELP = "// sleep: hours come from sleep_time + wake_time (older notes: sleep_hours)\n" + CLOCK + "\n" + SLEEPH + "\n" + ON + "\n"

def repl(s):
    s = s.replace("p && p[h] === true", "p && ntOn(p, h)")
    s = s.replace("p[h] === true", "ntOn(p, h)")
    s = s.replace("p=>p[h]===true", "p=>ntOn(p,h)")
    s = s.replace("Number(p.sleep_hours) || 0", "ntSleepH(p)")
    s = s.replace("Number(d.sleep_hours) || 0", "ntSleepH(d)")
    s = s.replace("Enter <code>sleep_hours</code> in a day's Properties (for example <code>7.5</code>).",
                  "Fill in <code>sleep_time</code> (bedtime) and <code>wake_time</code> in each day's Properties, e.g. <code>23:30</code> and <code>05:30</code>. Hours are calculated; older notes use <code>sleep_hours</code>.")
    return s

def patch_md(path):
    s = open(path).read()
    if "ntSleepH = p" in s:
        return "already"
    t = repl(s)
    if t == s:
        return "nochange"
    out, i = [], 0
    for m in re.finditer(r"```dataviewjs\n(.*?)```", t, re.S):
        out.append(t[i:m.start()])
        body = m.group(1)
        if "ntOn(" in body or "ntSleepH(" in body:
            body = HELP + body
        out.append("```dataviewjs\n" + body + "```")
        i = m.end()
    out.append(t[i:])
    open(path, "w").write("".join(out))
    return "patched"

files = ["Command Center.md"]
files += [os.path.join("Life Tracker", f) for f in ["🏠 Home.md", "📅 Monthly Tracker.md", "Journal/📆 Weekly Review.md", "Journal/🗓️ Monthly Review.md", "Templates/Weekly Plan.md", "Templates/Monthly Plan.md"]]
for root, _, fs in os.walk(os.path.join(LT, "Journal/Plans")):
    files += [os.path.relpath(os.path.join(root, f), V) for f in fs if f.endswith(".md")]
for f in files:
    print(f, patch_md(os.path.join(V, f)))

# view.js
vp = os.path.join(LT, "_views/nt/view.js")
s = open(vp).read()
if "ntSleepH = p" not in s:
    s = repl(s)
    s = s.replace("const HABITS = [", HELP + "const HABITS = [", 1)
    open(vp, "w").write(s)
    print("view.js patched")

# Command Center + Home: last-night card shows bed/wake times, add bedtime/wake averages
for f in ["Command Center.md", "Life Tracker/🏠 Home.md"]:
    p = os.path.join(V, f); s = open(p).read()
    old = '["Last night", last ? fmtH(hrs(last)) : "—", last ? (hrs(last) >= 7 ? "✅ 7h+ goal met" : "below 7h goal") : "no entry yet"],'
    new = ('["Last night", last ? fmtH(hrs(last)) : "—", last ? ((last.sleep_time && last.wake_time) ? `${last.sleep_time} → ${last.wake_time} · ` : "") + (hrs(last) >= 7 ? "✅ 7h+ goal met" : "below 7h goal") : "no entry yet"],\n'
           '  (() => { const xs = days.where(p => p.date >= weekStart && p.date <= today).array().map(p => ntClock(p.sleep_time)).filter(v => v !== null).map(v => v < 720 ? v + 1440 : v); if (!xs.length) return ["Avg bedtime (week)", "—", "log sleep_time"]; const r = Math.round(xs.reduce((s, v) => s + v, 0) / xs.length), a = r % 1440; return ["Avg bedtime (week)", `${String(Math.floor(a / 60)).padStart(2, "0")}:${String(a % 60).padStart(2, "0")}`, r <= 23 * 60 ? "✅ on target (by 23:00)" : "later than 23:00 goal"]; })(),\n'
           '  (() => { const xs = days.where(p => p.date >= weekStart && p.date <= today).array().map(p => ntClock(p.wake_time)).filter(v => v !== null); if (!xs.length) return ["Avg wake-up (week)", "—", "log wake_time"]; const a = Math.round(xs.reduce((s, v) => s + v, 0) / xs.length); return ["Avg wake-up (week)", `${String(Math.floor(a / 60)).padStart(2, "0")}:${String(a % 60).padStart(2, "0")}`, `${xs.length} mornings logged`]; })(),')
    if old in s and "Avg bedtime (week)" not in s:
        s = s.replace(old, new); open(p, "w").write(s); print(f, "cards added")

# Command Center: mission + Learn today + nav
p = os.path.join(V, "Command Center.md"); s = open(p).read()
s = s.replace("**Mission:** a funded PhD abroad (Fall 2028 intake). Everything you track, plan and study starts here.",
              "**Mission now:** a remote ML / AI engineer role by May 2027 → [[ML Job Plan]]. **Long-term:** a funded PhD abroad (Fall 2028 intake). Everything you track, plan and study starts here.")
if "## 📘 Learn today" not in s:
    s = s.replace("📆 [[📆 Weekly Review]] · 🗓️ [[🗓️ Monthly Review]]\n",
                  "📆 [[📆 Weekly Review]] · 🗓️ [[🗓️ Monthly Review]]\n\n## 📘 Learn today · [[ML Job Plan]]\n```dataviewjs\nawait dv.view(\"obsidian/ML Job Plan/_views/today\", {})\n```\n", 1)
if '"ML Job Plan", name' not in s:
    s = s.replace('  { icon: "🧩", page: "DSA Roadmap Home"', '  { icon: "🚀", page: "ML Job Plan", name: "ML Job Plan", desc: "22-week plan to a remote AI job" },\n  { icon: "🧩", page: "DSA Roadmap Home"', 1)
s = s.replace("- **Roadmaps:** [[DSA Roadmap Home]]", "- **Roadmaps:** [[ML Job Plan]] · [[DSA Roadmap Home]]", 1)
open(p, "w").write(s)

# Home nav
p = os.path.join(LT, "🏠 Home.md"); s = open(p).read()
if '"ML Job Plan", name' not in s and '{ icon: "🧩", page: "DSA Roadmap Home"' in s:
    s = s.replace('{ icon: "🧩", page: "DSA Roadmap Home"', '{ icon: "🚀", page: "ML Job Plan", name: "ML Job Plan", desc: "22-week plan to a remote AI job" },\n  { icon: "🧩", page: "DSA Roadmap Home"', 1)
    open(p, "w").write(s)

# Applications heading
p = os.path.join(LT, "Applications.md"); s = open(p).read()
s = s.replace("## Internships & jobs\n", "## Remote jobs, internships & freelance\nOne note per application in `Applications/Internships/` (copy [[EXAMPLE Remote AI Engineer]]). `kind`: remote-job · internship · freelance.\n", 1)
open(p, "w").write(s)

# types.json
tp = os.path.join(os.path.dirname(V), ".obsidian/types.json")
j = json.load(open(tp))
j["types"].update({"sleep_time": "text", "wake_time": "text", "jobs_applied": "number"})
json.dump(j, open(tp, "w"), indent=2)
print("done")
