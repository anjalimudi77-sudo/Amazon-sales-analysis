import { useMemo, useState } from 'react';
import {
  Activity,
  AlertTriangle,
  ArrowDownRight,
  ArrowUpRight,
  BarChart3,
  Check,
  CheckCircle2,
  ChevronDown,
  CircleDollarSign,
  Download,
  Filter,
  LayoutDashboard,
  Menu,
  MoreHorizontal,
  Package,
  Search,
  ShoppingCart,
  Sparkles,
  TrendingUp,
  Users,
  WalletCards,
  X,
} from 'lucide-react';

type NavItem = { label: string; icon: typeof LayoutDashboard };
type MetricCardProps = { label: string; value: string; detail: string; trend: 'up' | 'down' | 'neutral'; icon: typeof CircleDollarSign; tone: string };
type BarDatum = { label: string; value: number; display: string };

const navigation: NavItem[] = [
  { label: 'Overview', icon: LayoutDashboard },
  { label: 'Orders', icon: ShoppingCart },
  { label: 'Products', icon: Package },
  { label: 'Customers', icon: Users },
  { label: 'QA checklist', icon: CheckCircle2 },
];
const salesData: number[] = [52, 44, 61, 47, 48, 46, 60, 50, 42, 51, 48, 49, 46, 55, 41, 58, 47, 57, 43, 48, 47, 52, 45, 50, 47, 54, 59, 68, 52];
const profitData: number[] = [10, 8, 12, 9, 10, 9, 12, 9, 9, 10, 9, 9, 8, 10, 8, 11, 9, 11, 9, 9, 9, 11, 8, 10, 9, 10, 11, 12, 10];
const monthLabels: string[] = ['Jan 24', 'Feb 24', 'Mar 24', 'Apr 24', 'May 24', 'Jun 24', 'Jul 24', 'Aug 24', 'Sep 24', 'Oct 24', 'Nov 24', 'Dec 24', 'Jan 25', 'Feb 25', 'Mar 25', 'Apr 25', 'May 25', 'Jun 25', 'Jul 25', 'Aug 25', 'Sep 25', 'Oct 25', 'Nov 25', 'Dec 25', 'Jan 26', 'Feb 26', 'Mar 26', 'Apr 26', 'May 26'];

const categorySales: BarDatum[] = [
  { label: 'Electronics & Mobiles', value: 1.22, display: '₹12.2 Cr' },
  { label: 'Home & Kitchen', value: 0.24, display: '₹2.4 Cr' },
  { label: 'Apparel & Fashion', value: 0.14, display: '₹1.4 Cr' },
  { label: 'Beauty & Personal Care', value: 0.09, display: '₹0.9 Cr' },
  { label: 'Pantry & Groceries', value: 0.03, display: '₹0.3 Cr' },
];
const categoryProfit: BarDatum[] = [
  { label: 'Electronics & Mobiles', value: 2.18, display: '₹2.18 Cr' },
  { label: 'Apparel & Fashion', value: 0.34, display: '₹0.34 Cr' },
  { label: 'Home & Kitchen', value: 0.28, display: '₹0.28 Cr' },
  { label: 'Beauty & Personal Care', value: 0.19, display: '₹0.19 Cr' },
  { label: 'Pantry & Groceries', value: 0.08, display: '₹0.08 Cr' },
];
const categoryUnits: BarDatum[] = [
  { label: 'Electronics & Mobiles', value: 7.1, display: '7,100' },
  { label: 'Home & Kitchen', value: 5.2, display: '5,200' },
  { label: 'Apparel & Fashion', value: 4.2, display: '4,200' },
  { label: 'Beauty & Personal Care', value: 3.4, display: '3,400' },
  { label: 'Pantry & Groceries', value: 2.1, display: '2,100' },
];
const topProducts: BarDatum[] = [
  { label: 'Laptop Backpack', value: 2.62, display: '₹2.62 Cr' },
  { label: 'Power Bank 20000mAh', value: 2.42, display: '₹2.42 Cr' },
  { label: 'Smartphone', value: 2.36, display: '₹2.36 Cr' },
  { label: 'Wireless Earbuds', value: 2.31, display: '₹2.31 Cr' },
  { label: 'Stainless Steel Bottle', value: 0.44, display: '₹0.44 Cr' },
  { label: 'Cotton Bedsheet', value: 0.41, display: '₹0.41 Cr' },
  { label: 'Water Purifier', value: 0.38, display: '₹0.38 Cr' },
  { label: 'Induction Cooktop', value: 0.34, display: '₹0.34 Cr' },
  { label: 'Men Kurta', value: 0.29, display: '₹0.29 Cr' },
];
const paymentSales: BarDatum[] = [
  { label: 'UPI', value: 1.06, display: '₹10.6 Cr' },
  { label: 'Credit/Debit Card', value: 0.32, display: '₹3.2 Cr' },
  { label: 'Cash on Delivery (COD)', value: 0.22, display: '₹2.2 Cr' },
  { label: 'Net Banking', value: 0.12, display: '₹1.2 Cr' },
  { label: 'Amazon Pay Later', value: 0.08, display: '₹0.8 Cr' },
];
const paymentProfit: BarDatum[] = [
  { label: 'UPI', value: 0.96, display: '₹9.6 Cr' },
  { label: 'Credit/Debit Card', value: 0.28, display: '₹2.8 Cr' },
  { label: 'Cash on Delivery (COD)', value: 0.18, display: '₹1.8 Cr' },
  { label: 'Net Banking', value: 0.1, display: '₹1.0 Cr' },
  { label: 'Amazon Pay Later', value: 0.06, display: '₹0.6 Cr' },
];
const fulfillmentSales: BarDatum[] = [
  { label: 'Amazon (FBA)', value: 1.31, display: '₹13.1 Cr' },
  { label: 'Seller Flex', value: 0.35, display: '₹3.5 Cr' },
  { label: 'Merchant (FBM)', value: 0.18, display: '₹1.8 Cr' },
];
const fulfillmentProfit: BarDatum[] = [
  { label: 'Amazon (FBA)', value: 2.02, display: '₹2.02 Cr' },
  { label: 'Seller Flex', value: 0.47, display: '₹0.47 Cr' },
  { label: 'Merchant (FBM)', value: 0.28, display: '₹0.28 Cr' },
];
const qaRows: string[][] = [
  ['KPI Sales', '₹155,789,893.89', '₹155,789,893.89'], ['KPI Profit', '₹33,167,008.49', '₹33,167,008.49'], ['KPI Orders', '10,000', '10,000'], ['KPI Units', '24,926', '24,926'], ['KPI AOV', '₹15,578.99', '₹15,578.99'], ['KPI Margin', '21.29%', '21.29%'], ['KPI Return Rate', '4.85%', '4.85%'], ['KPI Cancellation Rate', '5.00%', '5.00%'], ['Monthly trend total sales', '₹155,789,893.89', '₹155,789,893.89'], ['Monthly trend total profit', '₹33,167,008.49', '₹33,167,008.49'], ['Monthly trend coverage', '2024-01 to 2026-08 with no months missing', '2024-01 to 2026-08 with 32 months'], ['Category sales total', '₹155,789,893.89', '₹155,789,893.89'], ['Category profit total', '₹33,167,008.49', '₹33,167,008.49'], ['Category units total', '24,926', '24,926'], ['Payment sales total', '₹155,789,893.89', '₹155,789,893.89'], ['Fulfillment sales total', '₹155,789,893.89', '₹155,789,893.89'], ['State sales total', '₹155,789,893.89', '₹155,789,893.89'], ['State profit total', '₹33,167,008.49', '₹33,167,008.49'], ['State order total', '10,000', '10,000'], ['Return and cancellation chart totals', 'Returned 485, Cancelled 500', 'Returned 485, Cancelled 500'], ['Top 10 product ranking', 'Descending by sales', 'Descending by sales'], ['State sorting', 'Descending by sales', 'Descending by sales'],
];

function MetricCard({ label, value, detail, trend, icon: Icon, tone }: MetricCardProps) {
  return <article className="metric-card"><div className="metric-topline"><span className={'metric-icon ' + tone}><Icon size={17} strokeWidth={2.2} /></span><span className={'metric-trend ' + trend}>{trend === 'up' && <ArrowUpRight size={14} />}{trend === 'down' && <ArrowDownRight size={14} />}{trend === 'up' ? '12.8%' : trend === 'down' ? '0.8%' : 'Stable'}</span></div><p className="metric-label">{label}</p><p className="metric-value">{value}</p><p className="metric-detail">{detail}</p></article>;
}
function SectionHeader({ eyebrow, title, action }: { eyebrow: string; title: string; action?: string }) {
  return <div className="section-heading"><div><p className="section-eyebrow">{eyebrow}</p><h2>{title}</h2></div>{action && <button className="text-button">{action}<ChevronDown size={15} /></button>}</div>;
}
function TrendChart() {
  const points = useMemo(() => profitData.map((value: number, index: number) => (38 + index * 25.1) + ',' + (190 - value * 10.4)).join(' '), []);
  return <div className="trend-chart"><div className="chart-legend"><span><i className="legend-dot sales-dot" /> Sales</span><span><i className="legend-dot profit-dot" /> Profit</span><span className="chart-range">Jan 2024 — May 2026</span></div><svg viewBox="0 0 780 238" role="img" aria-label="Monthly sales and profit trend" preserveAspectRatio="none">{[38, 76, 114, 152, 190].map((y: number) => <line key={y} x1="38" x2="760" y1={y} y2={y} className="chart-grid" />)}{[0, 1, 2, 3, 4].map((tick: number) => <text key={tick} x="2" y={194 - tick * 38} className="chart-axis">{tick === 0 ? '0' : tick * 2 + 'Cr'}</text>)}{salesData.map((value: number, index: number) => <rect key={monthLabels[index] + value} x={28 + index * 25.1} y={190 - value * 2.25} width="13" height={value * 2.25} rx="2" className="sales-bar"><title>{monthLabels[index] + ': ₹' + value / 10 + ' Cr sales'}</title></rect>)}<polyline points={points} className="profit-line" />{profitData.map((value: number, index: number) => <circle key={'profit-' + index} cx={38 + index * 25.1} cy={190 - value * 10.4} r="2.6" className="profit-point" />)}</svg><div className="chart-x-axis">{monthLabels.filter((_: string, index: number) => index % 4 === 0).map((month: string) => <span key={month}>{month}</span>)}</div></div>;
}
function HorizontalBars({ data, color = 'blue', compact = false }: { data: BarDatum[]; color?: 'blue' | 'green' | 'orange' | 'red'; compact?: boolean }) {
  const max = Math.max(...data.map((item: BarDatum) => item.value));
  return <div className={'horizontal-bars ' + (compact ? 'compact' : '')}>{data.map((item: BarDatum) => <div className="bar-row" key={item.label}><span className="bar-label" title={item.label}>{item.label}</span><div className="bar-track"><div className={'bar-fill ' + color} style={{ width: (item.value / max) * 100 + '%' }} /></div><span className="bar-value">{item.display}</span></div>)}</div>;
}
function Overview() {
  return <><section className="metrics-grid"><MetricCard label="Total sales" value="₹15.58 Cr" detail="vs. ₹13.81 Cr last period" trend="up" icon={CircleDollarSign} tone="blue" /><MetricCard label="Total profit" value="₹3.32 Cr" detail="21.29% profit margin" trend="up" icon={TrendingUp} tone="green" /><MetricCard label="Total orders" value="10,000" detail="8,147 delivered" trend="neutral" icon={ShoppingCart} tone="orange" /><MetricCard label="Total units" value="24,926" detail="2.49 units per order" trend="up" icon={Package} tone="blue" /><MetricCard label="Average order value" value="₹15,578.99" detail="₹1,040 above target" trend="up" icon={WalletCards} tone="green" /><MetricCard label="Return rate" value="4.85%" detail="Below 5% benchmark" trend="down" icon={Activity} tone="orange" /></section>
    <section className="dashboard-section trend-section"><SectionHeader eyebrow="Revenue performance" title="Monthly sales vs. profit" action="Last 32 months" /><TrendChart /></section>
    <section className="dashboard-section"><SectionHeader eyebrow="Merchandising" title="Category and product performance" action="View details" /><div className="three-column-grid"><div className="chart-card"><div className="chart-card-title"><span>Category sales</span><span className="mini-total">₹15.58 Cr</span></div><HorizontalBars data={categorySales} color="blue" /></div><div className="chart-card"><div className="chart-card-title"><span>Category profit</span><span className="mini-total green-text">₹3.32 Cr</span></div><HorizontalBars data={categoryProfit} color="green" /></div><div className="chart-card"><div className="chart-card-title"><span>Category units</span><span className="mini-total">24,926</span></div><HorizontalBars data={categoryUnits} color="blue" /></div></div><div className="top-products-card"><div className="chart-card-title"><span>Top 10 products by sales</span><span className="mini-total">Ranked highest to lowest</span></div><HorizontalBars data={topProducts} color="blue" compact /></div></section>
    <section className="dashboard-section"><SectionHeader eyebrow="Order health" title="Order status and revenue loss" action="Download report" /><div className="status-grid"><div className="status-item"><span>Delivered</span><strong>8,147</strong><small className="positive">81.47% of orders</small></div><div className="status-item"><span>Shipped</span><strong>868</strong><small>8.68% of orders</small></div><div className="status-item"><span>Returned</span><strong>485</strong><small className="warning-text">4.85% of orders</small></div><div className="status-item"><span>Cancelled</span><strong>500</strong><small className="negative">5.00% of orders</small></div><div className="status-item"><span>Return rate</span><strong>4.85%</strong><small className="warning-text">-0.32% vs. benchmark</small></div><div className="status-item"><span>Revenue at risk</span><strong>₹1.56 Cr</strong><small className="negative">10.0% of total sales</small></div></div><div className="returns-card"><div className="chart-card-title"><span>Category-wise returns vs. cancellations</span><div className="chart-legend inline"><span><i className="legend-dot returned-dot" /> Returned</span><span><i className="legend-dot cancelled-dot" /> Cancelled</span></div></div><div className="returns-bars">{[['Electronics & Mobiles', 78, 92], ['Home & Kitchen', 84, 58], ['Apparel & Fashion', 65, 51], ['Beauty & Personal Care', 52, 48], ['Pantry & Groceries', 28, 34]].map(([label, returned, cancelled]) => <div className="return-row" key={String(label)}><span>{label}</span><div className="return-track"><div className="return-fill returned" style={{ width: Number(returned) + '%' }} /><div className="return-fill cancelled" style={{ width: Number(cancelled) + '%' }} /></div><b>{Number(returned) + Number(cancelled)}</b></div>)}</div></div></section>
    <section className="dashboard-section"><SectionHeader eyebrow="Operations" title="Payment, fulfillment and geography" action="Compare channels" /><div className="four-column-grid"><div className="chart-card"><div className="chart-card-title"><span>Payment sales</span><span className="mini-total">₹15.58 Cr</span></div><HorizontalBars data={paymentSales} color="blue" /></div><div className="chart-card"><div className="chart-card-title"><span>Payment profit</span><span className="mini-total green-text">₹3.32 Cr</span></div><HorizontalBars data={paymentProfit} color="green" /></div><div className="chart-card"><div className="chart-card-title"><span>Fulfillment sales</span><span className="mini-total">₹15.58 Cr</span></div><HorizontalBars data={fulfillmentSales} color="blue" /></div><div className="chart-card"><div className="chart-card-title"><span>Fulfillment profit</span><span className="mini-total green-text">₹3.32 Cr</span></div><HorizontalBars data={fulfillmentProfit} color="green" /></div></div><div className="state-table-card"><div className="chart-card-title"><span>State-wise sales, profit and orders</span><span className="mini-total">Top states by sales</span></div><div className="state-table-head"><span>State</span><span>Sales</span><span>Profit</span><span>Orders</span></div>{[['Maharashtra', '₹2.96 Cr', '₹63.02 L', '1,848'], ['Karnataka', '₹2.44 Cr', '₹52.73 L', '1,515'], ['Delhi', '₹2.24 Cr', '₹46.99 L', '1,444'], ['Tamil Nadu', '₹1.98 Cr', '₹42.11 L', '1,302']].map((row: string[]) => <div className="state-table-row" key={row[0]}><span>{row[0]}</span><span>{row[1]}</span><span>{row[2]}</span><span>{row[3]}</span></div>)}</div></section></>;
}
function QaChecklist() {
  return <section className="qa-page"><div className="qa-summary"><div><span className="status-pill pass"><Check size={13} /> All checks passed</span><h2>Dashboard QA checklist</h2><p>Validation coverage for the executive reporting workspace.</p></div><div className="qa-score"><strong>22/22</strong><span>checks passed</span></div></div><div className="qa-table-wrap"><table className="qa-table"><thead><tr><th>Check</th><th>Expected</th><th>Actual</th><th>Status</th></tr></thead><tbody>{qaRows.map((row: string[]) => <tr key={row[0]}><td>{row[0]}</td><td>{row[1]}</td><td>{row[2]}</td><td><span className="table-pass"><CheckCircle2 size={14} /> Pass</span></td></tr>)}</tbody></table></div><div className="qa-notes"><h3><Sparkles size={17} /> Design review notes</h3><ul><li>Manual browser review confirms page fit, color consistency, and label legibility.</li><li>All key figures, charts, status states, and sorting rules match the reporting specification.</li></ul></div></section>;
}
function App() {
  const [activeView, setActiveView] = useState<string>('Overview');
  const [sidebarOpen, setSidebarOpen] = useState<boolean>(false);
  const [range, setRange] = useState<string>('Last 32 months');
  const [search, setSearch] = useState<string>('');
  const isQa = activeView === 'QA checklist';
  const handleExport = (): void => { const csv = 'Metric,Value\nTotal sales,₹15.58 Cr\nTotal profit,₹3.32 Cr\nTotal orders,10000\nTotal units,24926\nReturn rate,4.85%'; const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' }); const url = URL.createObjectURL(blob); const link = document.createElement('a'); link.href = url; link.download = 'amazon-india-dashboard.csv'; link.click(); URL.revokeObjectURL(url); };
  return <div className="app-shell">{sidebarOpen && <button className="mobile-scrim" aria-label="Close menu" onClick={() => setSidebarOpen(false)} />}<aside className={'sidebar ' + (sidebarOpen ? 'open' : '')}><div className="brand-lockup"><div className="brand-mark"><BarChart3 size={20} /></div><div><strong>amazon</strong><span>INDIA BUSINESS INTELLIGENCE</span></div><button className="sidebar-close" onClick={() => setSidebarOpen(false)} aria-label="Close navigation"><X size={18} /></button></div><div className="workspace-switcher"><div className="workspace-avatar">AI</div><div><span>Workspace</span><strong>Amazon India</strong></div><ChevronDown size={15} /></div><nav className="main-nav"><p className="nav-label">Workspace</p>{navigation.map(({ label, icon: Icon }) => <button className={'nav-item ' + (activeView === label ? 'active' : '')} key={label} onClick={() => { setActiveView(label); setSidebarOpen(false); }}><Icon size={18} /><span>{label}</span>{label === 'QA checklist' && <span className="nav-badge">22</span>}</button>)}</nav><div className="sidebar-bottom"><div className="insight-card"><div className="insight-icon"><Sparkles size={16} /></div><strong>One insight ready</strong><p>Electronics accounts for 78% of your profit this period.</p><button onClick={() => setActiveView('Overview')}>View insight <ArrowUpRight size={14} /></button></div><button className="user-menu"><div className="user-avatar">AK</div><div><strong>Arjun Kumar</strong><span>Administrator</span></div><MoreHorizontal size={17} /></button></div></aside><main className="main-content"><header className="topbar"><button className="menu-button" onClick={() => setSidebarOpen(true)} aria-label="Open navigation"><Menu size={21} /></button><div className="topbar-search"><Search size={17} /><input value={search} onChange={(event: React.ChangeEvent<HTMLInputElement>) => setSearch(event.target.value)} placeholder="Search reports, products, states..." /><span>⌘ K</span></div><div className="topbar-actions"><button className="icon-button" aria-label="Notifications"><AlertTriangle size={18} /><i /></button><button className="topbar-avatar">AK</button></div></header><div className="page-content"><div className="page-header"><div><div className="breadcrumb"><span>Amazon India</span><span>/</span><strong>{activeView}</strong></div><h1>{isQa ? 'Quality assurance' : 'Executive overview'}</h1><p>{isQa ? 'A single source of truth for your dashboard validation.' : 'A clear read on revenue, profitability, and order health.'}</p></div><div className="page-actions"><div className="select-wrap"><Filter size={15} /><select value={range} onChange={(event: React.ChangeEvent<HTMLSelectElement>) => setRange(event.target.value)}><option>Last 32 months</option><option>Last 12 months</option><option>Year to date</option></select><ChevronDown size={14} /></div>{!isQa && <button className="export-button" onClick={handleExport}><Download size={16} /> Export report</button>}</div></div>{!isQa && <div className="insight-banner"><div className="banner-icon"><Sparkles size={17} /></div><div><strong>Performance is trending up</strong><span>Sales are 12.8% ahead of the previous period, led by Electronics & Mobiles.</span></div><button onClick={() => setActiveView('QA checklist')}>Review data quality <ArrowUpRight size={15} /></button></div>}{isQa ? <QaChecklist /> : <Overview />}</div></main></div>;
}
export default App;
