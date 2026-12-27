const projetos = [
  { nome: "Delta Bank", stack: "Go · PostgreSQL · Docker",
    desc: "API bancária com contas, transferências e transações ACID. Clean Architecture e autenticação: a parte do sistema que não pode quebrar.",
    link: "https://github.com/developer-freitas/Delta-Bank-Backend-In-Golang" },
  { nome: "TALON", stack: "TypeScript · ESP32 · Tempo real",
    desc: "Rastreamento em tempo real com telemetria IoT: dado chegando, sendo gravado e aparecendo no dashboard sem atrasar.",
    link: "https://github.com/developer-freitas/TALON" },
  { nome: "Armaggedon", stack: "Backend · API REST · Banco de dados",
    desc: "Sistema com API, banco de dados e painel de acompanhamento, construído de ponta a ponta e publicado.",
    link: "https://github.com/developer-freitas/Armaggedon" },
  { nome: "Modo Foco", stack: "Python · CI/CD · Testes",
    desc: "Aplicativo Windows publicado com dezenas de releases: lista fechada de segurança, RAM medida, atualização com permissão e testes automatizados.",
    link: "https://developer-freitas.github.io/Modo-Foco/" },
];

const numeros: [string, string][] = [
  ["Top 2,4%", "OBI 2025 · 165º entre 6.762"],
  ["B2", "Inglês EF SET · leitura C2"],
  ["35+", "Releases publicadas"],
  ["4", "Projetos na vitrine"],
];

const skills: [string, string][] = [
  ["01 · Backend", "Go, Node.js, TypeScript, APIs REST"],
  ["02 · Banco de dados", "PostgreSQL, SQL, transações ACID"],
  ["03 · Infraestrutura", "Docker, GitHub Actions, Vercel, Railway"],
  ["04 · Qualidade", "Testes automatizados, revisão de risco"],
  ["05 · Tempo real e IoT", "Telemetria ESP32, dashboards ao vivo"],
];

const nav = [["Sobre", "#sobre"], ["Projetos", "#projetos"],
             ["Skills", "#skills"], ["Formação", "#formacao"],
             ["Contato", "#contato"]] as const;

export default function Home() {
  return (
    <main style={{ background: "#07070c", color: "#fafafa", minHeight: "100vh",
                   fontFamily: "system-ui, sans-serif" }}>
      <header style={{ position: "sticky", top: 0, zIndex: 10,
                       background: "rgba(7,7,12,.88)", backdropFilter: "blur(10px)",
                       borderBottom: "1px solid #1f1f2b" }}>
        <div style={{ maxWidth: 1040, margin: "0 auto", padding: "16px 24px",
                      display: "flex", justifyContent: "space-between",
                      alignItems: "center", flexWrap: "wrap", gap: 12 }}>
          <strong style={{ fontFamily: "monospace", fontSize: 19 }}>
            {"<JF />"}<span style={{ color: "#e879f9" }}>.</span>
          </strong>
          <nav style={{ display: "flex", gap: 22, flexWrap: "wrap" }}>
            {nav.map(([n, h]) => (
              <a key={n} href={h} style={{ color: "#d4d4d8", textDecoration: "none",
                                           fontSize: 15 }}>{n}</a>
            ))}
          </nav>
        </div>
      </header>

      <div style={{ maxWidth: 1040, margin: "0 auto", padding: "0 24px" }}>
        <section style={{ padding: "96px 0 80px",
                          background: "radial-gradient(640px 320px at 18% 0%, rgba(192,38,211,.28), transparent 65%)" }}>
          <p style={{ color: "#e879f9", fontFamily: "monospace",
                      letterSpacing: 3, fontSize: 14 }}>
            MANAUS, AM · REMOTO PARA TODO O BRASIL
          </p>
          <h1 style={{ fontSize: "clamp(52px,9vw,96px)", lineHeight: .98,
                       margin: "18px 0 10px", fontWeight: 900,
                       letterSpacing: -2 }}>
            Josué<br />Freitas<span style={{ color: "#e879f9" }}>.</span>
          </h1>
          <h2 style={{ fontSize: "clamp(22px,3.4vw,32px)", color: "#e879f9",
                       margin: "0 0 22px", fontWeight: 700 }}>
            Desenvolvedor Backend Júnior
          </h2>
          <p style={{ fontSize: 20, lineHeight: 1.6, color: "#d4d4d8",
                      maxWidth: 640 }}>
            Eu construo a parte do sistema que não pode quebrar: API, banco
            de dados, transação e dado em tempo real.
          </p>
          <div style={{ display: "flex", gap: 10, flexWrap: "wrap", margin: "26px 0 34px" }}>
            {["Go", "PostgreSQL", "Docker", "Node.js", "TypeScript", "APIs REST"].map((s) => (
              <span key={s} style={{ border: "1px solid #3b0764", color: "#f0abfc",
                                     padding: "6px 14px", borderRadius: 999,
                                     fontFamily: "monospace", fontSize: 13 }}>{s}</span>
            ))}
          </div>
          <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
            <a href="#projetos" style={primario}>VER MEU TRABALHO</a>
            <a href="/curriculo.pdf" style={secundario}>BAIXAR CURRÍCULO</a>
          </div>
          <p style={{ marginTop: 26, color: "#a1a1aa" }}>
            <a href="https://github.com/developer-freitas" style={link}>GitHub</a>
            {"  ·  "}
            <a href="https://linkedin.com/in/dev-freitas" style={link}>LinkedIn</a>
            {"  ·  "}
            <a href="mailto:freitascontactdev@gmail.com" style={link}>E-mail</a>
          </p>
        </section>

        <section id="sobre" style={secao}>
          <p style={rotulo}>01 · SOBRE</p>
          <div style={{ display: "grid", gap: 36,
                        gridTemplateColumns: "repeat(auto-fit,minmax(300px,1fr))" }}>
            <p style={{ fontSize: 19, lineHeight: 1.75, color: "#e4e4e7", margin: 0 }}>
              Técnico em Informática pela Fundação Matias Machline, em Manaus.
              Aprendo construindo sistema de verdade e publicando: API bancária
              em Go, telemetria em tempo real e um aplicativo Windows com
              dezenas de releases e usuários. Meu foco é backend, e meu
              critério é simples: funcionar, medir e não quebrar o que já
              está de pé.
            </p>
            <div>
              <p style={{ ...rotulo, marginTop: 0 }}>EM NÚMEROS</p>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14 }}>
                {numeros.map(([n, d]) => (
                  <div key={n} style={card}>
                    <div style={{ fontSize: 34, fontWeight: 900, color: "#e879f9" }}>{n}</div>
                    <div style={{ color: "#a1a1aa", marginTop: 6, lineHeight: 1.45 }}>{d}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section id="projetos" style={secao}>
          <p style={rotulo}>02 · PROJETOS</p>
          <div style={{ display: "grid", gap: 16,
                        gridTemplateColumns: "repeat(auto-fit,minmax(300px,1fr))" }}>
            {projetos.map((p) => (
              <article key={p.nome} style={card}>
                <h3 style={{ fontSize: 26, margin: "0 0 6px" }}>{p.nome}</h3>
                <p style={{ color: "#e879f9", fontFamily: "monospace",
                            fontSize: 13, margin: "0 0 14px" }}>{p.stack}</p>
                <p style={{ color: "#d4d4d8", lineHeight: 1.65 }}>{p.desc}</p>
                <a href={p.link} style={{ ...link, fontWeight: 700 }}>Ver projeto →</a>
              </article>
            ))}
          </div>
        </section>

        <section id="skills" style={secao}>
          <p style={rotulo}>03 · SKILLS</p>
          <div style={{ display: "grid", gap: 0 }}>
            {skills.map(([k, v]) => (
              <div key={k} style={{ display: "flex", gap: 20, flexWrap: "wrap",
                                    padding: "18px 0", borderBottom: "1px solid #1f1f2b" }}>
                <strong style={{ minWidth: 230, fontSize: 18 }}>{k}</strong>
                <span style={{ color: "#d4d4d8", fontSize: 17 }}>{v}</span>
              </div>
            ))}
          </div>
        </section>

        <section id="formacao" style={secao}>
          <p style={rotulo}>04 · FORMAÇÃO E PROVAS</p>
          <ul style={{ color: "#e4e4e7", lineHeight: 2, fontSize: 18,
                       paddingLeft: 22, margin: 0 }}>
            <li>Técnico em Informática, Fundação Matias Machline, concluído em 2026</li>
            <li>OBI 2025: 165º entre 6.762, Programação Nível 2, top 2,4%</li>
            <li>Prêmio Inovação em Robótica de Resgate, OBR 2026 (AM)</li>
            <li>Bolsa de Iniciação Científica Jr. CNPq, PIC/OBMEP</li>
            <li>Inglês B2 certificado pelo EF SET, leitura C2</li>
          </ul>
        </section>

        <section id="contato" style={{ ...secao, borderBottom: "none" }}>
          <p style={rotulo}>05 · CONTATO</p>
          <h3 style={{ fontSize: "clamp(34px,6vw,56px)", margin: "0 0 16px",
                       fontWeight: 900, letterSpacing: -1 }}>
            Vamos conversar<span style={{ color: "#e879f9" }}>.</span>
          </h3>
          <p style={{ fontSize: 19, color: "#d4d4d8", lineHeight: 1.65, maxWidth: 620 }}>
            Buscando vaga backend júnior, remota ou em Manaus.
          </p>
          <p style={{ fontSize: 20 }}>
            <a href="mailto:freitascontactdev@gmail.com" style={{ ...link, fontWeight: 700 }}>
              freitascontactdev@gmail.com
            </a>
          </p>
          <div style={{ display: "flex", gap: 12, flexWrap: "wrap", marginTop: 24 }}>
            <a href="/curriculo.pdf" style={primario}>BAIXAR CURRÍCULO</a>
            <a href="https://linkedin.com/in/dev-freitas" style={secundario}>LINKEDIN</a>
          </div>
        </section>

        <footer style={{ borderTop: "1px solid #1f1f2b", padding: "28px 0 44px",
                         color: "#71717a", display: "flex",
                         justifyContent: "space-between", flexWrap: "wrap", gap: 10 }}>
          <span>© 2026 Josué Freitas</span>
          <span style={{ fontFamily: "monospace" }}>Manaus · Brasil</span>
        </footer>
      </div>
    </main>
  );
}

const primario: React.CSSProperties = {
  background: "#c026d3", color: "#fff", padding: "14px 28px",
  borderRadius: 12, textDecoration: "none", fontWeight: 800,
  letterSpacing: 1, fontSize: 14,
};
const secundario: React.CSSProperties = {
  border: "1px solid #52525b", color: "#fafafa", padding: "14px 28px",
  borderRadius: 12, textDecoration: "none", fontWeight: 800,
  letterSpacing: 1, fontSize: 14,
};
const card: React.CSSProperties = {
  background: "linear-gradient(160deg,#12121c,#0a0a12)",
  border: "1px solid #26263a", borderRadius: 18, padding: 26,
};
const secao: React.CSSProperties = {
  padding: "72px 0", borderTop: "1px solid #1f1f2b",
};
const rotulo: React.CSSProperties = {
  color: "#e879f9", fontFamily: "monospace", letterSpacing: 3,
  fontSize: 13, margin: "0 0 30px",
};
const link: React.CSSProperties = { color: "#f0abfc", textDecoration: "none" };
