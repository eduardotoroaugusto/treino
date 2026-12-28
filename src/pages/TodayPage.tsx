// Tela "Hoje" provisória da Fase 0: serve para validar layout no celular e o deploy.
// Na Fase 1 o treino virá do banco local, e não mais fixo no código.
export function TodayPage() {
  return (
    // min-h-dvh: altura real da tela do celular, descontando a barra do navegador
    <main className="mx-auto flex min-h-dvh max-w-md flex-col gap-6 p-4">
      <header>
        <p className="text-sm text-muted">Hoje</p>
        <h1 className="text-3xl font-bold">Segunda: empurrar</h1>
      </header>

      <section className="rounded-2xl bg-surface p-4">
        <ul className="space-y-2 text-muted">
          <li>Flexão de braço · 3 × 6-10</li>
          <li>Flexão pike · 3 × 5-8</li>
          <li>Flexão fechada no joelho · 3 × 6-10</li>
          <li>Prancha frontal · 3 × 20-40 s</li>
          <li>Inseto morto · 3 × 8 por lado</li>
        </ul>
      </section>

      {/* mt-auto empurra o botão para a parte de baixo, ao alcance do polegar.
          min-h-16 (64px) deixa a área de toque bem maior que o mínimo de 44px. */}
      <button
        type="button"
        className="mt-auto min-h-16 rounded-2xl bg-primary text-xl font-bold text-primary-text active:scale-95"
      >
        Começar
      </button>
    </main>
  )
}
