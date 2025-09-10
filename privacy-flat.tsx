export default function Privacy() {
  return (
    <div className="min-h-screen bg-background text-foreground" style={{
      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)'
    }}>
      <div className="container mx-auto px-6 py-12">
        <button 
          onClick={() => window.location.href = "/"}
          className="mb-8 text-white hover:text-gray-200 text-lg"
          data-testid="button-back-home-privacy"
        >
          ← Back to Home
        </button>
        
        <div className="max-w-4xl mx-auto">
          <h1 className="text-5xl font-bold mb-8 text-white">
            Privacy Policy
          </h1>
          
          <div className="text-white/90 space-y-8">
            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-8">
              <h2 className="text-2xl font-semibold text-white mb-4">1. Information We Collect</h2>
              <p className="mb-4">Fynex collects the following types of data to provide its services:</p>
              <ul className="list-disc pl-6 space-y-2">
                <li><strong className="text-white">User IDs:</strong> Discord user IDs to track rewards and participation</li>
                <li><strong className="text-white">Server IDs:</strong> Discord server IDs to maintain server-specific configurations</li>
                <li><strong className="text-white">Message Data:</strong> Limited message metadata for chat rewards</li>
                <li><strong className="text-white">Giveaway Entries:</strong> User participation in giveaways and contests</li>
              </ul>
            </div>

            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-8">
              <h2 className="text-2xl font-semibold text-white mb-4">2. How We Use Your Information</h2>
              <p className="mb-4">The collected data is used exclusively for:</p>
              <ul className="list-disc pl-6 space-y-2">
                <li>Providing chat rewards and tracking user engagement</li>
                <li>Managing giveaways and selecting winners</li>
                <li>Maintaining server-specific bot configurations</li>
                <li>Improving bot functionality and user experience</li>
              </ul>
            </div>

            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-8">
              <h2 className="text-2xl font-semibold text-white mb-4">3. Contact Us</h2>
              <p>
                If you have questions about this Privacy Policy or want to exercise your data rights, 
                please contact us through our Discord support server.
              </p>
            </div>
          </div>

          <div className="text-center mt-12">
            <p className="text-white/70">Last updated: September 10, 2025</p>
          </div>
        </div>
      </div>
    </div>
  );
}