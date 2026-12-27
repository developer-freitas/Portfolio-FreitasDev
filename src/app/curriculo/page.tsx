export default function Curriculo() {
  return (
    <main style={{ background: "#fff", color: "#111", minHeight: "100vh",
                   fontFamily: "system-ui, sans-serif" }}>
      <div style={{ maxWidth: 760, margin: "0 auto", padding: "48px 24px",
                    lineHeight: 1.65 }}>
        <h1 style={{ marginBottom: 4 }}>Josué Gabriel Freitas da Silva</h1>
        <p><strong>Desenvolvedor Backend Júnior</strong> · Manaus, AM · remoto<br />
        freitascontactdev@gmail.com · github.com/developer-freitas ·
        linkedin.com/in/dev-freitas</p>
        <p>Eu construo a parte do sistema que não pode quebrar: API, banco de
        dados, transação e dado em tempo real.</p>
        <h2>Projetos</h2>
        <ul>
          <li><strong>Delta Bank</strong>: API bancária em Go e PostgreSQL,
          transações ACID, Clean Architecture.</li>
          <li><strong>TALON</strong>: rastreamento em tempo real com telemetria IoT.</li>
          <li><strong>Armaggedon</strong>: sistema com API, banco de dados e painel.</li>
          <li><strong>Modo Foco</strong>: aplicativo Windows publicado, dezenas de
          releases, testes automatizados e CI/CD.</li>
        </ul>
        <h2>Stack</h2>
        <p>Go · Node.js · TypeScript · PostgreSQL · SQL · Docker ·
        GitHub Actions · APIs REST</p>
        <h2>Formação e provas</h2>
        <ul>
          <li>Técnico em Informática, Fundação Matias Machline, 2026</li>
          <li>OBI 2025: 165º entre 6.762, top 2,4%</li>
          <li>Prêmio Inovação em Robótica de Resgate, OBR 2026 (AM)</li>
          <li>Bolsa de Iniciação Científica Jr. CNPq, PIC/OBMEP</li>
          <li>Inglês B2 certificado pelo EF SET, leitura C2</li>
        </ul>
        <p style={{ color: "#555" }}>Para salvar em PDF: Ctrl+P, destino
        &quot;Salvar como PDF&quot;.</p>
      </div>
    </main>
  );
}
