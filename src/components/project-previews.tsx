import { TypeLines } from "@/components/motion";
import type { ProjectPreview } from "@/lib/data";

/* Live HTML previews of each tool's own interface, filled with demonstration
   data (documentation IP ranges and example names), never real targets. */

function Bar({ title, live }: { title: string; live?: boolean }) {
  return (
    <div className="preview-bar">
      <span className="preview-dots" aria-hidden="true">
        <i />
        <i />
        <i />
      </span>
      <span>{title}</span>
      {live ? <span className="live">live</span> : <span />}
    </div>
  );
}

function Siem() {
  const rows = [
    ["Safari", "www.apple.com", "US", "1.2 MB"],
    ["Slack", "edge.slack.com", "US", "418 KB"],
    ["Spotify", "audio-fa.scdn.co", "SE", "6.8 MB"],
    ["Mail", "imap.mail.me.com", "US", "264 KB"],
    ["Code Helper", "api.github.com", "US", "88 KB"],
    ["python3", "203.0.113.24", "NL", "92 KB"],
  ];
  return (
    <>
      <Bar title="MAC SIEM · connections" live />
      <table className="ui-table">
        <thead>
          <tr>
            <th>App</th>
            <th>Remote host</th>
            <th>Country</th>
            <th>Sent</th>
          </tr>
        </thead>
        <tbody>
          {rows.map(([app, host, cc, b]) => (
            <tr key={app}>
              <td>{app}</td>
              <td className="muted-ui">{host}</td>
              <td>{cc}</td>
              <td>{b}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <div className="ui-alert">
        <span className="sev">MEDIUM</span>
        <span>new_destination</span> python3 → 203.0.113.24
      </div>
    </>
  );
}

function Osint() {
  const rows: [string, string, string][] = [
    ["GitHub", "found", "ok"],
    ["Reddit", "found", "ok"],
    ["Instagram", "not found", "muted-ui"],
    ["Steam", "found", "ok"],
    ["Breach signals", "2 sources", "warn"],
  ];
  return (
    <>
      <Bar title="OSINT tracker · scan" />
      <div className="ui-input">username: jdoe_example</div>
      <TypeLines>
        {rows.map(([k, v, c]) => (
          <div className="ui-row" key={k}>
            <span>{k}</span>
            <span className={c}>{v}</span>
          </div>
        ))}
      </TypeLines>
    </>
  );
}

function Mobile() {
  return (
    <>
      <Bar title="Secure App · iOS and Android" />
      <div className="phone">
        <div className="phone-notch" />
        <div className="phone-check">
          <span>URL scan</span>
          <span className="ok">Safe</span>
        </div>
        <div className="phone-check">
          <span>Email breach</span>
          <span className="warn">1 found</span>
        </div>
        <div className="phone-check">
          <span>Screen lock</span>
          <span className="ok">On</span>
        </div>
        <div className="phone-check">
          <span>OS update</span>
          <span className="bad">Due</span>
        </div>
      </div>
    </>
  );
}

function Adb() {
  return (
    <>
      <Bar title="rato_daku · adb" />
      <TypeLines className="adb-lines">
        {[
          <span key="c">$ ./rato_daku.sh --device emulator-5554</span>,
          <span key="1" className="bad">[!] USB debugging enabled</span>,
          <span key="2" className="warn">[!] Install from unknown sources allowed</span>,
          <span key="3" className="ok">[ok] Screen lock configured</span>,
          <span key="4" className="ok">[ok] Device encryption on</span>,
          <span key="5" className="muted-ui">4 checks · 2 findings</span>,
        ]}
      </TypeLines>
    </>
  );
}

const labels: Record<ProjectPreview, string> = {
  siem: "Example MAC SIEM connection list with a medium-severity new-destination alert",
  osint: "Example OSINT tracker scan results for a sample username",
  mobile: "Example Secure App check list on a phone",
  adb: "Example Rato Daku terminal output listing Android security findings",
};

export function ProjectPreviewPanel({ kind }: { kind: ProjectPreview }) {
  return (
    <div className="preview" role="img" aria-label={labels[kind]}>
      {kind === "siem" && <Siem />}
      {kind === "osint" && <Osint />}
      {kind === "mobile" && <Mobile />}
      {kind === "adb" && <Adb />}
    </div>
  );
}
