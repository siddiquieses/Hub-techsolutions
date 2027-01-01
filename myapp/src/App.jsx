import { useEffect, useState } from 'react'
import './App.css'

const icons = {
  grid: <><rect x="3" y="3" width="7" height="7" rx="1.5" /><rect x="14" y="3" width="7" height="7" rx="1.5" /><rect x="14" y="14" width="7" height="7" rx="1.5" /><rect x="3" y="14" width="7" height="7" rx="1.5" /></>,
  receipt: <><path d="M4 3h16v18l-3-2-3 2-3-2-3 2-4-2z" /><path d="M8 8h8M8 12h8M8 16h4" /></>,
  users: <><path d="M16 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" /><circle cx="10" cy="7" r="4" /><path d="M20 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" /></>,
  chart: <><path d="M3 3v18h18" /><path d="m19 9-5 5-4-4-5 5" /><path d="M15 9h4v4" /></>,
  search: <><circle cx="11" cy="11" r="7" /><path d="m20 20-4-4" /></>,
  bell: <><path d="M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9" /><path d="M10 21h4" /></>,
  chevron: <path d="m9 18 6-6-6-6" />,
  down: <path d="m7 10 5 5 5-5" />,
  arrow: <><path d="M7 17 17 7M7 7h10v10" /></>,
  plus: <><path d="M12 5v14M5 12h14" /></>,
  filter: <><path d="M4 7h16M7 12h10m-7 5h4" /><circle cx="8" cy="7" r="1" /><circle cx="15" cy="12" r="1" /></>,
  download: <><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" /><path d="m7 10 5 5 5-5M12 15V3" /></>,
  more: <><circle cx="5" cy="12" r="1" /><circle cx="12" cy="12" r="1" /><circle cx="19" cy="12" r="1" /></>,
  wallet: <><rect x="3" y="5" width="18" height="15" rx="2" /><path d="M3 9h18M16 14h2" /><path d="M6 5V3h12v2" /></>,
  eye: <><path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7-10-7-10-7Z" /><circle cx="12" cy="12" r="3" /></>,
  lock: <><rect x="4" y="10" width="16" height="11" rx="2" /><path d="M8 10V7a4 4 0 0 1 8 0v3" /></>,
  calendar: <><rect x="3" y="5" width="18" height="16" rx="2" /><path d="M16 3v4M8 3v4M3 11h18" /></>,
  close: <><path d="m18 6-12 12M6 6l12 12" /></>,
  logout: <><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" /><path d="m16 17 5-5-5-5M21 12H9" /></>,
  image: <><rect x="3" y="3" width="18" height="18" rx="3" /><circle cx="8.5" cy="8.5" r="1.5" /><path d="m21 15-5-5L5 21" /></>,
  whatsapp: <><path d="M20.5 11.5a8.5 8.5 0 0 1-12.6 7.4L3 20l1.2-4.7A8.5 8.5 0 1 1 20.5 11.5Z" /><path d="M8.5 8.5c.4 2.1 2.1 3.8 4.2 4.2l1.1-1.1 2 .9-.2 1.7c-4.2.7-8.9-4-8.2-8.2l1.7-.2.9 2z" /></>,
  edit: <><path d="M12 20h9" /><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L8 18l-4 1 1-4z" /></>,
  trash: <><path d="M3 6h18M8 6V4h8v2m3 0-1 14H6L5 6m4 4v6m6-6v6" /></>,
}

function Icon({ name, size = 20, strokeWidth = 1.8, ...props }) {
  return <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" {...props}>{icons[name]}</svg>
}

const initialTransactions = [
  { id: 'TXN-2481', name: 'Ayesha Khan', initials: 'AK', detail: 'Product design · Order #1082', account: 'Faysal Bank', amount: 24500, date: '2026-12-28', status: 'Completed', color: 'lavender', direction: 'received' },
  { id: 'TXN-2480', name: 'Bilal Ahmed', initials: 'BA', detail: 'Laptop accessories · Order #1081', account: 'Easypaisa', amount: 12800, date: '2026-12-27', status: 'Completed', color: 'peach', direction: 'received' },
  { id: 'TXN-2479', name: 'Hira Malik', initials: 'HM', detail: 'Software service · Order #1080', account: 'Faysal Bank', amount: 42000, date: '2026-12-26', status: 'Pending', color: 'mint', direction: 'received' },
  { id: 'TXN-2478', name: 'Usman Tariq', initials: 'UT', detail: 'Poster design · Order #1079', account: 'Easypaisa', amount: 7500, date: '2026-12-24', status: 'Completed', color: 'blue', direction: 'received' },
  { id: 'TXN-2477', name: 'Sara Iqbal', initials: 'SI', detail: 'Computer accessories · Order #1078', account: 'Faysal Bank', amount: 18900, date: '2026-12-22', status: 'Completed', color: 'pink', direction: 'received' },
  { id: 'TXN-2476', name: 'Hamza Noor', initials: 'HN', detail: 'Website development · Order #1077', account: 'Easypaisa', amount: 56000, date: '2026-12-20', status: 'Failed', color: 'yellow', direction: 'received' },
  { id: 'TXN-2475', name: 'Zainab Shah', initials: 'ZS', detail: 'Invitation cards · Order #1076', account: 'Faysal Bank', amount: 9600, date: '2026-11-19', status: 'Completed', color: 'lavender', direction: 'received' },
  { id: 'TXN-2474', name: 'Daniyal Raza', initials: 'DR', detail: 'IT support · Order #1075', account: 'Easypaisa', amount: 15000, date: '2026-11-14', status: 'Completed', color: 'mint', direction: 'received' },
  { id: 'TXN-2473', name: 'Noor Fatima', initials: 'NF', detail: 'Brand identity · Order #1074', account: 'Faysal Bank', amount: 32500, date: '2026-10-09', status: 'Completed', color: 'peach', direction: 'received' },
  { id: 'TXN-2472', name: 'Ali Hassan', initials: 'AH', detail: 'Computer accessories · Order #1073', account: 'Easypaisa', amount: 21400, date: '2026-09-18', status: 'Completed', color: 'blue', direction: 'received' },
  { id: 'TXN-2471', name: 'Mariam Yousuf', initials: 'MY', detail: 'Social media package · Order #1072', account: 'Faysal Bank', amount: 28000, date: '2026-08-11', status: 'Completed', color: 'pink', direction: 'received' },
]

const transactionDatabase = 'hub-tech-payment-records'
const transactionStore = 'manual-transactions'
const settingsStore = 'settings'

function openTransactionDatabase() {
  return new Promise((resolve, reject) => {
    if (!window.indexedDB) {
      reject(new Error('This browser does not support local transaction storage.'))
      return
    }
    const request = window.indexedDB.open(transactionDatabase, 2)
    request.onupgradeneeded = () => {
      if (!request.result.objectStoreNames.contains(transactionStore)) {
        request.result.createObjectStore(transactionStore, { keyPath: 'id' })
      }
      if (!request.result.objectStoreNames.contains(settingsStore)) {
        request.result.createObjectStore(settingsStore)
      }
    }
    request.onsuccess = () => resolve(request.result)
    request.onerror = () => reject(request.error || new Error('Could not open local transaction storage.'))
    request.onblocked = () => reject(new Error('Local transaction storage is blocked by another open tab.'))
  })
}

function loadManualTransactions() {
  return openTransactionDatabase().then((database) => new Promise((resolve, reject) => {
    const transaction = database.transaction(transactionStore, 'readonly')
    const request = transaction.objectStore(transactionStore).getAll()
    request.onsuccess = () => resolve(request.result)
    request.onerror = () => reject(request.error || new Error('Could not load saved payment entries.'))
    transaction.oncomplete = () => database.close()
    transaction.onerror = () => {
      database.close()
      reject(transaction.error || new Error('Could not load saved payment entries.'))
    }
    transaction.onabort = () => {
      database.close()
      reject(transaction.error || new Error('Loading saved payment entries was cancelled.'))
    }
  }))
}

function saveManualTransaction(entry) {
  return openTransactionDatabase().then((database) => new Promise((resolve, reject) => {
    const transaction = database.transaction(transactionStore, 'readwrite')
    transaction.objectStore(transactionStore).put(entry)
    transaction.oncomplete = () => {
      database.close()
      resolve()
    }
    transaction.onerror = () => {
      database.close()
      reject(transaction.error || new Error('Could not save this payment entry.'))
    }
    transaction.onabort = () => {
      database.close()
      reject(transaction.error || new Error('Saving this payment entry was cancelled.'))
    }
  }))
}

function deleteManualTransaction(id) {
  return openTransactionDatabase().then((database) => new Promise((resolve, reject) => {
    const transaction = database.transaction(transactionStore, 'readwrite')
    transaction.objectStore(transactionStore).delete(id)
    transaction.oncomplete = () => {
      database.close()
      resolve()
    }
    transaction.onerror = () => {
      database.close()
      reject(transaction.error || new Error('Could not delete this payment entry.'))
    }
    transaction.onabort = () => {
      database.close()
      reject(transaction.error || new Error('Deleting this payment entry was cancelled.'))
    }
  }))
}

function loadCompanyName() {
  return openTransactionDatabase().then((database) => new Promise((resolve, reject) => {
    const transaction = database.transaction(settingsStore, 'readonly')
    const request = transaction.objectStore(settingsStore).get('companyName')
    request.onsuccess = () => resolve(request.result || 'Nagarments')
    request.onerror = () => reject(request.error || new Error('Could not load the company name.'))
    transaction.oncomplete = () => database.close()
    transaction.onerror = () => {
      database.close()
      reject(transaction.error || new Error('Could not load the company name.'))
    }
  }))
}

function saveCompanyName(name) {
  return openTransactionDatabase().then((database) => new Promise((resolve, reject) => {
    const transaction = database.transaction(settingsStore, 'readwrite')
    transaction.objectStore(settingsStore).put(name, 'companyName')
    transaction.oncomplete = () => {
      database.close()
      resolve()
    }
    transaction.onerror = () => {
      database.close()
      reject(transaction.error || new Error('Could not save the company name.'))
    }
    transaction.onabort = () => {
      database.close()
      reject(transaction.error || new Error('Saving the company name was cancelled.'))
    }
  }))
}

const months = [
  { value: '2027-01', label: 'January 2027' },
  { value: '2026-12', label: 'December 2026' },
  { value: '2026-11', label: 'November 2026' },
  { value: '2026-10', label: 'October 2026' },
  { value: '2026-09', label: 'September 2026' },
  { value: '2026-08', label: 'August 2026' },
  { value: 'all', label: 'All time' },
]

const initialTeam = [
  { name: 'Abdul Rehman', email: 'abdul@hubtech.pk', role: 'Owner', initials: 'AR', color: 'blue', active: true },
  { name: 'Sana Imran', email: 'sana@hubtech.pk', role: 'Viewer', initials: 'SI', color: 'lavender', active: true },
  { name: 'Faizan Ali', email: 'faizan@hubtech.pk', role: 'Viewer', initials: 'FA', color: 'mint', active: true },
]

const navItems = [
  { id: 'Overview', icon: 'grid' },
  { id: 'Transactions', icon: 'receipt' },
  { id: 'Team access', icon: 'users' },
  { id: 'Reports', icon: 'chart' },
]

function money(value) {
  return `Rs. ${Number(value).toLocaleString('en-PK')}`
}

function localDateValue() {
  const date = new Date()
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`
}

function normalizeWhatsAppPhone(phone) {
  const digits = phone.replace(/\D/g, '')
  if (digits.startsWith('00')) return digits.slice(2)
  if (digits.startsWith('0')) return `92${digits.slice(1)}`
  return digits
}

function whatsappLink(transaction, companyName = 'Nagarments') {
  const phone = normalizeWhatsAppPhone(transaction.contactPhone)
  const direction = transaction.direction === 'paid' ? 'PAYMENT PAID' : 'PAYMENT RECEIVED'
  const party = transaction.direction === 'paid' ? 'Paid to' : 'Received from'
  const message = `${companyName}\n${direction}\nAmount: ${money(transaction.amount)}\n${party}: ${transaction.name}\nAccount: ${transaction.account}\nDate: ${transaction.date}\nSlip: ${transaction.id}`
  return `https://wa.me/${phone}?text=${encodeURIComponent(message)}`
}

function Brand() {
  return <div className="brand-lockup">
    <div className="brand-symbol"><span>h</span><i /></div>
    <div className="brand-name">hub tech<span>solutions</span></div>
  </div>
}

function Sidebar({ page, setPage, role }) {
  return <aside className="sidebar">
    <Brand />
    <div className="workspace-switcher">
      <div className="workspace-avatar">H</div>
      <div className="workspace-copy"><strong>Hub Tech Solutions</strong><span>Business workspace</span></div>
      <Icon name="down" size={16} />
    </div>
    <span className="nav-label">WORKSPACE</span>
    <nav className="main-nav" aria-label="Main navigation">
      {navItems.map((item) => <button key={item.id} className={`nav-item ${page === item.id ? 'active' : ''}`} onClick={() => setPage(item.id)}>
        <Icon name={item.icon} size={19} /><span>{item.id}</span>{item.id === 'Team access' && <span className="nav-count">3</span>}
      </button>)}
    </nav>
    <div className="sidebar-bottom">
      <div className="help-card">
        <div className="help-icon"><Icon name="wallet" size={17} /></div>
        <strong>Need a hand?</strong>
        <p>Our support team is happy to help.</p>
        <a href="tel:03172471679">Contact support <Icon name="chevron" size={14} /></a>
      </div>
      <div className="sidebar-user">
        <div className="avatar avatar-blue">AR</div>
        <div className="user-copy"><strong>Abdul Rehman</strong><span>{role}</span></div>
        <button className="icon-button sidebar-menu" aria-label="Account options"><Icon name="more" /></button>
      </div>
      <div className="sidebar-credit">DEVELOPED BY <strong>HUB TECH SOLUTIONS</strong></div>
    </div>
  </aside>
}

function Header({ page, role, onNavigate }) {
  const titles = {
    Overview: ['Good morning, Abdul', 'Here’s what’s happening with your business today.'],
    Transactions: ['Transactions', 'Track payments received and payments made.'],
    'Team access': ['Team access', 'Manage who can view your business finances.'],
    Reports: ['Reports', 'A clear picture of your incoming payments.'],
  }
  return <header className="topbar">
    <div className="mobile-brand"><Brand /></div>
    <div className="page-heading"><div className="breadcrumb">Workspace <Icon name="chevron" size={13} /> <span>{page}</span></div><h1>{titles[page][0]}</h1><p>{titles[page][1]}</p></div>
    <div className="header-actions">
      <button className="icon-button notification-button" aria-label="Notifications"><Icon name="bell" size={19} /><i /></button>
      <button className="profile-control" onClick={() => onNavigate(role === 'Owner' ? 'Team access' : 'Overview')} aria-label={`Current role ${role}`}>
        <span className="avatar avatar-blue">AR</span><span className="profile-copy"><strong>Abdul Rehman</strong><small>{role}</small></span><Icon name="down" size={15} />
      </button>
    </div>
  </header>
}

function SelectControl({ label, value, onChange, options, className = '' }) {
  return <label className={`select-control ${className}`}>
    <span className="sr-only">{label}</span>
    <select aria-label={label} value={value} onChange={(event) => onChange(event.target.value)}>
      {options.map((option) => <option key={option.value} value={option.value}>{option.label}</option>)}
    </select>
    <Icon name="down" size={15} />
  </label>
}

function Chart({ month, account }) {
  const selected = month === '2027-01' ? 'Jan' : month === '2026-11' ? 'Nov' : month === '2026-10' ? 'Oct' : month === '2026-09' ? 'Sep' : month === '2026-08' ? 'Aug' : 'Dec'
  const points = account === 'Easypaisa' ? '0,119 58,105 116,112 174,77 232,89 290,54 348,65 406,38 464,48 522,18' : account === 'all' ? '0,127 58,110 116,117 174,83 232,94 290,63 348,71 406,42 464,54 522,22' : '0,127 58,121 116,100 174,107 232,68 290,83 348,43 406,61 464,35 522,16'
  const monthsOnChart = selected === 'Dec' ? ['01 Dec', '04 Dec', '07 Dec', '10 Dec', '13 Dec', '16 Dec', '19 Dec', '22 Dec', '25 Dec', '28 Dec'] : ['01', '04', '07', '10', '13', '16', '19', '22', '25', '28']
  return <div className="chart-wrap">
    <div className="chart-y-labels"><span>60k</span><span>45k</span><span>30k</span><span>15k</span><span>0</span></div>
    <div className="chart-main">
      <div className="chart-grid"><i /><i /><i /><i /><i /></div>
      <svg className="chart-svg" viewBox="0 0 522 150" preserveAspectRatio="none" role="img" aria-label={`${account === 'all' ? 'All accounts' : account} incoming payment trend`}>
        <defs><linearGradient id="chartFill" x1="0" x2="0" y1="0" y2="1"><stop offset="0%" stopColor="#1187ec" stopOpacity=".18" /><stop offset="100%" stopColor="#1187ec" stopOpacity="0" /></linearGradient></defs>
        <polygon points={`0,150 ${points} 522,150`} fill="url(#chartFill)" />
        <polyline points={points} fill="none" stroke="#1487ed" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" vectorEffect="non-scaling-stroke" />
        <circle cx="522" cy={points.split(' ').pop().split(',')[1]} r="5" fill="#fff" stroke="#1487ed" strokeWidth="3" vectorEffect="non-scaling-stroke" />
      </svg>
      <div className="chart-x-labels">{monthsOnChart.map((label) => <span key={label}>{label}</span>)}</div>
    </div>
  </div>
}

function AccountCard({ account, balance, amount, accent, onClick, selected }) {
  const isFaysal = account === 'Faysal Bank'
  return <button className={`account-card ${selected ? 'selected' : ''}`} onClick={onClick}>
    <span className={`bank-mark ${accent}`}>{isFaysal ? <span className="faysal-mark">F</span> : <span className="easy-mark">e</span>}</span>
    <span className="account-text"><span>{account}</span><strong>{money(balance)}</strong><small>••••  {isFaysal ? '4821' : '0936'}</small></span>
    <span className={`account-change ${amount.startsWith('−') ? 'negative-change' : ''}`}>{amount}<small>selected period</small></span>
  </button>
}

function TransactionTable({ rows, search, onSearch, compact = false, canManage = false, companyName, onEditEntry, onDeleteEntry, onSaveCompanyName, onUpdateTransaction }) {
  const [receipt, setReceipt] = useState(null)
  const [slip, setSlip] = useState(null)
  return <div className={`transactions-table ${compact ? 'compact' : ''}`}>
    <div className="table-tools">
      <div><h3>{compact ? 'Recent transactions' : 'All transactions'}</h3><p>{rows.length} payment{rows.length === 1 ? '' : 's'} found</p></div>
      <label className="search-box"><Icon name="search" size={17} /><input value={search} onChange={(event) => onSearch(event.target.value)} placeholder="Search transactions" aria-label="Search transactions" /></label>
    </div>
    {rows.length === 0 ? <div className="empty-state"><div className="empty-icon"><Icon name="search" /></div><strong>No payments found</strong><span>Try changing your search or filters.</span></div> : <>
      <div className="table-scroll"><table><thead><tr><th>PAYMENT</th><th>ACCOUNT</th><th>DATE</th><th>STATUS</th><th className="amount-col">AMOUNT</th></tr></thead><tbody>
        {rows.map((transaction) => <tr key={transaction.id}>
          <td><div className="payment-person"><span className={`avatar avatar-${transaction.color}`}>{transaction.initials}</span><span><strong>{transaction.name}</strong><small>{transaction.detail}</small><span className="transaction-actions">
            <span className={`direction-tag direction-${transaction.direction || 'received'}`}>{transaction.direction === 'paid' ? 'Paid out' : 'Received'}</span>
            {transaction.source === 'manual' && <button className="slip-action" onClick={() => setSlip(transaction)}><Icon name="receipt" size={12} /> Slip</button>}
            {transaction.receiptData && <button className="receipt-action" onClick={() => setReceipt(transaction)}><Icon name="image" size={12} /> Receipt</button>}
            {transaction.contactPhone && <a className="whatsapp-action" href={whatsappLink(transaction, companyName)} target="_blank" rel="noreferrer"><Icon name="whatsapp" size={12} /> WhatsApp</a>}
            {canManage && transaction.source === 'manual' && <button className="row-action" onClick={() => onEditEntry(transaction)} aria-label={`Edit ${transaction.name} payment`}><Icon name="edit" size={12} /></button>}
            {canManage && transaction.source === 'manual' && <button className="row-action row-delete" onClick={() => onDeleteEntry(transaction)} aria-label={`Delete ${transaction.name} payment`}><Icon name="trash" size={12} /></button>}
          </span></span></div></td>
          <td><span className={`bank-dot ${transaction.account === 'Easypaisa' ? 'easy-dot' : ''}`} />{transaction.account}</td>
          <td>{new Date(`${transaction.date}T12:00:00`).toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' })}</td>
          <td><span className={`status status-${transaction.status.toLowerCase()}`}><i />{transaction.status}</span></td>
          <td className="amount-col"><strong className={`payment-amount ${transaction.direction === 'paid' ? 'amount-out' : 'amount-in'}`}>{transaction.direction === 'paid' ? '− ' : '+ '}{money(transaction.amount)}</strong></td>
        </tr>)}
      </tbody></table></div>
      {!compact && <div className="table-footer"><span>Showing <strong>{rows.length}</strong> of <strong>{rows.length}</strong> payments</span><div><button disabled aria-label="Previous page">‹</button><button className="page-current">1</button><button disabled aria-label="Next page">›</button></div></div>}
    </>}
    {receipt && <div className="modal-backdrop receipt-backdrop" onMouseDown={(event) => { if (event.target === event.currentTarget) setReceipt(null) }}><section className="receipt-modal" role="dialog" aria-modal="true" aria-label={`Receipt for ${receipt.name}`}>
      <div className="receipt-modal-header"><span><strong>Payment receipt</strong><small>{receipt.name} · {money(receipt.amount)}</small></span><button className="icon-button" onClick={() => setReceipt(null)} aria-label="Close receipt"><Icon name="close" /></button></div>
      <img src={receipt.receiptData} alt={`Receipt uploaded for ${receipt.name}`} />
    </section></div>}
    {slip && <PaymentSlipModal transaction={slip} companyName={companyName} onClose={() => setSlip(null)} onSaveCompanyName={onSaveCompanyName} onUpdateTransaction={onUpdateTransaction} />}
  </div>
}

function TransactionEntryModal({ initialEntry, onClose, onSave, saveError }) {
  const [direction, setDirection] = useState(initialEntry?.direction || 'received')
  const [form, setForm] = useState(() => initialEntry ? {
    name: initialEntry.name,
    amount: String(initialEntry.amount),
    account: initialEntry.account,
    date: initialEntry.date,
    contactPhone: initialEntry.contactPhone || '',
    detail: initialEntry.detail || '',
  } : { name: '', amount: '', account: 'Faysal Bank', date: localDateValue(), contactPhone: '', detail: '' })
  const [receipt, setReceipt] = useState(initialEntry?.receiptData ? { name: initialEntry.receiptName, data: initialEntry.receiptData } : null)
  const [error, setError] = useState('')
  const [isReadingReceipt, setIsReadingReceipt] = useState(false)
  const [isSaving, setIsSaving] = useState(false)

  const handleReceipt = (event) => {
    const file = event.target.files && event.target.files[0]
    setError('')
    setReceipt(null)
    if (!file) {
      setIsReadingReceipt(false)
      return
    }
    if (!file.type.startsWith('image/')) {
      setError('Receipt must be an image file.')
      setIsReadingReceipt(false)
      event.target.value = ''
      return
    }
    if (file.size > 5 * 1024 * 1024) {
      setError('Receipt image must be 5 MB or smaller.')
      setIsReadingReceipt(false)
      event.target.value = ''
      return
    }
    setIsReadingReceipt(true)
    const reader = new FileReader()
    reader.onload = () => {
      setIsReadingReceipt(false)
      if (typeof reader.result !== 'string') {
        setError('Could not read this image. Please select it again.')
        return
      }
      setReceipt({ name: file.name, data: reader.result })
    }
    reader.onerror = () => {
      setIsReadingReceipt(false)
      setError('Could not read this image. Please select it again.')
    }
    reader.readAsDataURL(file)
  }

  const submitEntry = async (event) => {
    event.preventDefault()
    const phone = normalizeWhatsAppPhone(form.contactPhone)
    if (form.contactPhone.trim() && (phone.length < 10 || phone.length > 15)) {
      setError('Enter a valid WhatsApp number with country code.')
      return
    }
    const name = form.name.trim()
    const entry = {
      id: initialEntry?.id || `TXN-${Date.now()}`,
      name,
      initials: name.split(/\s+/).map((part) => part[0]).join('').slice(0, 2).toUpperCase(),
      detail: form.detail.trim() || (direction === 'paid' ? 'Business payment' : 'Manual payment entry'),
      account: form.account,
      amount: Number(form.amount),
      date: form.date,
      status: 'Completed',
      color: 'blue',
      direction,
      contactPhone: form.contactPhone.trim(),
      receiptName: receipt?.name || '',
      receiptData: receipt?.data || '',
      source: 'manual',
    }
    setIsSaving(true)
    const saved = await onSave(entry)
    setIsSaving(false)
    if (!saved) setError('This entry could not be saved. Check the storage warning and try again.')
  }

  return <div className="modal-backdrop" onMouseDown={(event) => { if (event.target === event.currentTarget) onClose() }}><section className="entry-modal" role="dialog" aria-modal="true" aria-labelledby="entry-title">
    <div className="modal-heading"><span className="modal-icon"><Icon name="receipt" size={21} /></span><button className="icon-button" onClick={onClose} aria-label="Close"><Icon name="close" /></button></div>
    <h2 id="entry-title">{initialEntry ? 'Edit payment entry' : 'Add payment entry'}</h2><p>Record money received or a payment made.</p>
    <div className="direction-switch" role="group" aria-label="Entry type">
      <button type="button" className={direction === 'received' ? 'selected' : ''} onClick={() => setDirection('received')}><Icon name="arrow" size={15} /> Received</button>
      <button type="button" className={direction === 'paid' ? 'selected paid-selected' : ''} onClick={() => setDirection('paid')}><Icon name="arrow" size={15} /> Paid out</button>
    </div>
    <form onSubmit={submitEntry}>
      <label>{direction === 'paid' ? 'Paid to' : 'Received from'}<input autoFocus required value={form.name} onChange={(event) => setForm({ ...form, name: event.target.value })} placeholder="Person or business name" /></label>
      <div className="entry-fields-row">
        <label>Amount (PKR)<input required type="number" min="0.01" step="0.01" value={form.amount} onChange={(event) => setForm({ ...form, amount: event.target.value })} placeholder="e.g. 5,000" /></label>
        <label>Account<select value={form.account} onChange={(event) => setForm({ ...form, account: event.target.value })}><option>Faysal Bank</option><option>Easypaisa</option></select></label>
      </div>
      <div className="entry-fields-row">
        <label>Date<input required type="date" value={form.date} onChange={(event) => setForm({ ...form, date: event.target.value })} /></label>
        <label>WhatsApp number <span className="optional-label">Optional</span><input type="tel" inputMode="tel" value={form.contactPhone} onChange={(event) => { setForm({ ...form, contactPhone: event.target.value }); setError('') }} placeholder="03XX XXXXXXX" /></label>
      </div>
      <label>Note <span className="optional-label">Optional</span><input value={form.detail} onChange={(event) => setForm({ ...form, detail: event.target.value })} placeholder="What was this payment for?" /></label>
      <label className="receipt-upload-label">Receipt image <span className="optional-label">Optional · up to 5 MB</span>
        <span className={`receipt-dropzone ${receipt ? 'has-receipt' : ''}`}><Icon name={receipt ? 'image' : 'plus'} size={17} /><span>{receipt ? receipt.name : 'Choose a receipt photo'}</span><input type="file" accept="image/*" onChange={handleReceipt} /></span>
      </label>
      {receipt && <img className="receipt-preview" src={receipt.data} alt="Selected receipt preview" />}
      {error && <p className="form-error" role="alert">{error}</p>}
      <div className="entry-note"><Icon name="whatsapp" size={16} /><span>Add a WhatsApp number to share this payment entry from the transaction list.</span></div>
      {saveError && <p className="form-error" role="alert">{saveError}</p>}
      <div className="modal-buttons"><button type="button" className="outline-button" onClick={onClose}>Cancel</button><button type="submit" className="primary-button" disabled={isReadingReceipt || isSaving}>{isReadingReceipt ? 'Loading image…' : isSaving ? 'Saving…' : initialEntry ? 'Update entry' : 'Save entry'} {!isReadingReceipt && !isSaving && <Icon name="chevron" size={15} />}</button></div>
    </form>
  </section></div>
}

function PaymentSlipModal({ transaction, companyName, onClose, onSaveCompanyName, onUpdateTransaction }) {
  const [companyDraft, setCompanyDraft] = useState(companyName)
  const [companyError, setCompanyError] = useState('')
  const [phoneDraft, setPhoneDraft] = useState(transaction.contactPhone || '')
  const [phoneError, setPhoneError] = useState('')
  const displayCompany = companyDraft.trim() || 'Your Company Name'
  const paid = transaction.direction === 'paid'
  const phoneDigits = normalizeWhatsAppPhone(phoneDraft)
  const canShareToPhone = phoneDigits.length >= 10 && phoneDigits.length <= 15

  const saveCompany = async () => {
    const name = companyDraft.trim() || 'Nagarments'
    setCompanyDraft(name)
    const saved = await onSaveCompanyName(name)
    setCompanyError(saved ? '' : 'Company name could not be saved on this device.')
  }

  const saveCustomerPhone = async () => {
    if (!phoneDraft.trim()) return
    if (!canShareToPhone) {
      setPhoneError('Enter a valid customer WhatsApp number.')
      return
    }
    const saved = await onUpdateTransaction({ ...transaction, contactPhone: phoneDraft.trim() })
    setPhoneError(saved ? '' : 'Customer number could not be saved on this device.')
  }

  return <div className="modal-backdrop slip-modal-backdrop" onMouseDown={(event) => { if (event.target === event.currentTarget) onClose() }}><section className="slip-dialog" role="dialog" aria-modal="true" aria-labelledby="slip-dialog-title">
    <div className="slip-dialog-heading"><span><strong id="slip-dialog-title">Invoice / payment slip</strong><small>Customer receipt, PDF, and WhatsApp sharing</small></span><button className="icon-button" onClick={onClose} aria-label="Close payment slip"><Icon name="close" /></button></div>
    <label className="slip-company-editor">Company name on slip<input value={companyDraft} onChange={(event) => { setCompanyDraft(event.target.value); setCompanyError('') }} onBlur={saveCompany} placeholder="Nagarments" /><small>This name is saved for your next slip.</small></label>
    <label className="slip-company-editor">Customer WhatsApp number<input type="tel" inputMode="tel" value={phoneDraft} onChange={(event) => { setPhoneDraft(event.target.value); setPhoneError('') }} onBlur={saveCustomerPhone} placeholder="03XX XXXXXXX" /><small>Enter the customer's number to share this slip directly.</small></label>
    {companyError && <p className="form-error" role="alert">{companyError}</p>}
    {phoneError && <p className="form-error" role="alert">{phoneError}</p>}
    <article className="receipt-slip">
      <div className="slip-brand-row"><span className="slip-brand-mark">{displayCompany.slice(0, 1).toUpperCase()}</span><span><strong>{displayCompany}</strong><small>PAYMENT {paid ? 'VOUCHER' : 'RECEIPT'}</small></span><span className={`slip-type ${paid ? 'slip-paid' : ''}`}>{paid ? 'PAID OUT' : 'RECEIVED'}</span></div>
      <div className={`slip-amount ${paid ? 'slip-amount-out' : ''}`}><small>{paid ? 'AMOUNT PAID' : 'AMOUNT RECEIVED'}</small><strong>{paid ? '− ' : '+ '}{money(transaction.amount)}</strong><span>PKR</span></div>
      <div className="slip-details">
        <div><span>Invoice / slip no.</span><strong>{transaction.id}</strong></div>
        <div><span>{paid ? 'Paid to' : 'Received from'}</span><strong>{transaction.name}</strong></div>
        <div><span>Account</span><strong>{transaction.account}</strong></div>
        <div><span>Date</span><strong>{new Date(`${transaction.date}T12:00:00`).toLocaleDateString('en-GB', { day: '2-digit', month: 'long', year: 'numeric' })}</strong></div>
        {transaction.detail && <div><span>Note</span><strong>{transaction.detail}</strong></div>}
        {phoneDraft && <div><span>Customer WhatsApp</span><strong>{phoneDraft}</strong></div>}
      </div>
      <div className="slip-business-contacts"><span>Business contact</span><strong>WhatsApp 03172471679 · Call 03196582415</strong></div>
      <div className="slip-thanks">Thank you for your business · {displayCompany}</div>
    </article>
    <div className="slip-actions">
      {canShareToPhone ? <a className="whatsapp-slip-button" href={whatsappLink({ ...transaction, contactPhone: phoneDraft }, displayCompany)} target="_blank" rel="noreferrer"><Icon name="whatsapp" size={17} /> Share to customer</a> : <button className="whatsapp-slip-button whatsapp-slip-disabled" onClick={() => setPhoneError('Enter a valid customer WhatsApp number to share the slip.')}><Icon name="whatsapp" size={17} /> Add customer number</button>}
      <button className="primary-button" onClick={() => window.print()}><Icon name="receipt" size={16} /> Print / Save PDF</button>
    </div>
    <p className="slip-share-note">WhatsApp opens a pre-filled invoice message for this customer. Save the PDF first if you also want to attach the slip file.</p>
  </section></div>
}

function Overview({ month, setMonth, account, setAccount, transactions, role, onNavigate, onAddEntry, storageReady, companyName, onEditEntry, onDeleteEntry, onSaveCompanyName, onUpdateTransaction }) {
  const [search, setSearch] = useState('')
  const [showBalance, setShowBalance] = useState(true)
  const visibleTransactions = transactions.filter((item) =>
    (account === 'all' || item.account === account) && (month === 'all' || item.date.startsWith(month)) &&
    `${item.name} ${item.id} ${item.detail} ${item.account}`.toLowerCase().includes(search.toLowerCase()),
  )
  const periodRows = transactions.filter((item) => (month === 'all' || item.date.startsWith(month)) && (account === 'all' || item.account === account))
  const completedRows = periodRows.filter((item) => item.status === 'Completed' && item.direction !== 'paid')
  const paidOutTotal = periodRows.filter((item) => item.status === 'Completed' && item.direction === 'paid').reduce((sum, item) => sum + item.amount, 0)
  const total = completedRows.reduce((sum, item) => sum + item.amount, 0)
  const faysalTotal = completedRows.filter((item) => item.account === 'Faysal Bank').reduce((sum, item) => sum + item.amount, 0)
  const easypaisaTotal = completedRows.filter((item) => item.account === 'Easypaisa').reduce((sum, item) => sum + item.amount, 0)
  const balances = { 'Faysal Bank': 482650, Easypaisa: 186320 }
  transactions.filter((item) => item.source === 'manual' && item.status === 'Completed').forEach((item) => {
    balances[item.account] += item.direction === 'paid' ? -item.amount : item.amount
  })
  const selectedBalance = account === 'all' ? balances['Faysal Bank'] + balances.Easypaisa : balances[account]
  const periodNet = (accountName) => transactions.filter((item) => item.account === accountName && item.status === 'Completed' && (month === 'all' || item.date.startsWith(month)))
    .reduce((sum, item) => sum + (item.direction === 'paid' ? -item.amount : item.amount), 0)
  const formatDelta = (value) => `${value < 0 ? '−' : '+'} ${money(Math.abs(value))}`
  return <>
    <div className="overview-toolbar">
      <div className="demo-note"><span className="live-dot" /> Demo workspace <span className="note-divider">·</span> Sample data</div>
      <div className="filter-row">
        <SelectControl label="Filter by month" value={month} onChange={setMonth} options={months.map((item) => ({ value: item.value, label: item.value === 'all' ? 'All time' : item.label }))} />
        <button className="outline-button" onClick={() => { setMonth('2026-12'); setAccount('all'); setSearch('') }}><Icon name="filter" size={17} /> Reset filters</button>
        {role === 'Owner' && <button className="primary-button add-entry-button" onClick={onAddEntry} disabled={!storageReady}><Icon name="plus" size={16} /> Add entry</button>}
      </div>
    </div>
    <section className="balance-banner">
      <div className="balance-copy"><span className="eyebrow"><span className="balance-dot" /> TOTAL AVAILABLE BALANCE <button className="balance-eye" onClick={() => setShowBalance(!showBalance)} aria-label={showBalance ? 'Hide balances' : 'Show balances'}><Icon name="eye" size={16} /></button></span>
        <div className="balance-amount">{showBalance ? money(selectedBalance) : 'Rs. ••••••'}<span className="balance-currency">PKR</span></div>
        <p>Across your connected accounts <span className="sync-label"><i /> Updated just now</span></p>
      </div>
      <div className="balance-decoration"><span className="orbit orbit-one" /><span className="orbit orbit-two" /><span className="orbit orbit-three" /><span className="deco-dot dot-one" /><span className="deco-dot dot-two" /><span className="deco-dot dot-three" /></div>
      <button className="balance-details" onClick={() => onNavigate('Transactions')}>View transactions <Icon name="chevron" size={15} /></button>
    </section>
    <section className="account-section">
      <div className="section-heading"><div><h2>Your accounts</h2><p>Balances across your payment channels</p></div><span className="secure-label"><Icon name="lock" size={14} /> Private to you</span></div>
      <div className="account-grid">
        <AccountCard account="Faysal Bank" balance={balances['Faysal Bank']} amount={formatDelta(periodNet('Faysal Bank'))} accent="faysal" selected={account === 'Faysal Bank'} onClick={() => setAccount(account === 'Faysal Bank' ? 'all' : 'Faysal Bank')} />
        <AccountCard account="Easypaisa" balance={balances.Easypaisa} amount={formatDelta(periodNet('Easypaisa'))} accent="easypaisa" selected={account === 'Easypaisa'} onClick={() => setAccount(account === 'Easypaisa' ? 'all' : 'Easypaisa')} />
        <button className="connect-card" onClick={() => onNavigate('Team access')}><span className="connect-plus"><Icon name="plus" size={19} /></span><span><strong>Need team access?</strong><small>Invite your team to view</small></span><Icon name="chevron" size={17} /></button>
      </div>
    </section>
    <div className="dashboard-grid">
      <section className="panel chart-panel">
        <div className="panel-heading"><div><h2>Payment activity</h2><p>Incoming payments over time</p></div><span className="chart-total">{money(total)}<small>{months.find((item) => item.value === month)?.label || 'December 2026'}</small></span></div>
        <div className="chart-legend"><span><i /> Incoming</span><span><i className="legend-pale" /> Previous period</span></div>
        <Chart month={month} account={account} />
      </section>
      <section className="panel summary-panel">
        <div className="panel-heading"><div><h2>Payment summary</h2><p>{months.find((item) => item.value === month)?.label || 'Selected period'}</p></div><button className="icon-button small-more" aria-label="Summary options"><Icon name="more" size={19} /></button></div>
        <div className="summary-highlight"><span className="summary-icon"><Icon name="arrow" size={18} /></span><span><small>Total received</small><strong>{money(total)}</strong></span><span className="summary-change">+12.8%</span></div>
        <div className="summary-row"><span><i className="summary-dot faysal-dot" />Faysal Bank</span><strong>{money(faysalTotal)}</strong></div>
        <div className="summary-row"><span><i className="summary-dot easy-summary-dot" />Easypaisa</span><strong>{money(easypaisaTotal)}</strong></div>
        <div className="summary-row"><span><i className="summary-dot paid-summary-dot" />Paid out</span><strong className="outgoing-total">− {money(paidOutTotal)}</strong></div>
        <div className="summary-bottom"><span>Received payments</span><strong>{completedRows.length}</strong></div>
      </section>
    </div>
    <section className="panel recent-panel">
      <div className="recent-filter"><SelectControl label="Filter transactions by account" value={account} onChange={setAccount} options={[{ value: 'all', label: 'All accounts' }, { value: 'Faysal Bank', label: 'Faysal Bank' }, { value: 'Easypaisa', label: 'Easypaisa' }]} /></div>
      <TransactionTable rows={visibleTransactions.slice(0, 5)} search={search} onSearch={setSearch} compact canManage={role === 'Owner'} companyName={companyName} onEditEntry={onEditEntry} onDeleteEntry={onDeleteEntry} onSaveCompanyName={onSaveCompanyName} onUpdateTransaction={onUpdateTransaction} />
      {visibleTransactions.length > 5 && <button className="view-all-link" onClick={() => onNavigate('Transactions')}>View all transactions <Icon name="chevron" size={15} /></button>}
    </section>
    {role === 'Viewer' && <div className="viewer-notice"><Icon name="eye" size={17} /><span>You have <strong>view-only access</strong>. Contact your owner to request changes.</span></div>}
  </>
}

function TransactionsPage({ month, setMonth, account, setAccount, transactions, role, onAddEntry, storageReady, companyName, onEditEntry, onDeleteEntry, onSaveCompanyName, onUpdateTransaction }) {
  const [search, setSearch] = useState('')
  const filtered = transactions.filter((item) => (month === 'all' || item.date.startsWith(month)) && (account === 'all' || item.account === account) &&
    `${item.name} ${item.id} ${item.detail} ${item.account} ${item.status}`.toLowerCase().includes(search.toLowerCase()))
  return <><div className="overview-toolbar page-toolbar"><div className="demo-note"><span className="live-dot" /> {transactions.some((item) => item.source === 'manual') ? 'Includes your manual entries' : 'Showing sample transaction data'}</div><div className="filter-row">
    <SelectControl label="Filter by month" value={month} onChange={setMonth} options={months.map((item) => ({ value: item.value, label: item.value === 'all' ? 'All time' : item.label }))} />
    <SelectControl label="Filter by account" value={account} onChange={setAccount} options={[{ value: 'all', label: 'All accounts' }, { value: 'Faysal Bank', label: 'Faysal Bank' }, { value: 'Easypaisa', label: 'Easypaisa' }]} />
    {role === 'Owner' && <button className="primary-button add-entry-button" onClick={onAddEntry} disabled={!storageReady}><Icon name="plus" size={16} /> Add entry</button>}
  </div></div>
    <section className="panel full-transactions-panel"><TransactionTable rows={filtered} search={search} onSearch={setSearch} canManage={role === 'Owner'} companyName={companyName} onEditEntry={onEditEntry} onDeleteEntry={onDeleteEntry} onSaveCompanyName={onSaveCompanyName} onUpdateTransaction={onUpdateTransaction} /></section>
  </>
}

function TeamPage({ team, setTeam, role, setRole }) {
  const [showInvite, setShowInvite] = useState(false)
  const [form, setForm] = useState({ name: '', email: '', role: 'Viewer' })
  const [notice, setNotice] = useState('')
  const addMember = (event) => {
    event.preventDefault()
    if (role !== 'Owner') return
    if (team.some((member) => member.email.toLowerCase() === form.email.trim().toLowerCase())) {
      setNotice('This email already has workspace access.')
      return
    }
    const name = form.name.trim()
    setTeam([...team, { name, email: form.email.trim(), role: form.role, initials: name.split(/\s+/).map((part) => part[0]).join('').slice(0, 2).toUpperCase(), color: 'peach', active: true }])
    setForm({ name: '', email: '', role: 'Viewer' })
    setNotice(`${name} has been added as ${form.role.toLowerCase()}.`)
    setShowInvite(false)
  }
  if (role !== 'Owner') return <section className="panel team-access-denied">
    <span className="access-denied-icon"><Icon name="lock" size={21} /></span>
    <h2>Owner access required</h2>
    <p>Team access settings are private to the workspace owner. You can still view your account balances and transactions.</p>
    <button className="primary-button" onClick={() => setRole('Owner')}>Preview as owner</button>
  </section>
  return <>
    <div className="overview-toolbar"><div className="demo-note"><span className="live-dot" /> {team.length} team members <span className="note-divider">·</span> Owner controlled</div><div className="filter-row">
      <button className="primary-button invite-button" onClick={() => { setNotice(''); setShowInvite(true) }}><Icon name="plus" size={17} /> Invite a member</button>
    </div></div>
    {notice && <div className="inline-notice"><span>{notice}</span><button onClick={() => setNotice('')} aria-label="Dismiss"><Icon name="close" size={16} /></button></div>}
    <section className="role-banner"><span className="role-icon"><Icon name="lock" size={20} /></span><span><strong>You're in control of your business finances.</strong><small>Team members with the Viewer role can see balances and transactions only. They can't edit or manage your accounts.</small></span><span className="role-shield">OWNER<br />CONTROLLED</span></section>
    <section className="panel members-panel">
      <div className="panel-heading"><div><h2>People with access</h2><p>Only people you invite can see this workspace</p></div><span className="members-count">{team.length} members</span></div>
      <div className="members-table"><div className="member-table-head"><span>MEMBER</span><span>ROLE & PERMISSIONS</span><span>STATUS</span><span /></div>
        {team.map((member) => <div className="member-row" key={member.email}><div className="member-info"><span className={`avatar avatar-${member.color}`}>{member.initials}</span><span><strong>{member.name}</strong><small>{member.email}</small></span></div>
          <div className="member-role"><span className={`role-pill ${member.role === 'Owner' ? 'owner-pill' : ''}`}><Icon name={member.role === 'Owner' ? 'lock' : 'eye'} size={13} />{member.role}</span><small>{member.role === 'Owner' ? 'Full access · Owner' : 'View balances & transactions'}</small></div>
          <div><span className="status status-completed"><i /> Active</span></div>
          <div className="member-actions">{member.role === 'Owner' ? <span className="owner-tag">YOU</span> : <button className="icon-button" aria-label={`Remove ${member.name}`} onClick={() => { setTeam(team.filter((item) => item.email !== member.email)); setNotice(`${member.name} has been removed from the workspace.`) }}><Icon name="close" size={16} /></button>}</div>
        </div>)}
      </div>
      <div className="members-footnote"><Icon name="lock" size={15} /><span>Access is private and can only be changed by the workspace owner.</span></div>
    </section>
    <div className="role-permission-grid">
      <div className="panel permission-card"><span className="permission-icon owner-permission"><Icon name="lock" /></span><div><strong>Owner</strong><span>Full workspace access</span></div><span className="permission-tag">YOU</span><p>View balances, manage transactions, and invite or remove team members.</p></div>
      <div className="panel permission-card"><span className="permission-icon viewer-permission"><Icon name="eye" /></span><div><strong>Viewer</strong><span>Read-only access</span></div><span className="permission-tag viewer-tag">DEFAULT</span><p>View account balances and transaction history. No editing or team management.</p></div>
    </div>
    <div className="role-preview"><span>Preview as:</span><button className={role === 'Owner' ? 'preview-active' : ''} onClick={() => setRole('Owner')}>Owner</button><button className={role === 'Viewer' ? 'preview-active' : ''} onClick={() => setRole('Viewer')}>Viewer</button><span className="preview-hint">Switch roles to preview the dashboard experience.</span></div>
    {showInvite && <div className="modal-backdrop" onMouseDown={(event) => { if (event.target === event.currentTarget) setShowInvite(false) }}><section className="invite-modal" role="dialog" aria-modal="true" aria-labelledby="invite-title">
      <div className="modal-heading"><span className="modal-icon"><Icon name="users" size={21} /></span><button className="icon-button" onClick={() => setShowInvite(false)} aria-label="Close"><Icon name="close" /></button></div>
      <h2 id="invite-title">Invite a team member</h2><p>Add someone to your workspace. You can change or remove their access anytime.</p>
      <form onSubmit={addMember}><label>Full name<input autoFocus required value={form.name} onChange={(event) => setForm({ ...form, name: event.target.value })} placeholder="e.g. Ayesha Khan" /></label><label>Email address<input required type="email" value={form.email} onChange={(event) => setForm({ ...form, email: event.target.value })} placeholder="name@company.com" /></label><label>Access role<select value={form.role} onChange={(event) => setForm({ ...form, role: event.target.value })}><option value="Viewer">Viewer — view-only</option><option value="Admin">Admin — full access except team settings</option></select></label>
        <div className="invite-permission"><Icon name="eye" size={16} /><span><strong>Viewer access is read-only.</strong> Team members can't make payments or change account settings.</span></div>
        <div className="modal-buttons"><button type="button" className="outline-button" onClick={() => setShowInvite(false)}>Cancel</button><button type="submit" className="primary-button">Add member <Icon name="chevron" size={15} /></button></div>
      </form>
    </section></div>}
  </>
}

function ReportsPage({ month, setMonth, transactions, setPage }) {
  const filtered = transactions.filter((item) => month === 'all' || item.date.startsWith(month))
  const successful = filtered.filter((item) => item.status === 'Completed' && item.direction !== 'paid')
  const total = successful.reduce((sum, item) => sum + item.amount, 0)
  const faysal = successful.filter((item) => item.account === 'Faysal Bank').reduce((sum, item) => sum + item.amount, 0)
  const easy = total - faysal
  return <><div className="overview-toolbar"><div className="demo-note"><span className="live-dot" /> Monthly business report</div><div className="filter-row"><SelectControl label="Filter report by month" value={month} onChange={setMonth} options={months.map((item) => ({ value: item.value, label: item.value === 'all' ? 'All time' : item.label }))} /></div></div>
    <div className="report-cards"><div className="panel report-card"><span className="report-icon report-blue"><Icon name="arrow" /></span><span>Total received</span><strong>{money(total)}</strong><small>Successful incoming payments</small></div><div className="panel report-card"><span className="report-icon report-green"><Icon name="receipt" /></span><span>Completed payments</span><strong>{successful.length}</strong><small>Across all connected accounts</small></div><div className="panel report-card"><span className="report-icon report-orange"><Icon name="wallet" /></span><span>Average payment</span><strong>{money(successful.length ? Math.round(total / successful.length) : 0)}</strong><small>Per successful transaction</small></div></div>
    <section className="panel report-breakdown"><div className="panel-heading"><div><h2>By account</h2><p>Breakdown of received payments</p></div></div>
      <div className="breakdown-row"><span className="bank-mark faysal"><span className="faysal-mark">F</span></span><span className="breakdown-copy"><strong>Faysal Bank</strong><small>{total ? Math.round((faysal / total) * 100) : 0}% of total received</small></span><div className="breakdown-track"><i style={{ width: `${total ? (faysal / total) * 100 : 0}%` }} /></div><strong>{money(faysal)}</strong></div>
      <div className="breakdown-row"><span className="bank-mark easypaisa"><span className="easy-mark">e</span></span><span className="breakdown-copy"><strong>Easypaisa</strong><small>{total ? Math.round((easy / total) * 100) : 0}% of total received</small></span><div className="breakdown-track easy-track"><i style={{ width: `${total ? (easy / total) * 100 : 0}%` }} /></div><strong>{money(easy)}</strong></div>
      <button className="view-all-link report-link" onClick={() => setPage('Transactions')}>Review transactions <Icon name="chevron" size={15} /></button>
    </section><div className="report-disclaimer"><Icon name="lock" size={15} /><span>Reports are calculated from the sample transactions shown in this demo workspace.</span></div>
  </>
}

function App() {
  const [page, setPage] = useState('Overview')
  const [month, setMonth] = useState('2026-12')
  const [account, setAccount] = useState('all')
  const [team, setTeam] = useState(initialTeam)
  const [role, setRole] = useState('Owner')
  const [transactions, setTransactions] = useState(initialTransactions)
  const [showEntry, setShowEntry] = useState(false)
  const [editingEntry, setEditingEntry] = useState(null)
  const [companyName, setCompanyName] = useState('Nagarments')
  const [storageReady, setStorageReady] = useState(false)
  const [storageError, setStorageError] = useState('')

  useEffect(() => {
    let active = true
    Promise.all([loadManualTransactions(), loadCompanyName()])
      .then(([savedEntries, savedCompanyName]) => {
        if (!active) return
        setTransactions([...initialTransactions, ...savedEntries].sort((first, second) => second.date.localeCompare(first.date) || second.id.localeCompare(first.id)))
        setCompanyName(savedCompanyName)
        setStorageReady(true)
      })
      .catch((error) => {
        if (!active) return
        setStorageError(error instanceof Error ? error.message : 'Could not load saved payment entries.')
        setStorageReady(true)
      })
    return () => { active = false }
  }, [])

  const addTransaction = async (entry) => {
    try {
      await saveManualTransaction(entry)
    } catch (error) {
      setStorageError(error instanceof Error ? error.message : 'Could not save this payment entry.')
      return false
    }
    setStorageError('')
    setTransactions((current) => {
      const exists = current.some((item) => item.id === entry.id)
      const next = exists ? current.map((item) => item.id === entry.id ? entry : item) : [...current, entry]
      return next.sort((first, second) => second.date.localeCompare(first.date) || second.id.localeCompare(first.id))
    })
    setMonth(entry.date.slice(0, 7))
    setAccount('all')
    setPage('Transactions')
    setShowEntry(false)
    setEditingEntry(null)
    return true
  }

  const editTransaction = (entry) => {
    setEditingEntry(entry)
    setShowEntry(true)
  }

  const removeTransaction = async (entry) => {
    if (!window.confirm(`Delete the payment entry for ${entry.name}? This cannot be undone.`)) return
    try {
      await deleteManualTransaction(entry.id)
    } catch (error) {
      setStorageError(error instanceof Error ? error.message : 'Could not delete this payment entry.')
      return
    }
    setStorageError('')
    setTransactions((current) => current.filter((item) => item.id !== entry.id))
  }

  const updateCompanyName = async (name) => {
    try {
      await saveCompanyName(name)
    } catch (error) {
      setStorageError(error instanceof Error ? error.message : 'Could not save the company name.')
      return false
    }
    setCompanyName(name)
    setStorageError('')
    return true
  }

  const updateTransaction = async (entry) => {
    try {
      await saveManualTransaction(entry)
    } catch (error) {
      setStorageError(error instanceof Error ? error.message : 'Could not save this payment entry.')
      return false
    }
    setStorageError('')
    setTransactions((current) => current.map((item) => item.id === entry.id ? entry : item))
    return true
  }

  const beginNewEntry = () => {
    setEditingEntry(null)
    setShowEntry(true)
  }

  return <div className="app-shell">
    <Sidebar page={page} setPage={setPage} role={role} />
    <main className="main-area">
      <Header page={page} role={role} onNavigate={setPage} />
      <div className="mobile-nav" aria-label="Mobile navigation">{navItems.map((item) => <button key={item.id} className={page === item.id ? 'active' : ''} onClick={() => setPage(item.id)}><Icon name={item.icon} size={19} /><span>{item.id === 'Team access' ? 'Team' : item.id}</span></button>)}</div>
      <div className="content-area">
        {storageError && <div className="storage-warning" role="alert"><Icon name="lock" size={16} /><span>Local transaction storage issue: {storageError}</span></div>}
        {page === 'Overview' && <Overview month={month} setMonth={setMonth} account={account} setAccount={setAccount} transactions={transactions} role={role} onNavigate={setPage} onAddEntry={beginNewEntry} storageReady={storageReady} companyName={companyName} onEditEntry={editTransaction} onDeleteEntry={removeTransaction} onSaveCompanyName={updateCompanyName} onUpdateTransaction={updateTransaction} />}
        {page === 'Transactions' && <TransactionsPage month={month} setMonth={setMonth} account={account} setAccount={setAccount} transactions={transactions} role={role} onAddEntry={beginNewEntry} storageReady={storageReady} companyName={companyName} onEditEntry={editTransaction} onDeleteEntry={removeTransaction} onSaveCompanyName={updateCompanyName} onUpdateTransaction={updateTransaction} />}
        {page === 'Team access' && <TeamPage team={team} setTeam={setTeam} role={role} setRole={setRole} />}
        {page === 'Reports' && <ReportsPage month={month} setMonth={setMonth} transactions={transactions} setPage={setPage} />}
        <footer className="app-footer"><span>© 2027 Hub Tech Solutions</span><span className="footer-contact"><a href="https://wa.me/923172471679">WhatsApp 03172471679</a><a href="tel:03196582415">Call 03196582415</a></span><span>Secure business payments <i /> Made for your business</span></footer>
      </div>
    </main>
    {showEntry && <TransactionEntryModal key={editingEntry?.id || 'new'} initialEntry={editingEntry} onClose={() => { setShowEntry(false); setEditingEntry(null) }} onSave={addTransaction} saveError={storageError} />}
  </div>
}

export default App
