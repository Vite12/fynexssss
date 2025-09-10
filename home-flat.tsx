export default function Home() {
  return (
    <div className="min-h-screen bg-background text-foreground" style={{
      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)'
    }}>
      <div className="container mx-auto px-6 py-24 text-center">
        <h1 className="text-6xl font-bold text-white mb-6">
          Fynex Discord Bot
        </h1>
        <p className="text-xl text-white/90 mb-8 max-w-2xl mx-auto">
          Supercharge your Discord server with chat rewards, giveaways, and community engagement features.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <a 
            href="https://discord.com/api/oauth2/authorize?client_id=YOUR_CLIENT_ID"
            className="bg-white text-purple-600 px-8 py-4 rounded-lg font-semibold hover:bg-gray-100 transition-colors"
            data-testid="button-invite-bot"
          >
            Invite Fynex
          </a>
          <a 
            href="https://discord.gg/fynex" 
            className="bg-transparent border-2 border-white text-white px-8 py-4 rounded-lg font-semibold hover:bg-white hover:text-purple-600 transition-colors"
            data-testid="button-support"
          >
            Support Server
          </a>
        </div>
        
        <div className="mt-24 grid md:grid-cols-3 gap-8">
          <div className="bg-white/10 backdrop-blur-sm rounded-xl p-8">
            <h3 className="text-2xl font-semibold text-white mb-4">💰 Chat Rewards</h3>
            <p className="text-white/80">Reward your members for being active in chat with customizable point systems.</p>
          </div>
          <div className="bg-white/10 backdrop-blur-sm rounded-xl p-8">
            <h3 className="text-2xl font-semibold text-white mb-4">🎉 Giveaways</h3>
            <p className="text-white/80">Host exciting giveaways with advanced entry requirements and winner selection.</p>
          </div>
          <div className="bg-white/10 backdrop-blur-sm rounded-xl p-8">
            <h3 className="text-2xl font-semibold text-white mb-4">🛡️ Moderation</h3>
            <p className="text-white/80">Keep your server safe with comprehensive moderation and logging tools.</p>
          </div>
        </div>
      </div>
    </div>
  );
}