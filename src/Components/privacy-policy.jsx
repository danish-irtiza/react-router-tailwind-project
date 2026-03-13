import { useState } from 'react'
import { Link } from 'react-router-dom'

const sections = [
  {
    id: 'information',
    title: '1. Information We Collect',
    content: [
      {
        subtitle: 'Personal Information',
        text: 'When you register or use our services, we may collect information such as your name, email address, phone number, and billing details. This information is provided voluntarily by you when you create an account or make a purchase.'
      },
      {
        subtitle: 'Usage Data',
        text: 'We automatically collect certain information when you visit our platform, including your IP address, browser type, operating system, referring URLs, pages viewed, and the date and time of your visit.'
      },
      {
        subtitle: 'Cookies & Tracking',
        text: 'We use cookies and similar tracking technologies to enhance your experience, analyze usage patterns, and deliver personalized content. You can control cookie preferences through your browser settings.'
      }
    ]
  },
  {
    id: 'usage',
    title: '2. How We Use Your Information',
    content: [
      {
        subtitle: 'Service Delivery',
        text: 'We use your information to provide, maintain, and improve our services, process transactions, send service-related communications, and respond to your inquiries and support requests.'
      },
      {
        subtitle: 'Personalization',
        text: 'We may use your data to personalize your experience, recommend relevant features, and tailor content based on your preferences and usage patterns.'
      },
      {
        subtitle: 'Legal Compliance',
        text: 'We may process your information to comply with applicable laws, regulations, legal processes, or enforceable governmental requests.'
      }
    ]
  },
  {
    id: 'sharing',
    title: '3. Information Sharing',
    content: [
      {
        subtitle: 'Third-Party Service Providers',
        text: 'We may share your information with trusted third-party vendors who assist in operating our platform, processing payments, or conducting our business, subject to confidentiality agreements.'
      },
      {
        subtitle: 'Business Transfers',
        text: 'In the event of a merger, acquisition, or sale of assets, your information may be transferred as part of that transaction. We will notify you before your data is transferred and becomes subject to a different privacy policy.'
      },
      {
        subtitle: 'Legal Requirements',
        text: 'We may disclose your information when required by law, court order, or other governmental authority, or when we believe disclosure is necessary to protect our rights or the safety of others.'
      }
    ]
  },
  {
    id: 'security',
    title: '4. Data Security',
    content: [
      {
        subtitle: 'Security Measures',
        text: 'We implement industry-standard security measures including SSL encryption, secure data storage, and regular security audits to protect your personal information from unauthorized access, alteration, or disclosure.'
      },
      {
        subtitle: 'Data Retention',
        text: 'We retain your personal data only as long as necessary to fulfill the purposes outlined in this policy, unless a longer retention period is required by law.'
      }
    ]
  },
  {
    id: 'rights',
    title: '5. Your Rights',
    content: [
      {
        subtitle: 'Access & Correction',
        text: 'You have the right to access, update, or correct your personal information at any time through your account settings or by contacting our support team.'
      },
      {
        subtitle: 'Data Deletion',
        text: 'You may request deletion of your personal data, subject to certain legal obligations. Upon verified request, we will delete or anonymize your information within 30 days.'
      },
      {
        subtitle: 'Opt-Out',
        text: 'You may opt out of receiving promotional communications at any time by clicking the unsubscribe link in any email or by contacting us directly.'
      }
    ]
  },
  {
    id: 'contact',
    title: '6. Contact Us',
    content: [
      {
        subtitle: 'Privacy Inquiries',
        text: 'If you have any questions, concerns, or requests regarding this Privacy Policy or our data practices, please contact our Privacy Team at privacy@mybrand.com or write to us at our registered address.'
      }
    ]
  }
]

function PrivacyPolicy() {
  const [activeSection, setActiveSection] = useState('information')

  return (
    <div className="min-h-screen bg-gray-50" style={{ fontFamily: "'Georgia', serif" }}>

  
      <div className="px-6 py-16 text-white bg-gray-950">
        <div className="max-w-screen-xl mx-auto">
          <div className="flex items-center gap-2 mb-4 text-sm text-gray-400">
            <Link to="/" className="transition-colors hover:text-orange-400">Home</Link>
            <span>›</span>
            <span className="text-orange-400">Privacy Policy</span>
          </div>
          <h1 className="mb-3 text-4xl font-bold md:text-5xl">Privacy Policy</h1>
          <p className="text-lg text-gray-400">Last updated: {new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}</p>
          <p className="max-w-2xl mt-4 text-gray-300">
            Your privacy matters to us. This policy explains how MyBrand collects, uses, and protects your personal information when you use our services.
          </p>
        </div>
      </div>

  
      <div className="max-w-screen-xl px-6 py-12 mx-auto">
        <div className="flex flex-col gap-8 lg:flex-row">

       
          <aside className="flex-shrink-0 lg:w-64">
            <div className="sticky p-4 bg-white border border-gray-100 shadow-sm rounded-xl top-24">
              <p className="px-2 mb-4 text-xs font-semibold tracking-widest text-gray-400 uppercase">Contents</p>
              <nav className="space-y-1">
                {sections.map((s) => (
                  <a
                    key={s.id}
                    href={`#${s.id}`}
                    onClick={() => setActiveSection(s.id)}
                    className={`block px-3 py-2 rounded-lg text-sm transition-all ${
                      activeSection === s.id
                        ? 'bg-orange-50 text-orange-700 font-semibold border-l-2 border-orange-700'
                        : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
                    }`}
                  >
                    {s.title}
                  </a>
                ))}
              </nav>
            </div>
          </aside>


          <main className="flex-1 space-y-8">
 
            <div className="p-6 border border-orange-200 bg-orange-50 rounded-xl">
              <div className="flex gap-3">
                <span className="text-2xl">🔒</span>
                <div>
                  <h3 className="mb-1 font-semibold text-orange-900">Your data is safe with us</h3>
                  <p className="text-sm text-orange-800">
                    We are committed to protecting your privacy. We never sell your personal data to third parties and always give you control over your information.
                  </p>
                </div>
              </div>
            </div>

          
            {sections.map((section) => (
              <div
                key={section.id}
                id={section.id}
                className="overflow-hidden bg-white border border-gray-100 shadow-sm rounded-xl"
              >
                <div className="px-6 py-4 bg-gray-900">
                  <h2 className="text-lg font-bold text-white">{section.title}</h2>
                </div>
                <div className="p-6 space-y-6">
                  {section.content.map((item, i) => (
                    <div key={i} className={i !== 0 ? 'border-t border-gray-100 pt-6' : ''}>
                      <h3 className="mb-2 font-semibold text-orange-700">{item.subtitle}</h3>
                      <p className="text-sm leading-relaxed text-gray-600">{item.text}</p>
                    </div>
                  ))}
                </div>
              </div>
            ))}

    
            <div className="p-6 text-center text-white bg-gray-900 rounded-xl">
              <p className="text-sm text-gray-300">
                By using MyBrand, you agree to this Privacy Policy. We may update this policy periodically — continued use of our services constitutes acceptance of any changes.
              </p>
              <Link
                to="/terms-condition"
                className="inline-block mt-4 text-sm font-medium text-orange-400 transition-colors hover:text-orange-300"
              >
                Read our Terms & Conditions →
              </Link>
            </div>

          </main>
        </div>
      </div>
    </div>
  )
}

export default PrivacyPolicy