import { useEffect, useState } from "react";

export default function WXDAnimated() {
  const [input, setInput] = useState("");
  const [logs, setLogs] = useState([]);
  const [color, setColor] = useState("#ffffff");

  const DB_KEY = "wxd_db_logs";

  useEffect(() => {
    const saved = localStorage.getItem(DB_KEY);
    if (saved) setLogs(JSON.parse(saved));
  }, []);

  const saveDB = (newLogs) => {
    localStorage.setItem(DB_KEY, JSON.stringify(newLogs));
  };

  const addLog = (raw, response) => {
    const updated = [...logs, "> " + raw, response];
    setLogs(updated);
    saveDB(updated);
  };

  const runCommand = async () => {
    const raw = input;
    const cmd = raw.toLowerCase().trim();
    const args = raw.trim().split(" ").slice(1);

    let response = "unknown command";

    if (cmd === "help") response = "commands: hello, clear, red, blue, reset, time, date, echo, sum, wiki";

    else if (cmd === "clear") {
      setLogs([]);
      saveDB([]);
      setInput("");
      return;
    }

    else if (cmd === "hello") response = "system online";

    else if (cmd === "red") setColor("#ff3b3b");

    else if (cmd === "blue") setColor("#3ba7ff");

    else if (cmd === "reset") setColor("#ffffff");

    else if (cmd === "time") response = new Date().toLocaleTimeString();

    else if (cmd === "date") response = new Date().toLocaleDateString();

    else if (cmd.startsWith("echo")) response = raw.slice(5);

    else if (cmd.startsWith("sum")) {
      const a = parseFloat(args[0]);
      const b = parseFloat(args[1]);
      response = !isNaN(a) && !isNaN(b) ? `result: ${a + b}` : "usage: sum 5 10";
    }

    else if (cmd.startsWith("wiki")) {
      const query = args.join(" ");
      try {
        const res = await fetch(
          `https://en.wikipedia.org/api/rest_v1/page/summary/${encodeURIComponent(query)}`
        );
        const data = await res.json();
        response = data.extract || "no info";
      } catch {
        response = "error";
      }
    }

    addLog(raw, response);
    setInput("");
  };

  return (
    <div className="w-screen h-screen flex items-center justify-center bg-gradient-to-br from-[#050816] via-[#0b1220] to-[#050816] overflow-hidden">

      {/* BACKGROUND GLOWS */}
      <div className="absolute w-[600px] h-[600px] bg-cyan-500/10 blur-[120px] rounded-full" />
      <div className="absolute w-[400px] h-[400px] bg-purple-500/10 blur-[120px] rounded-full" />

      <div className="flex gap-28 items-center z-10">

        {/* PANEL */}
        <div className="w-[430px] bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-6">

          <div className="text-cyan-300 text-center mb-3">
            WXD CLOUD SYSTEM
          </div>

          <input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="type command"
            className="w-full p-3 rounded bg-black/40 text-white"
          />

          <button
            onClick={runCommand}
            className="w-full mt-3 py-3 bg-cyan-500 text-black font-bold rounded"
          >
            RUN
          </button>

          <div className="mt-4 h-56 overflow-auto text-xs text-white/80 font-mono">
            {logs.map((l, i) => (
              <div key={i}>{l}</div>
            ))}
          </div>

        </div>

        {/* TITLE */}
        <div
          className="text-9xl font-black tracking-[0.6em] uppercase"
          style={{
            color,
            textShadow: "0 0 30px rgba(0,255,255,0.4)"
          }}
        >
          WXD
        </div>

      </div>
    </div>
  );
}
