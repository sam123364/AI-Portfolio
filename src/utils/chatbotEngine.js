const KNOWLEDGE_TOPICS = [
  {
    keywords: ['time machine', 'date', 'history', 'historical', '2005', '2023', 'speed', 'pause', 'simulate', 'simulation'],
    title: 'The Time Machine Engine',
    reply:
      'The Time Machine lets you trade through 18 years of real Nifty 50 history (2005–2023) without risking real money. Open Settings in the top-right navbar to start or pause the clock, switch between Slow (1d=60s), Fast (1d=10s), or Hyper (1d=1s) speeds, or jump directly to a past crash or bull run.',
    action: { label: 'Explore Market', path: '/market' },
  },
  {
    keywords: ['stop loss', 'stop-loss', 'stoploss', 'limit', 'protect', 'automatic sell'],
    title: 'Automated Stop-Loss Orders',
    reply:
      'A stop-loss caps your downside on a position. When you set a stop-loss percentage (for example, 10%) on a stock in TradeWise, the engine monitors live simulated prices and automatically sells your shares if the price drops below your threshold.',
    action: { label: 'View Portfolio', path: '/dashboard' },
  },
  {
    keywords: ['surplus', 'income', 'expense', 'salary', 'monthly', 'cash', 'capital', 'balance'],
    title: 'Monthly Surplus Accrual',
    reply:
      'During onboarding, TradeWise calculates your monthly surplus as (Monthly Income - Monthly Expenses). Each time the Time Machine crosses into a new simulated month, that surplus is automatically credited to your Available Capital so you can practice systematic investing.',
    action: { label: 'View Dashboard', path: '/dashboard' },
  },
  {
    keywords: ['ai architect', 'architect', 'ai plan', 'recommend', 'recommendation', 'allocate', 'allocation'],
    title: 'AI Portfolio Architect',
    reply:
      'Inside Market Discovery, the AI Architect cross-references your financial profile (surplus, time horizon, drawdown tolerance) with current simulated market conditions to suggest a monthly investable amount and stock allocation. Once per simulated month, you can execute individual picks or buy the full plan.',
    action: { label: 'Open Market', path: '/market' },
  },
  {
    keywords: ['post-mortem', 'post mortem', 'insight', 'suitability', 'analysis', 'score', 'health'],
    title: 'Portfolio Analysis & Trade Post-Mortems',
    reply:
      'Click any holding on your Dashboard to open its Trade Post-Mortem—showing holding period, benchmark comparison, stock risk score, and profile suitability. For a full portfolio health check (0–100 score, strengths, and weaknesses), open the AI Analysis tab.',
    action: { label: 'Open AI Analysis', path: '/analysis' },
  },
  {
    keywords: ['nifty', 'sensex', 'sebi', 'nse', 'bse', 'indian market', 'index'],
    title: 'Indian Market Ecosystem',
    reply:
      'The NSE and BSE are India\'s primary stock exchanges, regulated by SEBI. The Nifty 50 tracks 50 of the largest, most liquid Indian companies across sectors—serving as the benchmark you see in the global ticker at the top of TradeWise.',
    lessonId: 'indian-market-ecosystem',
    lessonTitle: 'How the Indian Stock Market Works',
  },
  {
    keywords: ['compound', 'compounding', 'long term', 'long-term', 'grow', 'wealth'],
    title: 'Compounding Over Time',
    reply:
      'Compounding means earning returns on both your original capital and your prior gains. Time in the market matters more than timing the market: steady monthly additions over 10–20 years create exponential growth—while high-interest debt compounds against you just as fast.',
    lessonId: 'compounding',
    lessonTitle: 'How Money Grows Over Time',
  },
  {
    keywords: ['fundamental', 'pe', 'p/e', 'valuation', 'debt', 'ratio', 'good company', 'balance sheet'],
    title: 'Fundamental Analysis',
    reply:
      'A low share price does not mean a cheap stock. Evaluate a business using its P/E ratio (price relative to earnings) and Debt-to-Equity ratio (ideally below 1.0 so downturns don\'t strain interest payments), alongside consistent cash flows.',
    lessonId: 'fundamental-analysis',
    lessonTitle: 'How to Identify a Good Company',
  },
  {
    keywords: ['diversify', 'diversification', 'sector', 'risk', 'concentration', 'position size'],
    title: 'Diversification & Risk Management',
    reply:
      'Concentrating all your capital in one stock or one sector (e.g., only Banking or only IT) leaves your portfolio exposed to sector-specific shocks. Spreading across 3–5+ uncorrelated sectors and sizing positions to match your drawdown tolerance cushions volatility.',
    lessonId: 'portfolio-diversification',
    lessonTitle: 'How to Reduce Investment Risk',
  },
  {
    keywords: ['crash', '2008', '2020', 'bear', 'bull', 'cycle', 'panic', 'fomo', 'recession'],
    title: 'Market Cycles & Crashes',
    reply:
      'Markets move in bull expansions and bear contractions. FOMO pushes investors to buy near peaks, while panic causes them to sell at bottoms. Try jumping the Time Machine to Jan 2008 or Mar 2020 to experience a drawdown firsthand without risking real money.',
    lessonId: 'market-crashes',
    lessonTitle: 'What to Do During Market Crashes',
  },
  {
    keywords: ['chart', 'candlestick', 'ohlc', 'wick', 'rsi', 'indicator', 'technical', 'overbought', 'oversold'],
    title: 'Charts & Technical Signals',
    reply:
      'Candlestick charts show Open, High, Low, and Close prices for each period—helping you spot trends and volatility. RSI (Relative Strength Index) measures momentum from 0 to 100: readings above 70 often signal overbought conditions, while below 30 can signal oversold territory.',
    lessonId: 'technical-indicators-rsi',
    lessonTitle: 'Understanding Market Signals',
  },
  {
    keywords: ['etf', 'passive', 'mutual fund', 'index fund'],
    title: 'Passive Investing & ETFs',
    reply:
      'ETFs and index funds track an entire benchmark like the Nifty 50 at low cost, giving instant diversification across top companies without needing to pick individual winners.',
    lessonId: 'passive-investing-etfs',
    lessonTitle: 'Easy Long-Term Investing',
  },
  {
    keywords: ['login', 'sign in', 'register', 'account', 'supabase', 'backend', 'connect', 'not logged'],
    title: 'Using TradeWise Before Connecting Supabase',
    reply:
      'Authentication and portfolio persistence use Supabase. When Supabase keys are not yet configured in `.env`, you can still explore the Landing page, test the Simulation Regime Preview, and use this Learning Assistant to study every Academy concept and simulator workflow.',
    action: { label: 'Go to Sign In', path: '/auth' },
  },
  {
    keywords: ['theme', 'dark', 'light', 'wall street', 'oled', 'arctic', 'terminal'],
    title: 'Interface Themes',
    reply:
      'Once signed in, open Settings (gear icon in the top-right navbar) to switch between 5 themes: Midnight Slate, Wall Street Classic (light editorial), OLED Pitch Black, Terminal Teal, and Arctic / Nord.',
  },
];

export function getStarterPrompts(route = '/') {
  if (route.startsWith('/market')) {
    return [
      'How should I size a position?',
      'How does the AI Architect work?',
      'What is a stop-loss order?',
      'Explain RSI and candlestick charts',
    ];
  }
  if (route.startsWith('/analysis')) {
    return [
      'How is my Portfolio Score calculated?',
      'Why does sector diversification matter?',
      'How do Trade Post-Mortems work?',
      'What is a good Debt-to-Equity ratio?',
    ];
  }
  if (route.startsWith('/academy')) {
    return [
      'Explain compounding simply',
      'What should I do during a market crash?',
      'How do I pick a fundamentally strong company?',
      'What is the Nifty 50?',
    ];
  }
  if (route.startsWith('/dashboard')) {
    return [
      'How does monthly surplus accrual work?',
      'How do I use the Time Machine?',
      'How do Trade Post-Mortems work?',
      'How do I reduce portfolio risk?',
    ];
  }
  return [
    'How does the Time Machine work?',
    'What is a stop-loss and why use it?',
    'Explain compounding in plain language',
    'How do I evaluate a company before buying?',
  ];
}

export function getOfflineReply(message, context = {}) {
  const q = (message || '').toLowerCase().trim();
  if (!q) {
    return {
      text: 'Ask me anything about investing fundamentals, Nifty 50 history, risk management, or how to use TradeWise.',
    };
  }

  let bestMatch = null;
  let bestScore = 0;

  for (const topic of KNOWLEDGE_TOPICS) {
    let score = 0;
    for (const kw of topic.keywords) {
      if (q.includes(kw)) {
        score += kw.includes(' ') ? 3 : 1;
      }
    }
    if (score > bestScore) {
      bestScore = score;
      bestMatch = topic;
    }
  }

  if (bestMatch) {
    const linkAction =
      context.isAuthenticated && bestMatch.lessonId
        ? { label: `Read: ${bestMatch.lessonTitle}`, path: `/academy/${bestMatch.lessonId}` }
        : context.isAuthenticated && bestMatch.action
        ? bestMatch.action
        : null;

    return {
      text: bestMatch.reply,
      title: bestMatch.title,
      action: linkAction,
    };
  }

  return {
    title: 'TradeWise Learning Assistant',
    text:
      'I can help you with investing concepts (compounding, P/E ratio, Debt-to-Equity, diversification, RSI, market crashes) or TradeWise tools (Time Machine, stop-losses, monthly surplus, AI Architect, and Trade Post-Mortems). Try asking about one of those topics.',
    action: context.isAuthenticated ? { label: 'Browse Academy', path: '/academy' } : null,
  };
}
