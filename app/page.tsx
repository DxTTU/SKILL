
export default async function Home() {
  return (
    <main className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="bg-white py-20 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <div className="mb-8">
            <span className="text-6xl mb-4 block">🏥</span>
            <h1 className="text-4xl md:text-6xl font-bold text-black mb-4">
              Nurse Load Management
            </h1>
            <p className="text-xl text-gray-600 mb-8">
              Optimizing Nurse Scheduling in Skilled Nursing Facilities
            </p>
          </div>

          <div className="bg-gray-50 p-8 rounded-lg border border-gray-200">
            <h2 className="text-2xl font-bold text-black mb-4">📌 What is this project about?</h2>
            <p className="text-gray-700 text-left leading-relaxed">
              Your project focuses on optimizing nurse scheduling in hospitals or skilled nursing facilities by replacing manual scheduling with an automated smart system.
            </p>
          </div>
        </div>
      </section>

      {/* Problem Section */}
      <section className="py-16 px-4 bg-gray-50">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold text-black text-center mb-12">🚨 Problem Identified</h2>

          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-white p-6 rounded-lg border border-gray-200">
              <h3 className="text-xl font-bold text-black mb-4">1️⃣ Manual Scheduling is Inefficient</h3>
              <ul className="text-gray-700 space-y-2">
                <li>• Admins create schedules manually</li>
                <li>• Time-consuming process</li>
                <li>• High chance of human errors</li>
                <li>• Leads to overstaffing or understaffing</li>
              </ul>
            </div>

            <div className="bg-white p-6 rounded-lg border border-gray-200">
              <h3 className="text-xl font-bold text-black mb-4">2️⃣ Nurse Burnout & Patient Dissatisfaction</h3>
              <ul className="text-gray-700 space-y-2">
                <li>• Some nurses get overworked</li>
                <li>• Leads to fatigue, stress, and burnout</li>
                <li>• High turnover rates</li>
                <li>• Patients experience delayed care</li>
                <li>• Reduced service quality</li>
              </ul>
            </div>

            <div className="bg-white p-6 rounded-lg border border-gray-200 md:col-span-2">
              <h3 className="text-xl font-bold text-black mb-4">3️⃣ Financial Loss</h3>
              <ul className="text-gray-700 space-y-2">
                <li>• Overstaffing → Unnecessary salary costs</li>
                <li>• Understaffing → Safety risks & compliance issues</li>
                <li>• Both reduce hospital efficiency</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Objectives Section */}
      <section className="py-16 px-4 bg-white">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold text-black text-center mb-12">🎯 Objectives of Your Project</h2>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-gray-50 p-6 rounded-lg border border-gray-200">
              <h3 className="text-xl font-bold text-black mb-4">✅ 1. Automate Nurse Scheduling</h3>
              <ul className="text-gray-700 space-y-2 text-sm">
                <li>• Generate weekly schedules automatically</li>
                <li>• Based on nurse availability</li>
                <li>• Considers skill level</li>
                <li>• Respects maximum working hours</li>
                <li>• Meets hospital shift requirements</li>
              </ul>
            </div>

            <div className="bg-gray-50 p-6 rounded-lg border border-gray-200">
              <h3 className="text-xl font-bold text-black mb-4">✅ 2. Fair Workload Distribution</h3>
              <ul className="text-gray-700 space-y-2 text-sm">
                <li>• Ensure equal distribution of shifts</li>
                <li>• Respect maximum working hours</li>
                <li>• Consider nurse preferences</li>
                <li>• Avoid overworking specific nurses</li>
              </ul>
            </div>

            <div className="bg-gray-50 p-6 rounded-lg border border-gray-200">
              <h3 className="text-xl font-bold text-black mb-4">✅ 3. Improve Patient Care & Reduce Burnout</h3>
              <ul className="text-gray-700 space-y-2 text-sm">
                <li>• Balanced workload → Better performance</li>
                <li>• Better care quality</li>
                <li>• Higher patient satisfaction</li>
                <li>• Reduced nurse stress</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Key Components Section */}
      <section className="py-16 px-4 bg-white">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold text-black text-center mb-12">⚙️ Key Components</h2>

          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-gray-50 p-6 rounded-lg border border-gray-200">
              <h3 className="text-xl font-bold text-black mb-4">📊 1. Nurse Workload Tracker</h3>
              <ul className="text-gray-700 space-y-2">
                <li>• Tracks total hours per nurse</li>
                <li>• Prevents overload</li>
              </ul>
            </div>

            <div className="bg-gray-50 p-6 rounded-lg border border-gray-200">
              <h3 className="text-xl font-bold text-black mb-4">📈 2. Predictive Staffing Engine</h3>
              <ul className="text-gray-700 space-y-2">
                <li>• Uses historical data</li>
                <li>• Forecasts required staffing levels</li>
              </ul>
            </div>

            <div className="bg-gray-50 p-6 rounded-lg border border-gray-200">
              <h3 className="text-xl font-bold text-black mb-4">🧠 3. Smart Scheduling Algorithm</h3>
              <ul className="text-gray-700 space-y-2">
                <li>• Matches nurses based on availability</li>
                <li>• Considers skill compatibility</li>
                <li>• Ensures fair workload distribution</li>
              </ul>
            </div>

            <div className="bg-gray-50 p-6 rounded-lg border border-gray-200">
              <h3 className="text-xl font-bold text-black mb-4">🚨 4. Burnout Risk Alerts</h3>
              <ul className="text-gray-700 space-y-2">
                <li>• Monitors workload trends</li>
                <li>• Flags high-risk nurses</li>
                <li>• Enables early intervention</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Architecture Section */}
      <section className="py-16 px-4 bg-gray-50">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl font-bold text-black mb-8">🏗 System Architecture & Workflow</h2>
          <div className="bg-white p-8 rounded-lg border border-gray-200">
            <p className="text-gray-700 leading-relaxed">
              Your system follows: Admin enters nurse & shift data → Algorithm processes constraints → Balanced schedule generated → Output displayed in web interface.
            </p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-black text-white py-8 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h3 className="text-xl font-bold mb-4">🏥 Nurse Load Management System</h3>
          <p className="text-gray-300">
            Optimizing healthcare workforce management through intelligent automation
          </p>
        </div>
      </footer>
    </main>
  );
}
