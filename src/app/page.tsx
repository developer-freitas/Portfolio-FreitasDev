const projetos = [
  {
    nome: "Delta Bank",
    desc: "API bancária em Go com PostgreSQL: contas, transferências e transações ACID, Clean Architecture e autenticação. A parte do sistema que não pode quebrar.",
    stack: "Go · PostgreSQL · Docker",
    link: "https://github.com/developer-freitas/Delta-Bank-Backend-In-Golang",
  },
  {
    nome: "TALON",
    desc: "Rastreamento em tempo real com telemetria IoT e dashboard: dado chegando, sendo gravado e aparecendo na tela sem atrasar.",
    stack: "TypeScript · ESP32 · Tempo real",
    link: "https://github.com/developer-freitas/TALON",
  },
  {
    nome: "Armaggedon",
    desc: "Sistema com API, banco de dados e painel de acompanhamento, construído de ponta a ponta e publicado.",
    stack: "Backend · API REST · Banco de dados",
    link: "https://github.com/developer-freitas/Armaggedon",
  },
  {
    nome: "Modo Foco",
    desc: "Aplicativo Windows publicado com dezenas de releases: fecha o que distrai com lista fechada de segurança, mede a RAM liberada e atualiza pedindo permissão. Código aberto e testes automatizados.",
    stack: "Python · CI/CD · Testes",
    link: "https://developer-freitas.github.io/Modo-Foco/",
  },
];

const numeros = [
  ["Top 2,4%", "OBI 2025, 165º entre 6.762"],
  ["B2", "Inglês certificado EF SET, leitura C2"],
  ["35+", "Releases publicadas do Modo Foco"],
  ["Manaus", "Remoto para todo o Brasil"],
];

const skills: [string, string][] = [
  ["Backend", "Go, Node.js, TypeScript, APIs REST"],
  ["Banco de dados", "PostgreSQL, SQL, transações"],
  ["Infraestrutura", "Docker, GitHub Actions, Vercel, Railway"],
  ["Qualidade", "Testes automatizados, revisão de risco"],
];

export default function Home() {
  return (
    <main style={{ background: "#050508", color: "#f4f4f5", minHeight: "100vh",
                   fontFamily: "system-ui, sans-serif" }}>
      <div style={{ maxWidth: 880, margin: "0 auto", padding: "64px 24px" }}>
        <p style={{ color: "#c026d3", fontFamily: "monospace", letterSpacing: 2 }}>
          MANAUS, AM · REMOTO
        </p>
        <h1 style={{ fontSize: 56, margin: "12px 0 4px", lineHeight: 1.05 }}>
          Josué Freitas
        </h1>
        <h2 style={{ fontSize: 26, color: "#e879f9", margin: "0 0 20px" }}>
          Desenvolvedor Backend Júnior
        </h2>
        <p style={{ fontSize: 19, lineHeight: 1.6, color: "#d4d4d8", maxWidth: 640 }}>
          Eu construo a parte do sistema que não pode quebrar: API, banco de
          dados, transação e dado em tempo real.
        </p>
        <div style={{ display: "flex", gap: 12, flexWrap: "wrap", margin: "28px 0 56px" }}>
          <a href="https://github.com/developer-freitas" style={botao}>GitHub</a>
          <a href="https://linkedin.com/in/dev-freitas" style={botao}>LinkedIn</a>
          <a href="mailto:freitascontactdev@gmail.com" style={botao}>E-mail</a>
          <a href="/curriculo.pdf" style={botao}>Baixar currículo</a>
        </div>

        <section style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(170px,1fr))",
                          gap: 14, marginBottom: 64 }}>
          {numeros.map(([n, d]) => (
            <div key={n} style={card}>
              <div style={{ fontSize: 30, fontWeight: 800, color: "#e879f9" }}>{n}</div>
              <div style={{ color: "#a1a1aa", marginTop: 6, lineHeight: 1.45 }}>{d}</div>
            </div>
          ))}
        </section>

        <h3 style={titulo}>Projetos</h3>
        <section style={{ display: "grid", gap: 14, marginBottom: 64 }}>
          {projetos.map((p) => (
            <article key={p.nome} style={card}>
              <div style={{ display: "flex", justifyContent: "space-between",
                            flexWrap: "wrap", gap: 8 }}>
                <strong style={{ fontSize: 21 }}>{p.nome}</strong>
                <span style={{ color: "#c026d3", fontFamily: "monospace", fontSize: 13 }}>
                  {p.stack}
                </span>
              </div>
              <p style={{ color: "#d4d4d8", lineHeight: 1.6 }}>{p.desc}</p>
              <a href={p.link} style={{ color: "#e879f9" }}>Ver projeto →</a>
            </article>
          ))}
        </section>

        <h3 style={titulo}>Stack</h3>
        <section style={{ display: "grid", gap: 10, marginBottom: 64 }}>
          {skills.map(([k, v]) => (
            <div key={k} style={{ display: "flex", gap: 16, flexWrap: "wrap" }}>
              <strong style={{ minWidth: 150, color: "#e879f9" }}>{k}</strong>
              <span style={{ color: "#d4d4d8" }}>{v}</span>
            </div>
          ))}
        </section>

        <h3 style={titulo}>Formação e provas</h3>
        <ul style={{ color: "#d4d4d8", lineHeight: 1.9, paddingLeft: 20, marginBottom: 64 }}>
          <li>Técnico em Informática, Fundação Matias Machline, concluído em 2026</li>
          <li>OBI 2025: 165º entre 6.762, Programação Nível 2</li>
          <li>Prêmio Inovação em Robótica de Resgate, OBR 2026 (AM)</li>
          <li>Bolsa de Iniciação Científica Jr. CNPq, PIC/OBMEP</li>
          <li>Inglês B2 certificado pelo EF SET, leitura C2</li>
        </ul>

        <footer style={{ borderTop: "1px solid #27272a", paddingTop: 28,
                         color: "#a1a1aa", lineHeight: 1.7 }}>
          Buscando vaga backend júnior, remota ou em Manaus.{" "}
          <a href="mailto:freitascontactdev@gmail.com" style={{ color: "#e879f9" }}>
            freitascontactdev@gmail.com
          </a>
        </footer>
      </div>
    </main>
  );
}

const botao: React.CSSProperties = {
  background: "#a21caf", color: "#fff", padding: "11px 22px",
  borderRadius: 10, textDecoration: "none", fontWeight: 700,
};
const card: React.CSSProperties = {
  background: "#0c0c12", border: "1px solid #27272a",
  borderRadius: 14, padding: 22,
};
const titulo: React.CSSProperties = {
  fontSize: 28, margin: "0 0 20px", textTransform: "uppercase",
  letterSpacing: 1,
};
