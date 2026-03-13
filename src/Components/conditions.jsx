import { useState } from 'react'
import { Link } from 'react-router-dom'

const sections = [
  {
    id: 'acceptance',
    title: '1. Acceptance of Terms',
    content: [
      {
        subtitle: 'Agreement',
        text: 'By accessing or using MyBrand\'s platform, website, or any of our services, you confirm that you have read, understood, and agree to be bound by these Terms and Conditions. If you do not agree, please discontinue use of our services immediately.'
      },
      {
        subtitle: 'Eligibility',
        text: 'You must be at least 18 years of age to use our services. By agreeing to these terms, you represent that you are of legal age and have the legal capacity to enter into a binding agreement.'
      }
    ]
  },
  {
    id: 'services',
    title: '2. Use of Services',
    content: [
      {
        subtitle: 'Permitted Use',
        text: 'You may use our services only for lawful purposes and in accordance with these Terms. You agree not to use our platform in any way that violates applicable local, national, or international laws or regulations.'
      },
      {
        subtitle: 'Prohibited Activities',
        text: 'You must not misuse our services by introducing viruses, attempting unauthorized access, engaging in data scraping, reverse engineering our software, or using our platform for fraudulent, harmful, or offensive purposes.'
      },
      {
        subtitle: 'Account Responsibility',
        text: 'You are responsible for maintaining the confidentiality of your account credentials and for all activities that occur under your account. Notify us immediately of any unauthorized use of your account.'
      }
    ]
  },
  {
    id: 'intellectual',
    title: '3. Intellectual Property',
    content: [
      {
        subtitle: 'Ownership',
        text: 'All content, features, and functionality on our platform — including but not limited to text, graphics, logos, icons, and software — are the exclusive property of MyBrand and are protected by applicable intellectual property laws.'
      },
      {
        subtitle: 'License',
        text: 'We grant you a limited, non-exclusive, non-transferable license to access and use our services for your personal or internal business purposes. This license does not include the right to resell or commercially exploit our content.'
      },
      {
        subtitle: 'User Content',
        text: 'By submitting content to our platform, you grant MyBrand a worldwide, royalty-free license to use, reproduce, and display such content in connection with providing our services.'
      }
    ]
  },
  {
    id: 'payment',
    title: '4. Payments & Billing',
    content: [
      {
        subtitle: 'Subscription Plans',
        text: 'Certain features require a paid subscription. By subscribing, you authorize us to charge your payment method on a recurring basis at the rates in effect at the time of billing.'
      },
      {
        subtitle: 'Refund Policy',
        text: 'Refunds are evaluated on a case-by-case basis. If you believe you are entitled to a refund, please contact our support team within 14 days of the charge. We reserve the right to deny refund requests that do not meet our refund criteria.'
      },
      {
        subtitle: 'Price Changes',
        text: 'We reserve the right to modify our pricing at any time. We will provide at least 30 days notice before any price changes take effect for existing subscribers.'
      }
    ]
  },
  {
    id: 'liability',
    title: '5. Limitation of Liability',
    content: [
      {
        subtitle: 'Disclaimer',
        text: 'Our services are provided "as is" without warranties of any kind. We do not guarantee uninterrupted, error-free service and disclaim all implied warranties including merchantability and fitness for a particular purpose.'
      },
      {
        subtitle: 'Liability Cap',
        text: 'To the maximum extent permitted by law, MyBrand shall not be liable for any indirect, incidental, special, or consequential damages arising from your use of our services, even if we have been advised of the possibility of such damages.'
      }
    ]
  },
  {
    id: 'termination',
    title: '6. Termination',
    content: [
      {
        subtitle: 'Termination by You',
        text: 'You may terminate your account at any time by contacting our support team or through your account settings. Termination does not entitle you to a refund for any unused portion of a prepaid subscription.'
      },
      {
        subtitle: 'Termination by Us',
        text: 'We reserve the right to suspend or terminate your access to our services at any time, with or without cause, including for violation of these Terms. We will provide reasonable notice where possible.'
      }
    ]
  },
  {
    id: 'governing',
    title: '7. Governing Law',
    content: [
      {
        subtitle: 'Jurisdiction',
        text: 'These Terms shall be governed by and construed in accordance with applicable laws. Any disputes arising under these Terms shall be subject to the exclusive jurisdiction of competent courts.'
      },
      {
        subtitle: 'Contact',
        text: 'For any questions regarding these Terms and Conditions, please contact our legal team at legal@mybrand.com or write to us at our registered business address.'
      }
    ]
  }
]

function TermsAndConditions() {
  const [activeSection, setActiveSection] = useState('acceptance')

  return (
    <div className="min-h-screen bg-gray-50" style={{ fontFamily: "'Georgia', serif" }}>

    
      <div className="px-6 py-16 text-white bg-gray-950">
        <div className="max-w-screen-xl mx-auto">
          <div className="flex items-center gap-2 mb-4 text-sm text-gray-400">
            <Link to="/" className="transition-colors hover:text-orange-400">Home</Link>
            <span>›</span>
            <span className="text-orange-400">Terms & Conditions</span>
          </div>
          <h1 className="mb-3 text-4xl font-bold md:text-5xl">Terms & Conditions</h1>
          <p className="text-lg text-gray-400">Last updated: {new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}</p>
          <p className="max-w-2xl mt-4 text-gray-300">
            Please read these terms carefully before using our services. These terms govern your access to and use of MyBrand's platform and services.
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

            <div className="p-6 border bg-amber-50 border-amber-200 rounded-xl">
              <div className="flex gap-3">
                <span className="text-2xl">📋</span>
                <div>
                  <h3 className="mb-1 font-semibold text-amber-900">Please read carefully</h3>
                  <p className="text-sm text-amber-800">
                    These Terms & Conditions constitute a legally binding agreement between you and MyBrand. By using our services, you accept these terms in full.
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
                These Terms & Conditions were last updated on {new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}. Continued use of our services after any changes constitutes your acceptance of the new terms.
              </p>
              <Link
                to="/privacy-policy"
                className="inline-block mt-4 text-sm font-medium text-orange-400 transition-colors hover:text-orange-300"
              >
                Read our Privacy Policy →
              </Link>
            </div>

          </main>
        </div>
      </div>
    </div>
  )
}

export default TermsAndConditions