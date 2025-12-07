import Link from "next/link"
import { ArrowRight, Baby, BarChart3, BrainCircuit, Upload } from "lucide-react"

export default function HomePage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50">
      <div className="container mx-auto px-4 py-16">
        {/* Header */}
        <header className="text-center mb-16">
          <div className="flex items-center justify-center gap-3 mb-4">
            <Baby className="h-12 w-12 text-blue-600" />
            <h1 className="text-5xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              Twin Care Analytics
            </h1>
          </div>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            AI-powered insights for your twins' health, development, and your wellbeing
          </p>
        </header>

        {/* Features Grid */}
        <div className="grid md:grid-cols-3 gap-8 mb-12">
          <FeatureCard
            icon={<BarChart3 className="h-8 w-8 text-blue-600" />}
            title="Smart Analytics"
            description="Track feeding, sleep, diapers, and growth with intelligent pattern recognition"
          />
          <FeatureCard
            icon={<BrainCircuit className="h-8 w-8 text-purple-600" />}
            title="AI Insights"
            description="Get personalized pediatric health analysis and developmental recommendations"
          />
          <FeatureCard
            icon={<Baby className="h-8 w-8 text-pink-600" />}
            title="Twin Comparison"
            description="Side-by-side analysis to understand each child's unique needs and patterns"
          />
        </div>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <Link
            href="/dashboard"
            className="group flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 rounded-lg font-semibold transition-all shadow-lg hover:shadow-xl"
          >
            Go to Dashboard
            <ArrowRight className="h-5 w-5 group-hover:translate-x-1 transition-transform" />
          </Link>
          <Link
            href="/import"
            className="group flex items-center gap-2 bg-white hover:bg-gray-50 text-gray-900 px-8 py-4 rounded-lg font-semibold transition-all border-2 border-gray-200 shadow-lg hover:shadow-xl"
          >
            <Upload className="h-5 w-5" />
            Import Data
          </Link>
        </div>

        {/* Features List */}
        <div className="mt-20 max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold text-center mb-12">What You Can Track</h2>
          <div className="grid md:grid-cols-2 gap-6">
            <FeatureListItem title="Feeding" items={["Breast milk & formula amounts", "Feeding times & duration", "Solid food introduction"]} />
            <FeatureListItem title="Sleep" items={["Naps & night sleep", "Sleep quality patterns", "Wake mood tracking"]} />
            <FeatureListItem title="Diapers" items={["Wet & dirty diapers", "Output patterns", "Health indicators"]} />
            <FeatureListItem title="Development" items={["Growth measurements", "Milestone tracking", "Activity recommendations"]} />
          </div>
        </div>
      </div>
    </div>
  )
}

function FeatureCard({
  icon,
  title,
  description,
}: {
  icon: React.ReactNode
  title: string
  description: string
}) {
  return (
    <div className="bg-white rounded-xl p-6 shadow-lg hover:shadow-xl transition-shadow border border-gray-100">
      <div className="mb-4">{icon}</div>
      <h3 className="text-xl font-semibold mb-2">{title}</h3>
      <p className="text-gray-600">{description}</p>
    </div>
  )
}

function FeatureListItem({ title, items }: { title: string; items: string[] }) {
  return (
    <div className="bg-white rounded-lg p-6 border border-gray-200">
      <h3 className="font-semibold text-lg mb-3 text-gray-900">{title}</h3>
      <ul className="space-y-2">
        {items.map((item, idx) => (
          <li key={idx} className="flex items-start gap-2 text-gray-600">
            <span className="text-blue-600 mt-1">•</span>
            {item}
          </li>
        ))}
      </ul>
    </div>
  )
}
