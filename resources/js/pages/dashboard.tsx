import { Head, Link } from '@inertiajs/react';
import { useState, type ReactNode } from 'react';

type Section =
    | 'inicio'
    | 'cartera'
    | 'asistente'
    | 'operaciones'
    | 'mas'
    | 'glosario'
    | 'alertas';
type Currency = 'USD' | 'ARS' | 'REAL';
type IconName =
    | Section
    | 'snow'
    | 'wallet'
    | 'trend'
    | 'plus'
    | 'arrow'
    | 'search'
    | 'target';

const titles: Record<Section, string> = {
    inicio: 'Inicio',
    cartera: 'Cartera',
    asistente: 'Asistente',
    operaciones: 'Operaciones',
    mas: 'Más',
    glosario: 'Glosario financiero',
    alertas: 'Alertas',
};

const navigation: { section: Section; href: string }[] = [
    { section: 'inicio', href: '/' },
    { section: 'cartera', href: '/cartera' },
    { section: 'asistente', href: '/asistente' },
    { section: 'operaciones', href: '/operaciones' },
    { section: 'mas', href: '/mas' },
];

const icons: Record<IconName, ReactNode> = {
    snow: (
        <>
            <path d="M12 2v20M3.34 7l17.32 10M3.34 17L20.66 7" />
            <path d="m9 3 3 3 3-3m-6 18 3-3 3 3M3.6 10.6l4.1-1.1L6.6 5.4m10.8 13.2-1.1-4.1 4.1-1.1M6.6 18.6l1.1-4.1-4.1-1.1m16.8-2.8-4.1-1.1 1.1-4.1" />
        </>
    ),
    inicio: (
        <>
            <rect x="3" y="3" width="7" height="7" rx="1" />
            <rect x="14" y="3" width="7" height="7" rx="1" />
            <rect x="3" y="14" width="7" height="7" rx="1" />
            <rect x="14" y="14" width="7" height="7" rx="1" />
        </>
    ),
    cartera: (
        <>
            <path d="M12 3a9 9 0 1 0 9 9h-9z" />
            <path d="M15 3v6h6a9 9 0 0 0-6-6z" />
        </>
    ),
    asistente: (
        <>
            <path d="m12 3 2.4 6.6L21 12l-6.6 2.4L12 21l-2.4-6.6L3 12l6.6-2.4L12 3Z" />
            <path d="M19 2v4m-2-2h4" />
        </>
    ),
    operaciones: (
        <>
            <path d="M3 8h17m-4-4 4 4-4 4M21 16H4m4-4-4 4 4 4" />
        </>
    ),
    mas: (
        <>
            <path d="M4 6h16M4 12h16M4 18h16" />
        </>
    ),
    glosario: (
        <>
            <path d="M12 5c-3-2-6-2-9-1v15c3-1 6-1 9 1 3-2 6-2 9-1V4c-3-1-6-1-9 1Zm0 0v15" />
        </>
    ),
    alertas: (
        <>
            <path d="M18 8a6 6 0 1 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9ZM10 21h4" />
        </>
    ),
    wallet: (
        <>
            <rect x="3" y="5" width="18" height="14" rx="2" />
            <path d="M21 10h-6v4h6" />
        </>
    ),
    trend: (
        <>
            <path d="m3 17 7-7 5 5 6-9m-6 0h6v6" />
        </>
    ),
    plus: <path d="M12 5v14M5 12h14" />,
    arrow: <path d="M4 12h15m-6-6 6 6-6 6" />,
    search: (
        <>
            <circle cx="10.5" cy="10.5" r="6.5" />
            <path d="m16 16 5 5" />
        </>
    ),
    target: (
        <>
            <circle cx="12" cy="12" r="9" />
            <circle cx="12" cy="12" r="5" />
            <circle cx="12" cy="12" r="1" />
        </>
    ),
};

function Icon({ name, size = 20 }: { name: IconName; size?: number }) {
    return (
        <svg
            aria-hidden="true"
            width={size}
            height={size}
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.65"
            strokeLinecap="round"
            strokeLinejoin="round"
        >
            {icons[name]}
        </svg>
    );
}

// All financial figures below are synthetic UI fixtures, not actual holdings,
// market quotes, or calculations from an investment account.
const history = [
    { month: 'Ene', total: 16100, contributed: 16000, fx: 1100, cpi: 0.78 },
    { month: 'Feb', total: 17100, contributed: 16400, fx: 1140, cpi: 0.8 },
    { month: 'Mar', total: 16600, contributed: 16800, fx: 1180, cpi: 0.82 },
    { month: 'Abr', total: 18050, contributed: 17200, fx: 1220, cpi: 0.84 },
    { month: 'May', total: 18500, contributed: 17600, fx: 1250, cpi: 0.86 },
    { month: 'Jun', total: 19100, contributed: 18000, fx: 1290, cpi: 0.88 },
    { month: 'Jul', total: 20400, contributed: 18400, fx: 1320, cpi: 0.9 },
    { month: 'Ago', total: 20100, contributed: 18800, fx: 1340, cpi: 0.92 },
    { month: 'Sep', total: 22100, contributed: 19200, fx: 1390, cpi: 0.94 },
    { month: 'Oct', total: 21700, contributed: 19600, fx: 1430, cpi: 0.96 },
    { month: 'Nov', total: 22900, contributed: 20000, fx: 1470, cpi: 0.98 },
    { month: 'Dic', total: 24850, contributed: 20400, fx: 1500, cpi: 1 },
];

const holdings = [
    {
        name: 'CEDEARs',
        platform: 'Broker de ejemplo',
        usd: 18350,
        color: '#17769f',
    },
    { name: 'ON', platform: 'Broker de ejemplo', usd: 3000, color: '#70c7e9' },
    {
        name: 'Money Market',
        platform: 'Banco de ejemplo',
        usd: 3500,
        color: '#b6e2ee',
    },
];

function convert(usd: number, currency: Currency, rate = 1500, cpi = 1) {
    return currency === 'USD'
        ? usd
        : (usd * rate) / (currency === 'REAL' ? cpi : 1);
}

function money(value: number, currency: Currency) {
    return `${currency === 'USD' ? 'US$' : '$'} ${new Intl.NumberFormat('es-AR', { maximumFractionDigits: 0 }).format(value)}`;
}

function PortfolioChart({
    currency,
    period,
}: {
    currency: Currency;
    period: number;
}) {
    const points = history
        .slice(-Math.min(period + 1, history.length))
        .map((entry) => ({
            month: entry.month,
            total: convert(entry.total, currency, entry.fx, entry.cpi),
            contributed: convert(
                entry.contributed,
                currency,
                entry.fx,
                entry.cpi,
            ),
        }));
    const data = points;
    const max = Math.max(
        ...data.map((entry) => Math.max(entry.total, entry.contributed)),
    );
    const min = Math.min(
        ...data.map((entry) => Math.min(entry.total, entry.contributed)),
    );
    const span = Math.max(max - min, 1);
    const x = (i: number) => 6 + (i * 588) / (data.length - 1);
    const y = (v: number) => 126 - ((v - min) * 107) / span;
    const line = (key: 'total' | 'contributed') =>
        data
            .map((entry, i) => `${i === 0 ? 'M' : 'L'}${x(i)},${y(entry[key])}`)
            .join(' ');
    return (
        <div className="iv-chart">
            <svg
                viewBox="0 0 600 140"
                preserveAspectRatio="none"
                role="img"
                aria-label={`Evolución ilustrativa del patrimonio en ${currency}, ${data[0].month} a ${data[data.length - 1].month}`}
            >
                <defs>
                    <linearGradient
                        id="iv-chart-fill"
                        x1="0"
                        y1="0"
                        x2="0"
                        y2="1"
                    >
                        <stop stopColor="#63bbdf" stopOpacity=".30" />
                        <stop
                            offset="1"
                            stopColor="#a9ddee"
                            stopOpacity=".05"
                        />
                    </linearGradient>
                </defs>
                {[18, 54, 90, 126].map((grid) => (
                    <path
                        key={grid}
                        d={`M6 ${grid}H594`}
                        stroke="#b1d7e5"
                        strokeWidth="1"
                        strokeDasharray="3 5"
                        vectorEffect="non-scaling-stroke"
                    />
                ))}
                <path
                    d={`${line('total')} L594,138 L6,138 Z`}
                    fill="url(#iv-chart-fill)"
                />
                <path
                    d={line('contributed')}
                    stroke="#6798aa"
                    strokeWidth="1.7"
                    strokeDasharray="6 5"
                    fill="none"
                    vectorEffect="non-scaling-stroke"
                />
                <path
                    d={line('total')}
                    stroke="#167ba8"
                    strokeWidth="2.8"
                    strokeLinejoin="round"
                    strokeLinecap="round"
                    fill="none"
                    vectorEffect="non-scaling-stroke"
                />
            </svg>
            <div className="iv-chart-labels">
                {data
                    .filter(
                        (_, i) =>
                            i === 0 ||
                            i === data.length - 1 ||
                            (data.length > 3 &&
                                i === Math.floor(data.length / 2)),
                    )
                    .map((entry) => (
                        <span key={entry.month}>{entry.month}</span>
                    ))}
            </div>
            <div className="iv-chart-legend">
                <span>
                    <i />
                    Patrimonio
                </span>
                <span>
                    <i className="iv-line-dashed" />
                    Capital inicial + aportes netos
                </span>
            </div>
        </div>
    );
}

function Allocation() {
    return (
        <section className="iv-card">
            <div className="iv-card-heading">
                <h2>Composición</h2>
                <Link className="iv-text-link" href="/cartera">
                    Ver cartera <Icon name="arrow" size={15} />
                </Link>
            </div>
            <div
                className="iv-allocation"
                aria-label="Distribución del patrimonio ficticio"
            >
                {holdings.map((item) => (
                    <span
                        key={item.name}
                        style={{ background: item.color, flex: item.usd }}
                    />
                ))}
            </div>
            <ul className="iv-allocation-legend">
                {holdings.map((item) => (
                    <li key={item.name}>
                        <span
                            className="iv-swatch"
                            style={{ background: item.color }}
                        />
                        <span>{item.name}</span>
                        <strong>
                            {((item.usd / 24850) * 100).toLocaleString(
                                'es-AR',
                                { maximumFractionDigits: 1 },
                            )}
                            %
                        </strong>
                    </li>
                ))}
            </ul>
        </section>
    );
}

function Dashboard() {
    const [currency, setCurrency] = useState<Currency>('USD');
    const [period, setPeriod] = useState(12);
    return (
        <div className="iv-content">
            <section className="iv-hero">
                <div className="iv-hero-main">
                    <div>
                        <span className="iv-muted">Patrimonio total</span>
                        <p className="iv-total">
                            {money(convert(24850, currency), currency)}
                        </p>
                        <span className="iv-muted">
                            Valuación de ejemplo · 31 dic.
                        </span>
                    </div>
                    <div className="iv-choice-stack">
                        <label htmlFor="iv-currency">Moneda</label>
                        <select
                            id="iv-currency"
                            value={currency}
                            onChange={(event) =>
                                setCurrency(event.target.value as Currency)
                            }
                        >
                            <option value="USD">USD</option>
                            <option value="ARS">ARS</option>
                            <option value="REAL">ARS constantes</option>
                        </select>
                    </div>
                </div>
                <div className="iv-range" aria-label="Período del gráfico">
                    {[
                        { label: '1M', value: 1 },
                        { label: '3M', value: 3 },
                        { label: '6M', value: 6 },
                        { label: '1A', value: 12 },
                    ].map((range) => (
                        <button
                            type="button"
                            key={range.value}
                            className="iv-range-button"
                            aria-pressed={period === range.value}
                            onClick={() => setPeriod(range.value)}
                        >
                            {range.label}
                        </button>
                    ))}
                </div>
                <PortfolioChart currency={currency} period={period} />
            </section>
            <div className="iv-grid-two">
                <section className="iv-card iv-metric">
                    <div className="iv-metric-label">
                        <span className="iv-icon-tile">
                            <Icon name="trend" />
                        </span>
                        Capital de largo plazo
                    </div>
                    <strong>{money(convert(21350, currency), currency)}</strong>
                    <span className="iv-muted">85,9% del patrimonio</span>
                </section>
                <section className="iv-card iv-metric">
                    <div className="iv-metric-label">
                        <span className="iv-icon-tile">
                            <Icon name="wallet" />
                        </span>
                        Liquidez separada
                    </div>
                    <strong>{money(convert(3500, currency), currency)}</strong>
                    <span className="iv-muted">
                        Fuera de planes de inversión
                    </span>
                </section>
            </div>
            <div className="iv-actions">
                <Link className="iv-button iv-primary" href="/asistente">
                    <Icon name="asistente" />
                    Planificar inversión
                </Link>
                <Link className="iv-button iv-secondary" href="/operaciones">
                    <Icon name="plus" />
                    Registrar operación
                </Link>
            </div>
            <div className="iv-grid-two">
                <Allocation />
                <section className="iv-card">
                    <div className="iv-card-heading">
                        <h2>Asistente</h2>
                        <Link className="iv-text-link" href="/alertas">
                            Ver alertas <Icon name="arrow" size={15} />
                        </Link>
                    </div>
                    <div className="iv-example-alert">
                        <Icon name="alertas" />
                        <div>
                            <strong>Vencimiento de ejemplo</strong>
                            <p>
                                Una ON ficticia tiene un próximo pago. El motor
                                de alertas aún no está conectado.
                            </p>
                        </div>
                    </div>
                </section>
            </div>
            <section className="iv-card iv-goal">
                <span className="iv-icon-tile">
                    <Icon name="target" />
                </span>
                <div>
                    <h2>Objetivo de retiro</h2>
                    <span className="iv-muted">Meta monetaria sin definir</span>
                </div>
                <strong>65 años</strong>
            </section>
        </div>
    );
}

function Portfolio() {
    const [query, setQuery] = useState('');
    const results = holdings.filter((item) =>
        `${item.name} ${item.platform}`
            .toLowerCase()
            .includes(query.toLowerCase()),
    );
    return (
        <div className="iv-content">
            <section className="iv-card">
                <div className="iv-card-heading">
                    <h2>Tenencias de demostración</h2>
                </div>
                <label className="iv-search">
                    <Icon name="search" />
                    <input
                        aria-label="Buscar tenencias"
                        placeholder="Buscar instrumento o plataforma"
                        value={query}
                        onChange={(event) => setQuery(event.target.value)}
                    />
                </label>
                <div className="iv-table-wrap">
                    <table className="iv-table">
                        <thead>
                            <tr>
                                <th>Instrumento</th>
                                <th>Plataforma</th>
                                <th>Valor en USD</th>
                            </tr>
                        </thead>
                        <tbody>
                            {results.map((item) => (
                                <tr key={item.name}>
                                    <td>
                                        <strong>{item.name}</strong>
                                    </td>
                                    <td>{item.platform}</td>
                                    <td>{money(item.usd, 'USD')}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
                {results.length === 0 && (
                    <p className="iv-muted">No hay resultados.</p>
                )}
            </section>
            <Allocation />
        </div>
    );
}

const terms = [
    [
        'CEDEAR',
        'Certificado de depósito argentino que representa un activo del exterior.',
    ],
    [
        'FCI',
        'Fondo común de inversión: patrimonio colectivo administrado según una política de inversión.',
    ],
    [
        'Money Market',
        'Fondo de mercado de dinero que busca liquidez mediante instrumentos de corto plazo.',
    ],
    ['ON', 'Obligación negociable: título de deuda emitido por una empresa.'],
    [
        'Ratio de conversión',
        'Relación entre unidades de un certificado y las del activo subyacente.',
    ],
    [
        'TIR',
        'Tasa interna de retorno: tasa que iguala el valor presente de flujos futuros con una inversión inicial.',
    ],
    [
        'Inflación',
        'Aumento generalizado del nivel de precios; reduce el poder adquisitivo de una moneda.',
    ],
    [
        'Rebalanceo',
        'Ajuste de la composición de una cartera respecto de una distribución objetivo.',
    ],
];

function Glossary() {
    const [query, setQuery] = useState('');
    const normalize = (value: string) =>
        value
            .toLowerCase()
            .normalize('NFD')
            .replace(/[\u0300-\u036f]/g, '');
    const matching = terms.filter(([term, description]) =>
        normalize(`${term} ${description}`).includes(normalize(query)),
    );
    return (
        <section className="iv-card">
            <label className="iv-search">
                <Icon name="search" />
                <input
                    aria-label="Buscar término"
                    placeholder="Buscar término o sigla"
                    value={query}
                    onChange={(event) => setQuery(event.target.value)}
                />
            </label>
            <dl className="iv-definitions">
                {matching.map(([term, description]) => (
                    <div key={term}>
                        <dt>{term}</dt>
                        <dd>{description}</dd>
                    </div>
                ))}
            </dl>
            {matching.length === 0 && (
                <p className="iv-muted">No se encontraron términos.</p>
            )}
        </section>
    );
}

function More() {
    return (
        <section className="iv-card">
            <Link className="iv-tool-link" href="/glosario">
                <span className="iv-icon-tile">
                    <Icon name="glosario" />
                </span>
                <strong>Glosario financiero</strong>
                <Icon name="arrow" />
            </Link>
            <Link className="iv-tool-link" href="/alertas">
                <span className="iv-icon-tile">
                    <Icon name="alertas" />
                </span>
                <strong>Alertas</strong>
                <Icon name="arrow" />
            </Link>
        </section>
    );
}

function PendingSection({
    section,
}: {
    section: 'asistente' | 'operaciones' | 'alertas';
}) {
    const content = {
        asistente: [
            'Planificar una inversión',
            'El motor de reglas y los planes de inversión se incorporarán en una etapa posterior. Aún no se generan recomendaciones.',
        ],
        operaciones: [
            'Registro de operaciones',
            'La carga manual y la importación de movimientos están pendientes. Todavía no se guardan operaciones.',
        ],
        alertas: [
            'Centro de alertas',
            'La revisión diaria y sus notificaciones están pendientes. Aún no se evalúa ninguna cartera.',
        ],
    }[section];
    return (
        <section className="iv-card iv-pending">
            <span className="iv-icon-tile">
                <Icon name={section} size={24} />
            </span>
            <h2>{content[0]}</h2>
            <p>{content[1]}</p>
            <Link href="/" className="iv-text-link">
                Volver a Inicio <Icon name="arrow" size={16} />
            </Link>
        </section>
    );
}

export default function Inverna({ section = 'inicio' }: { section?: Section }) {
    const active =
        section === 'glosario' || section === 'alertas' ? 'mas' : section;
    return (
        <>
            <Head title={titles[section]} />
            <div className="iv-shell">
                <aside className="iv-sidebar">
                    <Link className="iv-brand" href="/">
                        <span className="iv-logo">
                            <Icon name="snow" size={27} />
                        </span>
                        <span>inverna</span>
                    </Link>
                    <nav className="iv-nav" aria-label="Navegación principal">
                        {navigation.map((item) => (
                            <Link
                                key={item.section}
                                href={item.href}
                                aria-current={
                                    active === item.section ? 'page' : undefined
                                }
                            >
                                <Icon name={item.section} />
                                <span>{titles[item.section]}</span>
                            </Link>
                        ))}
                    </nav>
                    <div className="iv-sidebar-note">
                        <span className="iv-icon-tile">
                            <Icon name="snow" size={18} />
                        </span>
                        <span>
                            Demo local
                            <br />
                            <small>Datos ficticios</small>
                        </span>
                    </div>
                </aside>
                <main className="iv-main">
                    <header className="iv-header">
                        <div>
                            <Link className="iv-mobile-brand" href="/">
                                <Icon name="snow" size={23} />
                                inverna
                            </Link>
                            <p className="iv-demo-label">
                                <span />
                                Modo demostración
                            </p>
                            <h1>{titles[section]}</h1>
                        </div>
                        <Link
                            href="/alertas"
                            className="iv-icon-button"
                            aria-label="Ver alertas"
                        >
                            <Icon name="alertas" />
                        </Link>
                    </header>
                    {section === 'inicio' && <Dashboard />}
                    {section === 'cartera' && <Portfolio />}
                    {section === 'glosario' && <Glossary />}
                    {section === 'mas' && <More />}
                    {(section === 'asistente' ||
                        section === 'operaciones' ||
                        section === 'alertas') && (
                        <PendingSection section={section} />
                    )}
                    <footer className="iv-footer">
                        Inverna · Datos de demostración, sin conexión a cuentas
                        ni al mercado.
                    </footer>
                </main>
            </div>
        </>
    );
}
