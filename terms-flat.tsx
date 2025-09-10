export default function Terms() {
  return (
    <div className="min-h-screen bg-background text-foreground" style={{
      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)'
    }}>
      <div className="container mx-auto px-6 py-12">
        <button 
          onClick={() => window.location.href = "/"}
          className="mb-8 text-white hover:text-gray-200 text-lg"
          data-testid="button-back-home"
        >
          ← Back to Home
        </button>
        
        <div className="max-w-4xl mx-auto">
          <h1 className="text-5xl font-bold mb-8 text-white">
            Terms of Service
          </h1>
          
          <div className="text-white/90 space-y-8">
            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-8">
              <h2 className="text-2xl font-semibold text-white mb-4">1. Acceptance of Terms</h2>
              <p>
                By inviting Fynex to your Discord server or using any of its features, you agree to be bound by these Terms of Service. 
                If you do not agree to these terms, please do not use Fynex.
              </p>
            </div>

            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-8">
              <h2 className="text-2xl font-semibold text-white mb-4">2. Description of Service</h2>
              <p>
                Fynex is a Discord bot that provides chat rewards, giveaway management, moderation tools, and other community engagement features. 
                The service is provided "as is" and we reserve the right to modify or discontinue features at any time.
              </p>
            </div>

            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-8">
              <h2 className="text-2xl font-semibold text-white mb-4">3. Contact Information</h2>
              <p>
                If you have questions about these Terms of Service, please contact us through our Discord support server.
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