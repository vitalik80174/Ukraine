#!/usr/bin/env python3
"""Send a command to the tablet's «Пульт» app.

The tablet watches the branch «pult» of this repository; each command is one commit with command.json.
Usage (from the repo root):
  python3 tools/pult.py "Розбуди й відкрий Вікно" wake open:ua.nebo.vikno
  python3 tools/pult.py "Привітання" wake volume:40 'say:Доброго ранку!' 'show:Доброго ранку!'
  python3 tools/pult.py "Сирий JSON" --json '[{"do":"open","app":"YouTube"}]'
Actions: wake | open:<package or app name> | url:<https://…> | volume:<0-100> | say:<text> | show:<text>
         | home | awake:<minutes, 0 = stop> | wait:<ms>
         | brightness:<0-100|auto> | torch:on | torch:on:<minutes> | torch:off | torch:blink[:<times>]
         | find | find:<seconds> | find:<seconds>:<text>   («Знайди планшет»: будильник + ліхтарик + «Я тут!»)
         | unschedule:<name>  (unschedule:* — очистити весь розклад)
The tablet skips commands older than 10 minutes, so send them right when needed.

«Розклад» — те саме, але планшет виконуватиме сам у вказаний час (навіть без інтернету):
  python3 tools/pult.py "Ранок" --at 07:00 --days будні wake open:ua.nebo.vikno 'say:Доброго ранку!'
  python3 tools/pult.py "Нагадування" --at 18:30 --date 2026-12-01 'show:Забрати посилку'
  --days: щодня (типово) | будні | вихідні | 1-5 | пн,ср,пт ;  --date РРРР-ММ-ДД — один раз.
  Розклад із такою ж назвою замінюється. Назва — перший аргумент.
"""
import json, subprocess, sys, tempfile, uuid, os
from datetime import datetime, timezone

def git(*a, inp=None, env=None):
    r = subprocess.run(["git", *a], input=inp, capture_output=True, text=True, env=env)
    if r.returncode: raise SystemExit(f"git {' '.join(a)}: {r.stderr.strip()}")
    return r.stdout.strip()

def parse(tok):
    if ":" not in tok: return {"do": tok}
    k, v = tok.split(":", 1)
    if k in ("volume", "awake"): return {"do": k, ("level" if k == "volume" else "minutes"): int(v)}
    if k == "wait": return {"do": "wait", "ms": int(v)}
    if k == "open": return {"do": "open", "app": v}
    if k == "url": return {"do": "url", "url": v}
    if k == "unschedule": return {"do": "unschedule", "name": v}
    if k == "brightness": return {"do": "brightness", "level": v}
    if k == "find":
        secs, _, text = v.partition(":")
        a = {"do": "find", "seconds": int(secs or 30)}
        if text: a["text"] = text
        return a
    if k == "torch":
        mode, _, n = v.partition(":")
        a = {"do": "torch", "mode": mode or "on"}
        if n: a["times" if mode == "blink" else "minutes"] = int(n)
        return a
    return {"do": k, "text": v}

def main():
    if len(sys.argv) < 3: raise SystemExit(__doc__)
    title = sys.argv[1]
    args = sys.argv[2:]
    plan = {}
    while args and args[0] in ("--at", "--days", "--date"):
        if len(args) < 2: raise SystemExit(f"{args[0]}: бракує значення")
        plan[args[0][2:]] = args[1]; args = args[2:]
    if not args: raise SystemExit(__doc__)
    actions = json.loads(args[1]) if args[0] == "--json" else [parse(t) for t in args]
    if plan:
        if "at" not in plan: raise SystemExit("для розкладу потрібен --at ГГ:ХХ")
        p = {"do": "schedule", "name": title, "time": plan["at"], "actions": actions}
        if "days" in plan: p["days"] = plan["days"]
        if "date" in plan: p["date"] = plan["date"]
        actions = [p]
        title = f"Розклад: {title} о {plan['at']}"
    now = datetime.now(timezone.utc).strftime("%Y-%m-%dT%H:%M:%SZ")
    cmd = {"id": now + "-" + uuid.uuid4().hex[:6], "sent": now, "say": title, "actions": actions}
    body = json.dumps(cmd, ensure_ascii=False, indent=1) + "\n"
    subprocess.run(["git", "fetch", "-q", "origin", "+refs/heads/pult:refs/remotes/origin/pult"], capture_output=True)
    parent = subprocess.run(["git", "rev-parse", "-q", "--verify", "refs/remotes/origin/pult"], capture_output=True, text=True).stdout.strip()
    blob = git("hash-object", "-w", "--stdin", inp=body)
    tree = git("mktree", inp=f"100644 blob {blob}\tcommand.json\n")
    msg = f"Пульт: {title}\n\nCo-Authored-By: Claude <noreply@anthropic.com>\n"
    commit = git("commit-tree", tree, *(["-p", parent] if parent else []), "-m", msg)
    git("push", "-q", "origin", f"{commit}:refs/heads/pult")
    subprocess.run(["git", "update-ref", "refs/remotes/origin/pult", commit])
    print("надіслано:", json.dumps(cmd, ensure_ascii=False))

main()
