import type { Metadata } from 'next'
import Link from 'next/link'

export const metadata: Metadata = {
  title: 'Pricing',
  description: 'Choose the perfect plan for your needs',
}

const plans = [
  {
    name: 'Basic',
    price: '$0',
    description: 'Perfect for getting started',
    features: ['1 Project', 'Basic Support', 'Community Access'],
    cta: 'Get Started',
    popular: false,
  },
  {
    name: 'Pro',
    price: '$29',
    description: 'Best for professionals',
    features: ['10 Projects', 'Priority Support', 'Advanced Analytics', 'API Access'],
    cta: 'Start Free Trial',
    popular: true,
  },
  {
    name: 'Enterprise',
    price: 'Custom',
    description: 'For large organizations',
    features: ['Unlimited Projects', '24/7 Support', 'Custom Solutions', 'SLA'],
    cta: 'Contact Sales',
    popular: false,
  },
]

export default function PricingPage() {
  return (
    <div className="container-custom py-12">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold mb-4">Simple, Transparent Pricing</h1>
        <p className="text-xl text-gray-600">
          Choose the plan that works best for you
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 px-10">
        {plans.map((plan) => (
          <div
            key={plan.name}
            className={`rounded-lg shadow-lg overflow-hidden ${
              plan.popular ? 'border-2 border-colorOne transform scale-105' : 'border border-gray-200'
            }`}
          >
            {plan.popular && (
              <div className="bg-colorOne text-white text-center py-2 text-sm font-semibold">
                Most Popular
              </div>
            )}
            <div className="p-6 bg-gray-900 h-full">
              <h3 className="text-2xl font-bold mb-2">{plan.name}</h3>
              <div className="mb-4">
                <span className="text-4xl font-bold">{plan.price}</span>
                {plan.price !== 'Custom' && <span className="text-gray-600">/month</span>}
              </div>
              <p className="text-gray-600 mb-6">{plan.description}</p>
              <ul className="space-y-3 mb-8">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-center">
                    <svg
                      className="w-5 h-5 text-green-500 mr-2"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M5 13l4 4L19 7"
                      />
                    </svg>
                    {feature}
                  </li>
                ))}
              </ul>
              <Link
                href="/dashboard"
                className={`block text-center px-4 py-2 rounded-lg transition ${
                  plan.popular
                    ? 'bg-colorOne text-white hover:bg-forHover'
                    : 'border-2 border-colorOne text-colorOne hover:bg-blue-50'
                }`}
              >
                {plan.cta}
              </Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}