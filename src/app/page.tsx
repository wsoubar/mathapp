'use client';

import { AppVersion } from '@/components/app-version';
import { useMemo, useState, type FormEvent, type MouseEvent } from 'react';
import { ArrowRight, Calculator, CarFront, BriefcaseBusiness, Wallet, Wrench, Search } from 'lucide-react';
import Link from 'next/link';

const categories = [
  { name: 'Trabalhista', icon: BriefcaseBusiness, detail: 'Salários, férias e direitos' },
  { name: 'Financeiro', icon: Wallet, detail: 'Planeje seu dinheiro' },
  { name: 'Veículos', icon: CarFront, detail: 'Decisões para seu carro' },
  { name: 'Utilidades', icon: Wrench, detail: 'Cálculos do dia a dia' },
];

const calculators = [
  { name: 'Porcentagem', description: 'Calcule percentuais, aumentos e descontos.', category: 'Utilidades', icon: '％', href: '/utilidades/porcentagem' },
  { name: 'Diferença entre datas', description: 'Conte os dias entre duas datas.', category: 'Utilidades', icon: '↔', href: '/utilidades/diferenca-datas' },
  { name: 'Juros compostos', description: 'Entenda como seu dinheiro pode evoluir.', category: 'Financeiro', icon: '↗', href: '/financeiro/juros-compostos' },
  { name: 'Gasolina ou etanol', description: 'Compare o custo por quilômetro rodado.', category: 'Veículos', icon: '⌁', href: '/veiculos/gasolina-etanol' },
  { name: 'Financiamento', description: 'Visualize parcelas pelos sistemas SAC e Price.', category: 'Financeiro', icon: '▤', href: '/financeiro/financiamento' },
  { name: 'Rendimento de investimentos', description: 'Explore cenários com premissas claras.', category: 'Financeiro', icon: '◷', href: '/financeiro/rendimento-investimentos' },
  { name: '13º salário', description: 'Estime avos do ano para remuneração mensal fixa.', category: 'Trabalhista', icon: '₢', href: '/trabalhista/decimo-terceiro' },
  { name: 'Férias e abono', description: 'Estime férias adquiridas por faltas e abono informado.', category: 'Trabalhista', icon: '☀', href: '/trabalhista/ferias-abono' },
  { name: 'Salário líquido', description: 'Simule INSS e IRRF pelas regras versionadas de 2026.', category: 'Trabalhista', icon: 'R$', href: '/trabalhista/salario-liquido' },
  { name: 'Horas extras', description: 'Estime o valor bruto com divisor e adicional confirmados.', category: 'Trabalhista', icon: '◷', href: '/trabalhista/horas-extras' },
  { name: 'FGTS', description: 'Estime depósitos mensais e multa com saldo atualizado.', category: 'Trabalhista', icon: '▣', href: '/trabalhista/fgts' },
  { name: 'Rescisão CLT', description: 'Estime parcelas de uma dispensa sem justa causa em cenário limitado.', category: 'Trabalhista', icon: '§', href: '/trabalhista/rescisao' },
  { name: 'Seguro-desemprego', description: 'Estime o valor e o número de parcelas pelas regras de 2026.', category: 'Trabalhista', icon: 'R$', href: '/trabalhista/seguro-desemprego' },
  { name: 'Imposto de Renda anual', description: 'Faça uma estimativa limitada do IRPF do ano-calendário 2026.', category: 'Financeiro', icon: '％', href: '/financeiro/imposto-renda-anual' },
];

function normalizeSearch(value: string) {
  return value
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLocaleLowerCase('pt-BR')
    .replace(/[^a-z0-9]+/g, ' ')
    .trim();
}

function SearchBox({
  query,
  onQueryChange,
  onSubmit,
}: {
  query: string;
  onQueryChange: (value: string) => void;
  onSubmit: (event: FormEvent<HTMLFormElement>) => void;
}) {
  return (
    <form onSubmit={onSubmit} role="search" className="search-box">
      <label className="sr-only" htmlFor="calculator-search">Buscar calculadoras</label>
      <Search aria-hidden="true" size={20} />
      <input
        id="calculator-search"
        name="q"
        type="search"
        value={query}
        onChange={(event) => onQueryChange(event.target.value)}
        placeholder="O que você precisa calcular?"
        aria-controls="calculator-results"
      />
      <button type="submit">Buscar</button>
    </form>
  );
}

export default function Home() {
  const [query, setQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState<string | null>(null);
  const filteredCalculators = useMemo(() => {
    const terms = normalizeSearch(query).split(/\s+/).filter(Boolean);
    return calculators.filter((item) => {
      if (activeCategory && item.category !== activeCategory) return false;
      const searchableText = normalizeSearch(`${item.name} ${item.description} ${item.category}`);
      return terms.every((term) => searchableText.includes(term));
    });
  }, [activeCategory, query]);

  function showResults(event?: FormEvent<HTMLFormElement>) {
    event?.preventDefault();
    document.getElementById('calculadoras')?.scrollIntoView({ behavior: 'smooth' });
  }

  function showAllCalculators() {
    setQuery('');
    setActiveCategory(null);
    document.getElementById('calculadoras')?.scrollIntoView({ behavior: 'smooth' });
  }

  function returnToStart(event: MouseEvent<HTMLAnchorElement>) {
    if (window.location.pathname === '/') {
      event.preventDefault();
      window.history.replaceState(null, '', '/#inicio');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }

  return <>
    <a className="skip-link" href="#main-content">Pular para o conteúdo</a>
    <header id="inicio" className="site-header">
      <Link className="brand" href="/#inicio" onClick={returnToStart} aria-label="MathApp, início"><span className="brand-mark"><Calculator size={21} /></span><span>math<span className="brand-accent">app</span></span></Link>
      <nav className="main-nav" aria-label="Navegação principal"><a href="#categorias">Categorias</a><a href="#calculadoras">Calculadoras</a><a href="#sobre">Como funciona</a></nav>
      <span className="language-badge" aria-label="Idioma: português do Brasil">pt-BR</span>
    </header>
    <main id="main-content">
      <section className="hero">
        <div className="hero-content">
          <span className="eyebrow">CÁLCULOS CLAROS, ESCOLHAS MELHORES</span>
          <h1>Calcule com <span>clareza.</span></h1>
          <p>Ferramentas simples e transparentes para ajudar você a tomar decisões com mais confiança.</p>
          <SearchBox query={query} onQueryChange={setQuery} onSubmit={showResults} />
          {query.trim() && <div className="search-preview" role="region" aria-label="Resultados rápidos da busca">
            <p aria-live="polite">{filteredCalculators.length === 0 ? 'Nenhuma calculadora encontrada.' : `${filteredCalculators.length} ${filteredCalculators.length === 1 ? 'resultado' : 'resultados'} encontrados`}</p>
            {filteredCalculators.length > 0 && <ul>
              {filteredCalculators.slice(0, 5).map((item) => <li key={item.href}><Link href={item.href}><span>{item.name}</span><small>{item.category}</small><ArrowRight aria-hidden="true" size={15} /></Link></li>)}
            </ul>}
            {filteredCalculators.length > 5 && <button type="button" onClick={() => showResults()}>Ver todos os {filteredCalculators.length} resultados</button>}
          </div>}
          <div className="hero-note">✓ Grátis para usar <span>·</span> Seus dados ficam com você</div>
        </div>
        <div className="hero-art" aria-hidden="true"><div className="art-orbit orbit-one" /><div className="art-orbit orbit-two" /><div className="art-card"><span>SEU PLANEJAMENTO</span><strong>com mais confiança</strong><div className="art-bars">▂ ▄ ▃ ▅ ▄ ▆ ▇</div></div><i className="float-symbol symbol-one">＋</i><i className="float-symbol symbol-two">％</i></div>
      </section>

      <section id="categorias" className="section">
        <div className="section-heading"><div><span className="section-kicker">EXPLORE POR TEMA</span><h2>O que você quer calcular?</h2></div><button type="button" className="text-link category-reset" onClick={showAllCalculators}>Ver todas <ArrowRight size={16} /></button></div>
        <div className="category-grid">
          {categories.map(({ name, icon: Icon, detail }) => <button type="button" className="category-card category-card-button" aria-pressed={activeCategory === name} key={name} onClick={() => { setActiveCategory(name); showResults(); }}>
            <span className="category-icon"><Icon size={21} /></span><span className="category-copy"><strong>{name}</strong><small>{detail}</small></span><ArrowRight className="category-arrow" size={17} />
          </button>)}
        </div>
      </section>

      <section id="calculadoras" className="section calculators-section">
        <div className="section-heading"><div><span className="section-kicker">PARA FACILITAR SEU DIA</span><h2>{query || activeCategory ? 'Resultados da busca' : 'Calculadoras em destaque'}</h2><p className="section-description">{query || activeCategory ? 'As calculadoras são filtradas enquanto você digita ou escolhe um tema.' : 'Escolha uma ferramenta e veja cada etapa do cálculo.'}</p></div></div>
        <p className="search-result-count" role="status" aria-live="polite">{filteredCalculators.length} {filteredCalculators.length === 1 ? 'calculadora encontrada' : 'calculadoras encontradas'}{activeCategory ? ` em ${activeCategory}` : ''}{query ? ` para “${query}”` : ''}.</p>
        <div id="calculator-results" className="calculator-grid">
          {filteredCalculators.map((item) => <Link className="calculator-card" href={item.href} key={item.name}><div className="calculator-card-top"><span className="calculator-icon">{item.icon}</span><span className="category-tag">{item.category}</span></div><h3>{item.name}</h3><p>{item.description}</p><span className="coming-soon">Calcular →</span></Link>)}
          {filteredCalculators.length === 0 && <p className="empty-search-state">Nenhuma calculadora encontrada. Tente outro termo ou selecione “Ver todas”.</p>}
        </div>
      </section>

      <section id="sobre" className="trust-banner"><Calculator /><div><h2>Transparência em cada etapa</h2><p>Veja como chegamos ao resultado, com premissas e métodos explicados de forma simples.</p></div></section>
    </main>
    <footer className="site-footer"><Link className="brand" href="/#inicio" onClick={returnToStart}>math<span className="brand-accent">app</span></Link><p>Simulações informativas. Os resultados não substituem orientação profissional ou cálculos oficiais.</p><span>© MathApp · <AppVersion /></span></footer>
  </>;
}
