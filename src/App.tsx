import { useMemo, useState } from 'react'
import {
  Activity, ArrowDownLeft, ArrowUpRight, Bell, ChevronDown,
  CircleHelp, Command, Copy, CreditCard, LayoutDashboard,
  LogOut, Menu, MoreHorizontal, Plus, Search, Settings,
  ShieldCheck, Wallet, X, Zap
} from 'lucide-react'

const assets = [
  { name: 'Bitcoin', symbol: 'BTC', amount: '0.8421 BTC', value: 56842.10, change: '+4.82%', color: '#f7931a', icon: '?' },
  { name: 'Ethereum', symbol: 'ETH', amount: '4.2800 ETH', value: 13284.65, change: '+2.31%', color: '#8296ef', icon: '?' },
  { name: 'Solana', symbol: 'SOL', amount: '42.500 SOL', value: 6420.80, change: '-1.24%', color: '#a58bfa', icon: '?' },
  { name: 'USD Coin', symbol: 'USDC', amount: '8,450.00 USDC', value: 8450.00, change: '+0.01%', color: '#2775ca', icon: '$' }
]

const transactions = [
  { name: 'Received Bitcoin', address: 'bc1q...8x2k', date: 'Today, 10:42 AM', amount: '+0.024 BTC', value: '+$1,620.40', type: 'in', symbol: '?', color: '#f7931a' },
  { name: 'Ethereum transfer', address: '0x71...9f21', date: 'Today, 9:18 AM', amount: '-0.35 ETH', value: '-$1,085.20', type: 'out', symbol: '?', color: '#8296ef' },
  { name: 'Solana received', address: '7xK...2mPq', date: 'Yesterday', amount: '+12.5 SOL', value: '+$1,887.50', type: 'in', symbol: '?', color: '#a58bfa' },
  { name: 'USDC transfer', address: '0x92...3d10', date: 'Dec 16, 2026', amount: '-500 USDC', value: '-$500.00', type: 'out', symbol: '$', color: '#2775ca' },
  { name: 'Bitcoin received', address: 'bc1p...4j9m', date: 'Dec 15, 2026', amount: '+0.10 BTC', value: '+$6,740.00', type: 'in', symbol: '?', color: '#f7931a' }
]

const nav = [
  { label: 'Overview', icon: LayoutDashboard },
  { label: 'My wallets', icon: Wallet },
  { label: 'Transactions', icon: Activity },
  { label: 'Analytics', icon: CreditCard }
]

function App() {
  const [active, setActive] = useState('Overview')
  const [period, setPeriod] = useState('1W')
  const [search, setSearch] = useState('')
  const [connected, setConnected] = useState(false)
  const [showWallet, setShowWallet] = useState(false)
  const [notice, setNotice] = useState('')
  const [mobileNav, setMobileNav] = useState(false)

  const filtered = useMemo(() =>
    transactions.filter(t => `${t.name} ${t.address} ${t.amount}`.toLowerCase().includes(search.toLowerCase())),
    [search]
  )

  const notify = (message: string) => {
    setNotice(message)
    window.setTimeout(() => setNotice(''), 2600)
  }

  const copyAddress = async () => {
    try {
      await navigator.clipboard.writeText('0x71C7656EC7ab88b098defB751B7401B5f6d8976F')
      notify('Demo wallet address copied')
    } catch {
      notify('Clipboard unavailable in this browser')
    }
  }

  return (
    <div className="app-shell">
      <aside className={`sidebar ${mobileNav ? 'mobile-open' : ''}`}>
        <div className="brand"><div className="brand-mark"><Command size={21}/></div><span>vault<span className="brand-dot">.</span></span></div>
        <div className="workspace"><div className="workspace-icon">H</div><div><strong>Personal workspace</strong><small>Free plan</small></div><ChevronDown size={15}/></div>
        <div className="nav-label">WORKSPACE</div>
        <nav>{nav.map(item => <button key={item.label} className={`nav-item ${active === item.label ? 'active' : ''}`} onClick={() => {setActive(item.label);setMobileNav(false)}}><item.icon size={18}/>{item.label}{item.label === 'Transactions' && <span className="nav-count">5</span>}</button>)}</nav>
        <div className="nav-label tools-label">PREFERENCES</div>
        <button className="nav-item" onClick={() => notify('Settings are coming soon')}><Settings size={18}/>Settings</button>
        <button className="nav-item" onClick={() => notify('Help center is coming soon')}><CircleHelp size={18}/>Help center</button>
        <div className="sidebar-bottom">
          <div className="upgrade-card"><div className="upgrade-icon"><Zap size={17}/></div><strong>Unlock more with Vault Pro</strong><p>Get advanced insights and unlimited wallets.</p><button onClick={() => notify('Pro plans are coming soon')}>Explore plans <ArrowUpRight size={14}/></button></div>
          <div className="profile"><div className="avatar">HE</div><div><strong>Hemmanuel</strong><small>Personal account</small></div><MoreHorizontal size={19}/></div>
        </div>
      </aside>

      <main className="main">
        <header className="topbar">
          <button className="mobile-menu" onClick={() => setMobileNav(!mobileNav)}><Menu/></button>
          <div className="breadcrumb">Workspace <span>/</span> <strong>{active}</strong></div>
          <div className="top-actions"><div className="live-indicator"><span/> All systems operational</div><button className="icon-button" onClick={() => notify('You are all caught up')}><Bell size={18}/></button><div className="top-avatar">HE</div></div>
        </header>

        <div className="content">
          <div className="page-heading"><div><div className="eyebrow">SATURDAY, DECEMBER 19, 2026</div><h1>{active === 'Overview' ? 'Good evening, Hemmanuel' : active}</h1><p>Here's what's happening with your digital assets.</p></div><button className="primary-button" onClick={() => setShowWallet(true)}><Plus size={17}/> Connect wallet</button></div>

          <section className="stats-grid">
            <div className="stat-card balance-card"><div className="stat-top"><span>Total portfolio value</span><span className="stat-icon"><Wallet size={17}/></span></div><div className="balance">$84,997<span className="decimal">.55</span></div><div className="stat-bottom"><span className="positive"><ArrowUpRight size={15}/> 3.42%</span><span>vs. last week</span></div><div className="balance-glow"/></div>
            <div className="stat-card"><div className="stat-top"><span>Assets</span><span className="stat-icon"><Activity size={17}/></span></div><div className="stat-number">04 <small>assets</small></div><div className="stat-bottom"><span className="muted">Across 3 networks</span></div><div className="mini-bars"><i/><i/><i/><i/></div></div>
            <div className="stat-card"><div className="stat-top"><span>24h change</span><span className="stat-icon"><Zap size={17}/></span></div><div className="stat-number positive-text">+$2,840.32</div><div className="stat-bottom"><span className="positive"><ArrowUpRight size={15}/> 3.46%</span><span>past 24 hours</span></div></div>
            <div className="stat-card"><div className="stat-top"><span>Transactions</span><span className="stat-icon"><CreditCard size={17}/></span></div><div className="stat-number">128</div><div className="stat-bottom"><span className="muted">12 this week</span></div><div className="transaction-spark"><i/><i/><i/><i/><i/><i/><i/><i/><i/><i/><i/><i/></div></div>
          </section>

          <section className="middle-grid">
            <div className="panel chart-panel"><div className="panel-heading"><div><h2>Portfolio performance</h2><p>Track how your assets are performing</p></div><button className="select-button" onClick={() => setPeriod(period === '1W' ? '1M' : period === '1M' ? '1Y' : '1W')}>{period}<ChevronDown size={14}/></button></div><div className="chart-summary"><strong>$84,997.55</strong><span className="positive">? $2,810.24 (3.42%)</span></div><div className="chart"><div className="chart-y"><span>$90k</span><span>$80k</span><span>$70k</span><span>$60k</span></div><svg viewBox="0 0 700 190" preserveAspectRatio="none" role="img" aria-label="Portfolio performance chart"><defs><linearGradient id="area" x1="0" x2="0" y1="0" y2="1"><stop offset="0%" stopColor="#9275ff" stopOpacity=".28"/><stop offset="100%" stopColor="#9275ff" stopOpacity="0"/></linearGradient></defs><path d="M0 145 C30 130 40 142 70 119 S120 130 150 105 S190 120 220 90 S260 110 290 88 S330 95 360 69 S400 91 430 61 S475 79 500 48 S540 65 570 43 S620 59 650 28 S680 35 700 15 L700 190 L0 190Z" fill="url(#area)"/><path d="M0 145 C30 130 40 142 70 119 S120 130 150 105 S190 120 220 90 S260 110 290 88 S330 95 360 69 S400 91 430 61 S475 79 500 48 S540 65 570 43 S620 59 650 28 S680 35 700 15" fill="none" stroke="#9a82ff" strokeWidth="2.7" vectorEffect="non-scaling-stroke"/><circle cx="700" cy="15" r="5" fill="#b7a5ff" stroke="#171323" strokeWidth="3"/></svg></div><div className="chart-x"><span>Dec 13</span><span>Dec 14</span><span>Dec 15</span><span>Dec 16</span><span>Dec 17</span><span>Dec 18</span><span>Dec 19</span></div></div>
            <div className="panel allocation-panel"><div className="panel-heading"><div><h2>Asset allocation</h2><p>Your portfolio breakdown</p></div><button className="dots-button" onClick={() => notify('Allocation options')}><MoreHorizontal/></button></div><div className="donut-wrap"><div className="donut"><div className="donut-center"><strong>$85k</strong><span>Total value</span></div></div></div><div className="allocation-list">{assets.map((a,i)=><div className="allocation-row" key={a.symbol}><span className="legend-dot" style={{background:a.color}}/><span>{a.name}</span><strong>{[67,16,8,9][i]}%</strong></div>)}</div></div>
          </section>

          <section className="panel assets-panel"><div className="panel-heading"><div><h2>Your assets</h2><p>An overview of your current holdings</p></div><button className="text-button" onClick={() => setActive('My wallets')}>View all <ArrowUpRight size={15}/></button></div><div className="table-wrap"><table><thead><tr><th>ASSET</th><th>BALANCE</th><th>PRICE VALUE</th><th>24H CHANGE</th><th/></tr></thead><tbody>{assets.map(a=><tr key={a.symbol}><td><div className="asset-name"><div className="coin-icon" style={{background:`${a.color}20`,color:a.color}}>{a.icon}</div><div><strong>{a.name}</strong><small>{a.symbol}</small></div></div></td><td className="balance-cell">{a.amount}</td><td className="value-cell">${a.value.toLocaleString('en-US',{minimumFractionDigits:2,maximumFractionDigits:2})}</td><td><span className={a.change.startsWith('+')?'positive':'negative'}>{a.change}</span></td><td><button className="dots-button" onClick={() => notify(`${a.name} selected`)}><MoreHorizontal size={18}/></button></td></tr>)}</tbody></table></div></section>

          <section className="panel transactions-panel"><div className="panel-heading"><div><h2>Recent transactions</h2><p>Your latest wallet activity</p></div><div className="transaction-actions"><div className="search-box"><Search size={15}/><input value={search} onChange={e=>setSearch(e.target.value)} placeholder="Search transactions"/></div><button className="text-button" onClick={() => setActive('Transactions')}>View all <ArrowUpRight size={15}/></button></div></div><div className="transaction-list">{filtered.map((t,i)=><div className="transaction-row" key={i}><div className="transaction-icon" style={{background:`${t.color}20`,color:t.color}}>{t.symbol}</div><div className="transaction-info"><strong>{t.name}</strong><small>{t.address} · {t.date}</small></div><div className="transaction-amount"><strong className={t.type==='in'?'positive':'normal'}>{t.amount}</strong><small>{t.value}</small></div><span className={`status ${t.type==='in'?'completed':'completed'}`}>Completed</span></div>)}{filtered.length===0&&<div className="empty">No matching transactions found.</div>}</div></section>

          <footer><span>© 2026 Vault Finance. Built for clarity.</span><span><ShieldCheck size={14}/> Your data stays yours.</span></footer>
        </div>
      </main>

      {mobileNav&&<button className="mobile-overlay" onClick={()=>setMobileNav(false)} aria-label="Close navigation"/>}
      {showWallet&&<div className="modal-backdrop" onClick={()=>setShowWallet(false)}><div className="wallet-modal" onClick={e=>e.stopPropagation()}><button className="modal-close" onClick={()=>setShowWallet(false)}><X/></button><div className="modal-symbol"><Wallet size={25}/></div><h2>Connect your wallet</h2><p>Connect a wallet to view your digital assets in one place.</p><button className="wallet-option" onClick={()=>{setConnected(true);setShowWallet(false);notify('Demo wallet connected')}}><span className="wallet-option-icon">??</span><span><strong>MetaMask</strong><small>Ethereum wallet</small></span><ArrowUpRight size={17}/></button><button className="wallet-option" onClick={()=>{setConnected(true);setShowWallet(false);notify('Demo wallet connected')}}><span className="wallet-option-icon">?</span><span><strong>Phantom</strong><small>Solana wallet</small></span><ArrowUpRight size={17}/></button><div className="demo-note">Demo interface only. No real wallet is connected.</div></div></div>}
      {notice&&<div className="toast"><ShieldCheck size={17}/>{notice}</div>}
    </div>
  )
}

export default App
