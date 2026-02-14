'use client'

import { useState, useEffect, useMemo } from 'react'
import { EmailCard } from '@/components/EmailCard'
import { EmailDetail } from '@/components/EmailDetail'
import { DropZone } from '@/components/DropZone'
import { cn, extractDomain } from '@/lib/utils'

interface Email {
  id: string
  from: string
  to: string
  subject: string
  date: string
  body: string
  attachments: string[]
  read: boolean
}

const initialEmails: Email[] = [
  {
    id: '1',
    from: 'Sarah Chen <sarah.chen@techcorp.com>',
    to: 'Alex Rivera <alex@designstudio.com>',
    subject: 'Q4 Design System Updates and Component Library Review',
    date: '2024-03-15T09:30:00',
    body: 'Hi Alex, I wanted to follow up on our discussion regarding the new design system components. The button variants and card layouts look fantastic, but we need to adjust the spacing tokens for mobile breakpoints. Could you review the attached specifications and let me know your thoughts on the shadow elevations? We are targeting a release date of April 15th for the complete component library update. The development team is eager to implement these changes once we finalize the specifications. Best regards, Sarah Chen, Senior Product Designer at TechCorp',
    attachments: ['design-specs.pdf', 'tokens.json'],
    read: true
  },
  {
    id: '2',
    from: 'Marcus Johnson <marcus@startup.io>',
    to: 'Alex Rivera <alex@designstudio.com>',
    subject: 'Invoice #2847 - Web Development Services March 2024',
    date: '2024-03-14T16:45:00',
    body: 'Please find attached the invoice for the recent web development work completed on March 12th. The total amount due is $3,450.00 covering frontend implementation, API integration, and responsive testing across mobile and tablet devices. Payment terms are net 15 days as per our agreement. I have included detailed line items showing the breakdown of hours spent on each feature. The e-commerce integration is now fully functional and ready for your review. Let me know if you need any clarification on the charges.',
    attachments: ['invoice-2847.pdf'],
    read: false
  },
  {
    id: '3',
    from: 'Emily Watson <emily.watson@freelance.design>',
    to: 'Alex Rivera <alex@designstudio.com>',
    subject: 'Brand Identity Proposal for GreenLeaf Organics',
    date: '2024-03-13T11:20:00',
    body: 'I have completed the initial brand identity concepts for GreenLeaf Organics. The proposal includes three distinct directions: modern minimalism with earth tones, vintage botanical illustrations, and contemporary geometric patterns. Each concept comes with logo variations, color palettes, and typography recommendations. I have attached the presentation deck for your review. The client meeting is scheduled for next Tuesday at 2 PM. Please let me know which direction you prefer so I can prepare additional mockups for the presentation.',
    attachments: ['greenleaf-proposal.pdf', 'concepts.fig'],
    read: true
  },
  {
    id: '4',
    from: 'David Park <david.park@enterprise-solutions.com>',
    to: 'Alex Rivera <alex@designstudio.com>',
    subject: 'Security Audit Results and Recommended Actions',
    date: '2024-03-12T14:15:00',
    body: 'Our automated security scan has identified three medium-priority vulnerabilities in the authentication module. The issues relate to session timeout handling and password complexity requirements. I recommend implementing the suggested fixes within the next sprint cycle. The detailed report is attached, including code snippets showing the recommended patches. We should also schedule a penetration testing session for the new API endpoints before the public launch. Please confirm your availability for a call tomorrow morning to discuss implementation timelines.',
    attachments: ['security-report.pdf'],
    read: false
  },
  {
    id: '5',
    from: 'Lisa Thompson <lisa@marketing-pros.net>',
    to: 'Alex Rivera <alex@designstudio.com>',
    subject: 'Campaign Analytics for Q1 2024 Performance Review',
    date: '2024-03-11T10:00:00',
    body: 'The first quarter analytics are ready for your review. Our email marketing campaigns achieved a 24% open rate and 3.8% click-through rate, exceeding industry benchmarks by 15%. The new segmentation strategy for the tech-savvy demographic showed particularly strong engagement. I have prepared a comprehensive dashboard showing conversion funnels, A/B test results, and ROI calculations. The attached spreadsheet breaks down performance by channel and campaign type. We should discuss doubling down on the video content strategy given its 45% higher engagement rate compared to static images.',
    attachments: ['q1-analytics.xlsx', 'dashboard-screenshot.png'],
    read: true
  },
  {
    id: '6',
    from: 'James Rodriguez <james.rodriguez@cloud-hosting.com>',
    to: 'Alex Rivera <alex@designstudio.com>',
    subject: 'Server Migration Scheduled for This Weekend',
    date: '2024-03-10T08:30:00',
    body: 'This is a courtesy notice that we will be performing scheduled maintenance and server upgrades this Saturday from 2 AM to 6 AM EST. During this window, all services will experience approximately 30 minutes of downtime while we migrate to the new infrastructure. The upgrade will double our processing capacity and improve response times by 40%. Please ensure any critical tasks are completed before the maintenance window. I will send updates via SMS once the migration is complete and services are verified.',
    attachments: [],
    read: true
  },
  {
    id: '7',
    from: 'Anna Schmidt <anna.schmidt@global-logistics.de>',
    to: 'Alex Rivera <alex@designstudio.com>',
    subject: 'Shipping Confirmation: Design Materials En Route',
    date: '2024-03-09T16:20:00',
    body: 'Your package containing the printed design materials and prototype samples has been dispatched via DHL Express. The tracking number is 7845123698. Expected delivery is March 12th by end of day. The shipment includes 50 copies of the brochure, 10 sample product boxes, and the acrylic display stands we discussed. Please inspect the package upon arrival and report any damage within 24 hours. The customs declaration lists the contents as commercial samples with no commercial value for duty purposes.',
    attachments: ['shipping-label.pdf'],
    read: false
  },
  {
    id: '8',
    from: 'Michael Chang <michael@investment-partners.com>',
    to: 'Alex Rivera <alex@designstudio.com>',
    subject: 'Series A Funding Documentation and Due Diligence',
    date: '2024-03-08T13:45:00',
    body: 'Following our successful pitch meeting last week, the investment committee has approved moving forward with due diligence. Please prepare the requested financial documents, cap table, and IP assignments for review. Our legal team will coordinate with yours on the term sheet negotiations. The proposed timeline suggests closing by May 30th, contingent on satisfactory completion of the audit process. I have attached the preliminary term sheet and due diligence checklist. Please review and return with any questions or concerns by Friday.',
    attachments: ['term-sheet.pdf', 'due-diligence-checklist.docx'],
    read: true
  },
  {
    id: '9',
    from: 'Rachel Green <rachel.green@creative-agency.co.uk>',
    to: 'Alex Rivera <alex@designstudio.com>',
    subject: 'Photography Assets for the Spring Collection Launch',
    date: '2024-03-07T09:15:00',
    body: 'The photography team has completed the shoot for your spring collection. We captured 250 high-resolution images including flat lays, lifestyle shots, and detail close-ups. The editing team has applied the warm, natural color grading you specified. All assets are now available in the shared Dropbox folder. I have also included the usage rights documentation and model release forms. The hero images for the website banner are in the "Web-Optimized" subfolder, compressed to 200KB without noticeable quality loss.',
    attachments: ['photo-specs.pdf'],
    read: true
  },
  {
    id: '10',
    from: 'Tom Wilson <tom.wilson@legal-services.com>',
    to: 'Alex Rivera <alex@designstudio.com>',
    subject: 'Trademark Registration Update: Application Approved',
    date: '2024-03-06T11:30:00',
    body: 'I am pleased to inform you that the United States Patent and Trademark Office has approved your trademark application for the company name and logo. The registration certificate will be issued within 4-6 weeks. Your trademark is now protected in Class 35 for business consulting and Class 42 for software development services. Please review the attached notice of allowance and submit the statement of use within the next six months. We should also discuss filing for international protection in the EU and UK markets given your expansion plans.',
    attachments: ['notice-of-allowance.pdf'],
    read: false
  },
  {
    id: '11',
    from: 'Sophie Martin <sophie.martin@fashion-brand.fr>',
    to: 'Alex Rivera <alex@designstudio.com>',
    subject: 'Collaboration Proposal: Sustainable Packaging Design',
    date: '2024-03-05T15:20:00',
    body: 'I am writing to propose a collaboration on developing biodegradable packaging solutions for our upcoming summer collection. Your expertise in sustainable design would be invaluable for creating packaging that aligns with our zero-waste initiative. We envision using mushroom-based materials and algae inks. The project timeline is aggressive, with samples needed by April 1st for the trade show. I have attached our brand guidelines and sustainability requirements. Would you be available for a video call next Monday to discuss the scope and budget?',
    attachments: ['sustainability-brief.pdf', 'brand-guidelines.pdf'],
    read: true
  },
  {
    id: '12',
    from: 'Chris Anderson <chris.anderson@tech-summit.org>',
    to: 'Alex Rivera <alex@designstudio.com>',
    subject: 'Speaker Confirmation: Design Systems Conference 2024',
    date: '2024-03-04T10:00:00',
    body: 'Congratulations! We are thrilled to confirm your speaking slot at the Design Systems Conference 2024. Your presentation on "Scaling Design Systems in Enterprise Environments" has been scheduled for the main stage on June 15th at 2:30 PM. We expect an audience of 1,200 design professionals and developers. Please submit your final slide deck and speaker bio by May 1st. We will cover travel expenses and accommodation for two nights at the conference hotel. I have attached the speaker agreement and technical requirements document.',
    attachments: ['speaker-agreement.pdf', 'av-requirements.pdf'],
    read: true
  }
]

export default function EmailArchiveViewer() {
  const [emails, setEmails] = useState<Email[]>(initialEmails)
  const [activeTab, setActiveTab] = useState('home')
  const [searchQuery, setSearchQuery] = useState('')
  const [sortBy, setSortBy] = useState('date')
  const [loading, setLoading] = useState(true)
  const [toast, setToast] = useState<{ message: string; type: 'success' | 'error' } | null>(null)
  const [selectedEmail, setSelectedEmail] = useState<Email | null>(null)
  const [darkMode, setDarkMode] = useState(false)
  const [userName, setUserName] = useState('Alex Rivera')
  const [nameError, setNameError] = useState('')

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 800)
    
    const savedEmails = localStorage.getItem('emails')
    const savedName = localStorage.getItem('userName')
    const savedDarkMode = localStorage.getItem('darkMode')
    
    if (savedEmails) {
      try {
        setEmails(JSON.parse(savedEmails))
      } catch (e) {
        console.error('Failed to parse saved emails')
      }
    }
    
    if (savedName) setUserName(savedName)
    if (savedDarkMode) {
      const isDark = savedDarkMode === 'true'
      setDarkMode(isDark)
      if (isDark) document.documentElement.classList.add('dark')
    }
    
    return () => clearTimeout(timer)
  }, [])

  useEffect(() => {
    localStorage.setItem('emails', JSON.stringify(emails))
  }, [emails])

  useEffect(() => {
    localStorage.setItem('userName', userName)
  }, [userName])

  useEffect(() => {
    localStorage.setItem('darkMode', darkMode.toString())
    if (darkMode) {
      document.documentElement.classList.add('dark')
    } else {
      document.documentElement.classList.remove('dark')
    }
  }, [darkMode])

  const filteredEmails = useMemo(() => {
    let filtered = emails
    
    if (searchQuery) {
      try {
        const regex = new RegExp(searchQuery, 'i')
        filtered = emails.filter(email => 
          regex.test(email.subject) || 
          regex.test(email.from) || 
          regex.test(email.body)
        )
      } catch {
        const query = searchQuery.toLowerCase()
        filtered = emails.filter(email => 
          email.subject.toLowerCase().includes(query) || 
          email.from.toLowerCase().includes(query) || 
          email.body.toLowerCase().includes(query)
        )
      }
    }
    
    return filtered.sort((a, b) => {
      if (sortBy === 'date') return new Date(b.date).getTime() - new Date(a.date).getTime()
      if (sortBy === 'subject') return a.subject.localeCompare(b.subject)
      if (sortBy === 'sender') return a.from.localeCompare(b.from)
      return 0
    })
  }, [emails, searchQuery, sortBy])

  const stats = useMemo(() => {
    const total = emails.length
    const unread = emails.filter(e => !e.read).length
    const domains = emails.reduce((acc, email) => {
      const domain = extractDomain(email.from)
      acc[domain] = (acc[domain] || 0) + 1
      return acc
    }, {} as Record<string, number>)
    
    const topDomains = Object.entries(domains)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 5)
    
    return { total, unread, topDomains }
  }, [emails])

  const handleDelete = (id: string) => {
    setEmails(emails.filter(e => e.id !== id))
    setToast({ message: 'Email deleted successfully', type: 'success' })
    setTimeout(() => setToast(null), 3000)
  }

  const handleExport = () => {
    const data = JSON.stringify(filteredEmails, null, 2)
    navigator.clipboard.writeText(data)
    setToast({ message: 'Exported to clipboard', type: 'success' })
    setTimeout(() => setToast(null), 3000)
  }

  const handleExportSingle = (email: Email) => {
    const data = JSON.stringify(email, null, 2)
    navigator.clipboard.writeText(data)
    setToast({ message: 'Email copied to clipboard', type: 'success' })
    setTimeout(() => setToast(null), 3000)
  }

  const handleFilesDrop = (files: File[]) => {
    setLoading(true)
    setTimeout(() => {
      const newEmails: Email[] = files.map((file, index) => ({
        id: `new-${Date.now()}-${index}`,
        from: `Imported <imported@${file.name.split('.')[0]}.local>`,
        to: userName,
        subject: `Imported: ${file.name}`,
        date: new Date().toISOString(),
        body: `This email was imported from ${file.name}. The content would be parsed from the email file in a production environment.`,
        attachments: [],
        read: false
      }))
      
      setEmails(prev => [...newEmails, ...prev])
      setLoading(false)
      setToast({ message: `Imported ${files.length} file(s)`, type: 'success' })
      setTimeout(() => setToast(null), 3000)
    }, 1500)
  }

  const handleNameSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (userName.trim().length < 2) {
      setNameError('Name must be at least 2 characters')
      return
    }
    setNameError('')
    setToast({ message: 'Settings saved', type: 'success' })
    setTimeout(() => setToast(null), 3000)
  }

  const markAsRead = (id: string) => {
    setEmails(emails.map(e => e.id === id ? { ...e, read: true } : e))
  }

  const handleEmailClick = (email: Email) => {
    setSelectedEmail(email)
    if (!email.read) markAsRead(email.id)
  }

  return (
    <div className="min-h-screen bg-cream dark:bg-gray-900 transition-colors duration-300">
      <nav className="sticky top-0 z-40 bg-white border-b-4 border-black shadow-brutal">
        <div className="max-w-6xl mx-auto px-4 py-4 flex justify-between items-center">
          <h1 className="text-2xl font-black tracking-tight">EMAIL ARCHIVE</h1>
          <div className="flex gap-2">
            {['home', 'dashboard', 'settings'].map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={cn(
                  'px-4 py-2 border-4 border-black font-bold uppercase transition-all',
                  activeTab === tab 
                    ? 'bg-accent shadow-brutal-sm translate-x-1 -translate-y-1' 
                    : 'bg-white hover:shadow-brutal-sm hover:translate-x-0.5 hover:-translate-y-0.5'
                )}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>
      </nav>

      <main className="max-w-6xl mx-auto px-4 py-8">
        {activeTab === 'home' && (
          <div className="space-y-8 fade-in-up">
            <div className="bg-white border-4 border-black shadow-brutal p-6">
              <DropZone onFilesDrop={handleFilesDrop} />
            </div>

            <div className="flex flex-col md:flex-row gap-4 items-end">
              <div className="flex-1 w-full">
                <label className="block text-sm font-bold uppercase mb-2">Search (supports regex)</label>
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="e.g., design|meeting|invoice"
                  className="w-full border-4 border-black p-3 font-medium focus:outline-none focus:shadow-brutal-sm transition-shadow"
                />
              </div>
              <div className="w-full md:w-48">
                <label className="block text-sm font-bold uppercase mb-2">Sort By</label>
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="w-full border-4 border-black p-3 font-medium bg-white focus:outline-none focus:shadow-brutal-sm cursor-pointer"
                >
                  <option value="date">Date (Newest)</option>
                  <option value="subject">Subject (A-Z)</option>
                  <option value="sender">Sender (A-Z)</option>
                </select>
              </div>
              <button
                onClick={handleExport}
                className="bg-accent border-4 border-black px-6 py-3 font-bold uppercase shadow-brutal-sm hover:translate-x-1 hover:-translate-y-1 active:shadow-none active:translate-x-0 active:translate-y-0 transition-all w-full md:w-auto"
              >
                Export JSON
              </button>
            </div>

            {loading ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {[...Array(6)].map((_, i) => (
                  <div key={i} className="bg-white border-4 border-black shadow-brutal p-6 h-64 skeleton-shimmer" />
                ))}
              </div>
            ) : filteredEmails.length === 0 ? (
              <div className="text-center py-16 border-4 border-black border-dashed bg-white/50">
                <div className="w-16 h-16 mx-auto mb-4 bg-gray-200 border-4 border-black" />
                <h3 className="text-xl font-bold mb-2">No emails found</h3>
                <p className="text-muted mb-4">Try adjusting your search or import new files</p>
                <button
                  onClick={() => setSearchQuery('')}
                  className="bg-accent border-4 border-black px-6 py-2 font-bold uppercase shadow-brutal-sm hover:translate-x-1 hover:-translate-y-1 active:shadow-none transition-all"
                >
                  Clear Search
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredEmails.map((email, index) => (
                  <EmailCard
                    key={email.id}
                    email={email}
                    onDelete={handleDelete}
                    onClick={() => handleEmailClick(email)}
                    delay={index * 100}
                  />
                ))}
              </div>
            )}
          </div>
        )}

        {activeTab === 'dashboard' && (
          <div className="space-y-8 fade-in-up">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="bg-white border-4 border-black shadow-brutal p-6">
                <div className="text-sm font-bold uppercase text-muted mb-2">Total Emails</div>
                <div className="text-4xl font-black">{stats.total}</div>
              </div>
              <div className="bg-white border-4 border-black shadow-brutal p-6">
                <div className="text-sm font-bold uppercase text-muted mb-2">Unread</div>
                <div className="text-4xl font-black text-accent">{stats.unread}</div>
              </div>
              <div className="bg-white border-4 border-black shadow-brutal p-6">
                <div className="text-sm font-bold uppercase text-muted mb-2">Read Rate</div>
                <div className="text-4xl font-black">
                  {stats.total > 0 ? Math.round(((stats.total - stats.unread) / stats.total) * 100) : 0}%
                </div>
              </div>
            </div>

            <div className="bg-white border-4 border-black shadow-brutal p-6">
              <h2 className="text-2xl font-bold mb-6">Top Sender Domains</h2>
              <div className="space-y-3">
                {stats.topDomains.map(([domain, count], index) => (
                  <div key={domain} className="flex items-center gap-4">
                    <div className="w-8 font-bold">{index + 1}</div>
                    <div className="flex-1 font-medium">{domain}</div>
                    <div className="w-32 bg-gray-200 border-2 border-black h-8 relative">
                      <div 
                        className="absolute inset-y-0 left-0 bg-accent border-r-2 border-black"
                        style={{ width: `${(count / stats.total) * 100}%` }}
                      />
                      <span className="absolute inset-0 flex items-center justify-center text-xs font-bold">
                        {count} emails
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-white border-4 border-black shadow-brutal p-6">
              <h2 className="text-2xl font-bold mb-6">Recent Activity</h2>
              <div className="space-y-4">
                {emails.slice(0, 5).map((email) => (
                  <div key={email.id} className="flex justify-between items-center py-3 border-b-2 border-gray-100 last:border-0">
                    <div>
                      <div className="font-bold">{email.subject}</div>
                      <div className="text-sm text-muted">{email.from}</div>
                    </div>
                    <div className="text-sm font-bold uppercase">
                      {new Date(email.date).toLocaleDateString()}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {activeTab === 'settings' && (
          <div className="max-w-2xl fade-in-up">
            <div className="bg-white border-4 border-black shadow-brutal p-8 space-y-8">
              <div>
                <h2 className="text-3xl font-black mb-2">Settings</h2>
                <p className="text-muted">Manage your preferences and export data</p>
              </div>

              <form onSubmit={handleNameSubmit} className="space-y-6">
                <div>
                  <label className="block text-sm font-bold uppercase mb-2">Display Name</label>
                  <input
                    type="text"
                    value={userName}
                    onChange={(e) => {
                      setUserName(e.target.value)
                      if (e.target.value.trim().length >= 2) setNameError('')
                    }}
                    className={cn(
                      'w-full border-4 p-3 font-medium focus:outline-none transition-shadow',
                      nameError ? 'border-red-500 shadow-[4px_4px_0_0_#ef4444]' : 'border-black focus:shadow-brutal-sm'
                    )}
                  />
                  {nameError && (
                    <p className="mt-2 text-red-500 font-bold text-sm">{nameError}</p>
                  )}
                </div>

                <div className="flex items-center justify-between p-4 border-4 border-black bg-cream">
                  <div>
                    <div className="font-bold uppercase">Dark Mode</div>
                    <div className="text-sm text-muted">Toggle between light and dark themes</div>
                  </div>
                  <button
                    type="button"
                    onClick={() => setDarkMode(!darkMode)}
                    className={cn(
                      'w-16 h-8 border-4 border-black relative transition-colors',
                      darkMode ? 'bg-accent' : 'bg-gray-200'
                    )}
                  >
                    <div className={cn(
                      'absolute top-0.5 bottom-0.5 w-6 bg-white border-2 border-black transition-all',
                      darkMode ? 'left-[calc(100%-1.75rem)]' : 'left-0.5'
                    )} />
                  </button>
                </div>

                <div className="flex gap-4">
                  <button
                    type="submit"
                    className="flex-1 bg-accent border-4 border-black py-3 font-bold uppercase shadow-brutal-sm hover:translate-x-1 hover:-translate-y-1 active:shadow-none active:translate-x-0 active:translate-y-0 transition-all"
                  >
                    Save Changes
                  </button>
                  <button
                    type="button"
                    onClick={handleExport}
                    className="flex-1 bg-white border-4 border-black py-3 font-bold uppercase shadow-brutal-sm hover:translate-x-1 hover:-translate-y-1 active:shadow-none active:translate-x-0 active:translate-y-0 transition-all"
                  >
                    Export All Data
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}
      </main>

      {selectedEmail && (
        <EmailDetail
          email={selectedEmail}
          onClose={() => setSelectedEmail(null)}
          onExport={() => handleExportSingle(selectedEmail)}
        />
      )}

      {toast && (
        <div className={cn(
          'fixed bottom-4 right-4 border-4 border-black p-4 shadow-brutal-lg font-bold z-50 toast-enter',
          toast.type === 'success' ? 'bg-green-400' : 'bg-red-400'
        )}>
          {toast.message}
        </div>
      )}
    </div>
  )
}