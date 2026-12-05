// All course content lives here. To add a lesson, copy one object and edit it.
// video: { id: "YouTubeVideoId" } or { list: "PlaylistId" } or null (shows a YouTube search link instead)
window.LESSONS = [
  {
    id: "l1",
    module: "Foundations",
    title: "How the Indian stock market works",
    minutes: 40,
    video: { id: "SFgQNe7KZIA", title: "Stock Market Explained for Beginners (Hindi) – Varsity Ep. 2" },
    altVideo: { id: "WPKNJQuOlUw", title: "Why Stock Prices Go Up & Down (Hindi) – Varsity Ep. 6" },
    search: "zerodha varsity hindi basics of stock market",
    body: `
<p>A stock market is a place where buyers and sellers agree on prices for small pieces of companies (shares). In India, almost all trading happens on two exchanges: the <b>NSE</b> and the <b>BSE</b>. The regulator, <b>SEBI</b>, writes the rules and protects investors.</p>
<h4>What you need to trade</h4>
<ul>
  <li><b>Broker:</b> a SEBI-registered company that sends your orders to the exchange (Zerodha, Groww, Upstox, etc.).</li>
  <li><b>Demat account:</b> holds your shares electronically.</li>
  <li><b>Trading account + bank account:</b> to place orders and move money.</li>
</ul>
<h4>The two most important order types</h4>
<ul>
  <li><b>Market order:</b> "Buy/sell now at whatever the current price is." Fast, but you don't control the price you get.</li>
  <li><b>Limit order:</b> "Buy/sell only at this price or better." You control the price, but the order may never fill.</li>
  <li><b>Stop-loss order (SL / SL-M):</b> an exit order that triggers automatically if price falls to a level you chose. This is your seat belt.</li>
</ul>
<h4>Settlement</h4>
<p>India uses <b>T+1 settlement</b>: when you buy shares, they reach your demat account one working day after the trade.</p>
<div class="callout">💡 <b>Why losses hurt more than gains help:</b> If you lose 50%, you need a <b>100%</b> gain just to get back to where you started. Protecting money comes first; making money comes second.</div>`,
    quiz: [
      { q: "You want to buy Reliance only if it drops to ₹1,250. Which order do you use?", options: ["Market order", "Limit order at ₹1,250", "Stop-loss order", "Any order works"], answer: 1, explain: "A limit order sets the maximum price you're willing to pay." },
      { q: "Your account falls from ₹1,00,000 to ₹50,000. What % gain do you need to get back to ₹1,00,000?", options: ["50%", "75%", "100%", "150%"], answer: 2, explain: "₹50,000 has to double. That's a 100% gain." },
      { q: "Who regulates the Indian stock market?", options: ["RBI", "SEBI", "NSE", "Your broker"], answer: 1, explain: "SEBI regulates. NSE and BSE are exchanges; RBI regulates banks." }
    ],
    task: "Open a free TradingView account. Find NSE:NIFTY and NSE:RELIANCE and add both to a watchlist."
  },
  {
    id: "l2",
    module: "Foundations",
    title: "Protect your capital: position sizing and the 1% rule",
    minutes: 35,
    video: { id: "E38v2oONOpg", title: "6 Trading Principles Every Trader Should Know (Hindi)" },
    altVideo: null,
    search: "position sizing 1 percent risk rule hindi",
    body: `
<p>Most beginners lose money not because their ideas are bad, but because they bet too much on one trade. <b>Position sizing</b> fixes this.</p>
<h4>The 1% rule</h4>
<p>Never lose more than <b>1% of your total capital</b> on a single trade. With ₹1,00,000, the most you can lose on one trade is <b>₹1,000</b>.</p>
<h4>The formula</h4>
<div class="formula">Shares to buy = Max risk (₹) ÷ (Entry price − Stop-loss price)</div>
<p><b>Example:</b> Capital ₹1,00,000. Max risk ₹1,000. You buy at ₹500 with a stop-loss at ₹480. Risk per share = ₹20.<br>
Shares = 1,000 ÷ 20 = <b>50 shares</b> (a ₹25,000 position).</p>
<p>Notice: you decide the stop-loss <i>first</i>, based on the chart. The number of shares comes from the stop, not from how confident you feel.</p>
<div class="callout">💡 At 1% risk, 10 losing trades in a row costs about 10% of your account. At 10% risk, the same streak would wipe out roughly 65%.</div>`,
    quiz: [
      { q: "Capital ₹2,00,000. Using the 1% rule, what is your max loss per trade?", options: ["₹200", "₹1,000", "₹2,000", "₹20,000"], answer: 2, explain: "1% of ₹2,00,000 = ₹2,000." },
      { q: "Max risk ₹1,000. Entry ₹250, stop-loss ₹240. How many shares?", options: ["40", "100", "250", "1,000"], answer: 1, explain: "Risk per share = ₹10. 1,000 ÷ 10 = 100 shares." },
      { q: "What should you decide first?", options: ["How many shares", "The stop-loss level", "The profit target", "How much you want to make"], answer: 1, explain: "The stop-loss comes from the chart; position size is calculated from it." }
    ],
    task: "Write down your real (or planned) trading capital and your 1% max risk in rupees. Stick it somewhere you'll see before every trade."
  },
  {
    id: "l3",
    module: "Foundations",
    title: "Risk vs reward: how you can be wrong often and still profit",
    minutes: 30,
    video: { id: "VmOVGTeIrdI", title: "Master Risk Management – The Trade Room (Hindi, 1.4M views)" },
    altVideo: { id: "s7KApswForA", title: "Risk to Reward Ratio – Pushkar Raj Thakur (Hindi, 1.2M views)" },
    search: "risk reward ratio trading explained hindi",
    body: `
<p>The <b>risk-reward ratio (R:R)</b> compares what you can lose with what you aim to gain. Risking ₹500 to make ₹1,000 is <b>1:2</b>.</p>
<h4>Break-even win rate</h4>
<div class="formula">Break-even win rate = Risk ÷ (Risk + Reward)</div>
<ul>
  <li>1:1 → you must win 50% of trades to break even</li>
  <li>1:2 → 33%</li>
  <li>1:3 → 25%</li>
</ul>
<h4>Worked example (10 trades, risk ₹500, target ₹1,000)</h4>
<ul>
  <li>3 wins, 7 losses: 3×1,000 − 7×500 = 3,000 − 3,500 = <b>−₹500</b> (just under break-even)</li>
  <li>4 wins, 6 losses: 4×1,000 − 6×500 = 4,000 − 3,000 = <b>+₹1,000</b></li>
</ul>
<div class="callout">💡 Your profit depends on <b>win rate × size of wins vs. size of losses</b>. Know both numbers before entering a trade. Remember brokerage, STT and other charges also reduce real profit.</div>`,
    quiz: [
      { q: "Entry ₹250, stop ₹240. Where is the 1:2 target?", options: ["₹260", "₹265", "₹270", "₹280"], answer: 2, explain: "Risk is ₹10, so reward is ₹20: 250 + 20 = ₹270." },
      { q: "You win 5 of 10 trades at 1:1, risking ₹500 each. Net result?", options: ["+₹2,500", "₹0 (before charges)", "−₹500", "+₹500"], answer: 1, explain: "5×500 − 5×500 = 0. After charges you'd actually be slightly negative." },
      { q: "At 1:3 R:R, what win rate do you need to break even?", options: ["25%", "33%", "50%", "75%"], answer: 0, explain: "1 ÷ (1 + 3) = 25%." }
    ],
    task: "Pick any stock on TradingView. Choose an entry, a stop-loss, and a 1:2 target. Calculate the shares for your 1% risk."
  },
  {
    id: "l4",
    module: "Reading charts",
    title: "Candlesticks: reading the battle between buyers and sellers",
    minutes: 45,
    video: { id: "wxksLTaS3YU", title: "How to Read Stock Charts & Candlesticks (Hindi)" },
    altVideo: { id: "NK3iIKLJH10", title: "Single Candlestick Patterns (Hindi)" },
    search: "candlestick patterns hindi zerodha varsity",
    body: `
<p>Each candle shows four prices for one time period: <b>Open, High, Low, Close (OHLC)</b>.</p>
<ul>
  <li><b>Green/bullish candle:</b> close is above open. Buyers won that period.</li>
  <li><b>Red/bearish candle:</b> close is below open. Sellers won.</li>
  <li><b>Body:</b> the distance between open and close. A big body means one side was strong.</li>
  <li><b>Wicks (shadows):</b> how far price travelled before being pushed back. A long lower wick means sellers pushed down but buyers fought back.</li>
</ul>
<h4>Start with these few patterns only</h4>
<ul>
  <li><b>Doji:</b> open ≈ close. Indecision.</li>
  <li><b>Hammer:</b> small body at top, long lower wick, after a fall. Possible reversal up.</li>
  <li><b>Shooting star:</b> small body at bottom, long upper wick, after a rise. Possible reversal down.</li>
  <li><b>Bullish / bearish engulfing:</b> a candle whose body completely covers the previous one, in the opposite colour.</li>
  <li><b>Marubozu:</b> big body, almost no wicks. Strong one-sided control.</li>
</ul>
<div class="callout">⚠️ A candle pattern alone is never a reason to trade. It matters only at an important <b>location</b> (support/resistance, next lesson) and with confirmation.</div>`,
    quiz: [
      { q: "A candle opens at ₹100, goes up to ₹110, down to ₹95 and closes at ₹105. Its colour?", options: ["Green (bullish)", "Red (bearish)", "Doji", "Can't tell"], answer: 0, explain: "Close (105) is above open (100), so it's bullish." },
      { q: "A long lower wick after a downtrend suggests…", options: ["Sellers are fully in control", "Buyers pushed price back up", "The stock will definitely rise", "Nothing"], answer: 1, explain: "It shows buying pressure, but it's a clue, not a guarantee." },
      { q: "When is a hammer most meaningful?", options: ["Anywhere on the chart", "In the middle of a sideways range", "At a support level after a fall", "At the top of an uptrend"], answer: 2, explain: "Location matters: support after a decline." }
    ],
    task: "On NIFTY's daily chart, find and screenshot one hammer, one doji, and one engulfing candle from the last 6 months."
  },
  {
    id: "l5",
    module: "Reading charts",
    title: "Support and resistance",
    minutes: 45,
    video: { id: "rdNHVVbN-Yk", title: "How to Find Support & Resistance Levels? (Hindi)" },
    altVideo: null,
    search: "support and resistance hindi zerodha varsity",
    body: `
<ul>
  <li><b>Support:</b> a price zone where falling prices have repeatedly stopped and bounced. Buyers show up there.</li>
  <li><b>Resistance:</b> a zone where rising prices have repeatedly stalled. Sellers show up there.</li>
</ul>
<h4>How to draw them</h4>
<ol>
  <li>Use the <b>daily</b> chart first.</li>
  <li>Look for at least <b>2–3 clear turning points</b> at roughly the same price.</li>
  <li>Draw a <b>zone</b> (a band), not a thin line. Price rarely respects an exact number.</li>
  <li>Recent levels matter more than very old ones.</li>
</ol>
<h4>Role reversal</h4>
<p>When resistance is broken convincingly, it often becomes support (and vice versa).</p>
<div class="callout">💡 Support/resistance gives you a logical place for your <b>stop-loss</b>: just beyond the zone that proves your idea wrong if broken.</div>`,
    quiz: [
      { q: "Price bounced up from ₹480–₹490 three times. This zone is…", options: ["Resistance", "Support", "A trend line", "Random"], answer: 1, explain: "Repeated bounces from below = support." },
      { q: "Where's a logical stop-loss if you buy near that support?", options: ["Exactly at ₹490", "A little below ₹480", "₹400", "No stop needed"], answer: 1, explain: "Just beyond the zone. If price breaks it, your idea is wrong." },
      { q: "Resistance at ₹600 breaks strongly. What often happens next?", options: ["₹600 can act as support", "Price must fall back", "Nothing changes", "The stock is delisted"], answer: 0, explain: "That's role reversal." }
    ],
    task: "Mark 2 support zones and 2 resistance zones on RELIANCE's daily chart. Compare charts with your partner. Did you pick the same zones?"
  },
  {
    id: "l6",
    module: "Reading charts",
    title: "Volume: is the move real?",
    minutes: 30,
    video: { id: "IuCIjXMX1Ss", title: "Volume Based Trading – Pushkar Raj Thakur (Hindi, 2.1M views)" },
    altVideo: { id: "IRBrPbPrKME", title: "Volume Analysis for Beginners – Neeraj Joshi (Hindi, 1.5M views)" },
    search: "volume analysis trading hindi",
    body: `
<p><b>Volume</b> is how many shares changed hands in a period. It shows how much conviction is behind a price move.</p>
<ul>
  <li><b>Breakout + high volume:</b> more believable. Many participants agree.</li>
  <li><b>Breakout + low volume:</b> suspicious. Higher chance it fails (a "false breakout").</li>
  <li><b>Rising price + falling volume:</b> the trend may be getting tired.</li>
  <li><b>Huge volume spike after a long move:</b> can signal exhaustion or a climax.</li>
</ul>
<div class="callout">💡 Compare today's volume to the <b>average of the last 20 days</b>. "High" only means something relative to normal for that stock.</div>`,
    quiz: [
      { q: "A stock breaks resistance on 3× its average volume. This is…", options: ["A weaker breakout", "A stronger breakout", "Meaningless", "A sell signal"], answer: 1, explain: "High volume = more participation and conviction." },
      { q: "Price keeps rising but volume keeps shrinking. What could it mean?", options: ["Trend gaining strength", "Trend may be weakening", "Guaranteed crash", "Nothing"], answer: 1, explain: "Fewer participants are supporting the move." },
      { q: "What do you compare volume against?", options: ["Other stocks' volume", "The stock's own recent average", "NIFTY's price", "Nothing"], answer: 1, explain: "Volume is relative to that stock's normal." }
    ],
    task: "Add the Volume indicator and a 20-period moving average of volume on TradingView. Find one breakout that worked and one that failed, and check the volume on each."
  },
  {
    id: "l7",
    module: "Reading charts",
    title: "Trends and moving averages",
    minutes: 35,
    video: { id: "NMawjLkuhww", title: "How to Trade with Moving Averages (Hindi)" },
    altVideo: { id: "SJQ-lKxUEDI", title: "Learn Technical Indicators (Hindi)" },
    search: "moving averages hindi zerodha varsity",
    body: `
<ul>
  <li><b>Uptrend:</b> higher highs and higher lows.</li>
  <li><b>Downtrend:</b> lower highs and lower lows.</li>
  <li><b>Sideways:</b> price bouncing between support and resistance.</li>
</ul>
<h4>Moving averages (MA)</h4>
<p>An MA smooths price into one line. The <b>50-day</b> and <b>200-day</b> are the most watched.</p>
<ul>
  <li>Price above a rising 50 and 200 MA → generally uptrend.</li>
  <li>Price below a falling 50 and 200 MA → generally downtrend.</li>
  <li><b>SMA</b> treats all days equally; <b>EMA</b> reacts faster to recent prices.</li>
</ul>
<div class="callout">💡 Simple beginner rule: only look for <b>buy</b> setups when price is above the 200-day MA. Trading with the trend improves your odds.</div>`,
    quiz: [
      { q: "Highs: 100, 110, 120. Lows: 90, 95, 105. The trend is…", options: ["Up", "Down", "Sideways", "Unclear"], answer: 0, explain: "Higher highs and higher lows." },
      { q: "Which reacts faster to recent price changes?", options: ["SMA", "EMA", "Both equally", "Neither"], answer: 1, explain: "EMA gives more weight to recent prices." },
      { q: "Price is below a falling 200-day MA. A beginner should mostly…", options: ["Look for buys", "Avoid buying / stay out", "Buy more on every dip", "Ignore it"], answer: 1, explain: "Don't fight the main trend." }
    ],
    task: "Add 50 and 200 EMA to 5 NIFTY 50 stocks. Label each as uptrend, downtrend, or sideways."
  },
  {
    id: "l8",
    module: "Strategy",
    title: "Your trading plan and journal",
    minutes: 40,
    video: { id: "0PEWECxBN2M", title: "What is a Trading Plan? – Booming Bulls (Hindi, 660K views)" },
    altVideo: { id: "W6IVN0DKEGg", title: "How to Make a Trading Journal – Stock Learners (Hindi)" },
    search: "trading plan and journal hindi",
    body: `
<p>A trading plan is a written set of rules you follow <b>before</b> emotions get involved. If it isn't written down, it isn't a plan.</p>
<h4>Your plan must answer</h4>
<ol>
  <li><b>What</b> do I trade? (e.g., NIFTY 50 stocks, cash market only)</li>
  <li><b>When</b> do I enter? (e.g., hammer at support, above 200 EMA, volume above average)</li>
  <li><b>Where</b> is my stop-loss? (just beyond the support zone)</li>
  <li><b>Where</b> do I take profit? (minimum 1:2)</li>
  <li><b>How much</b> do I risk? (1% per trade, max 3 open trades)</li>
  <li><b>When do I stop</b> for the day/week? (e.g., after 3 losses in a row)</li>
</ol>
<h4>Journal every trade</h4>
<p>Date · Stock · Entry · Stop · Target · Shares · Reason · Result · Emotion · What I'd do differently.</p>
<div class="callout">💡 Use the <b>Journal</b> tab on this site to log paper trades. Review it together every Sunday.</div>`,
    quiz: [
      { q: "Which belongs in a trading plan?", options: ["A hot tip from a friend", "Exact entry, stop and size rules", "How rich you want to be", "A stock you love"], answer: 1, explain: "Rules that can be followed the same way every time." },
      { q: "After 3 losses in a row, a good plan says…", options: ["Double your size to win it back", "Stop for the day and review", "Switch to options", "Remove your stop-loss"], answer: 1, explain: "Stopping prevents revenge trading." },
      { q: "Why journal emotions?", options: ["It's not needed", "To spot patterns like fear or FOMO that cost you money", "For social media", "Brokers require it"], answer: 1, explain: "Most repeat mistakes are emotional, and the journal reveals them." }
    ],
    task: "Each of you writes a one-page trading plan. Then swap and point out anything vague in your partner's plan."
  },
  {
    id: "l9",
    module: "Strategy",
    title: "Trading psychology",
    minutes: 30,
    video: { id: "BlqOTQT3V2o", title: "Trading Psychology – Wizard Trader (Hindi, 620K views)" },
    altVideo: { id: "lYr7pBtCORs", title: "3 Trading Psychology Mistakes – Booming Bulls (Hindi)" },
    search: "trading psychology hindi",
    body: `
<h4>The four emotions that empty accounts</h4>
<ul>
  <li><b>Fear:</b> exiting winners too early, or not taking valid setups.</li>
  <li><b>Greed / FOMO:</b> chasing a stock that has already run up.</li>
  <li><b>Hope:</b> removing a stop-loss and "waiting for it to come back."</li>
  <li><b>Revenge:</b> trading bigger after a loss to win it back fast.</li>
</ul>
<h4>Defences</h4>
<ul>
  <li>Place the stop-loss order <b>at the same time</b> as the entry.</li>
  <li>Risk small enough that a loss doesn't hurt emotionally (1% or less).</li>
  <li>Judge yourself on <b>following the plan</b>, not on one trade's result.</li>
  <li>Accountability partner: you have one! Review each other's journals.</li>
</ul>`,
    quiz: [
      { q: "Your trade hits the stop-loss level. You…", options: ["Move the stop lower", "Exit as planned", "Buy more to average down", "Wait for it to come back"], answer: 1, explain: "The stop is where your idea is proven wrong." },
      { q: "A stock is up 15% today and everyone's talking about it. Biggest risk?", options: ["FOMO: chasing a late entry", "Missing out is fine", "None", "It's always a good buy"], answer: 0, explain: "Late entries usually have bad risk-reward." },
      { q: "What's a 'good trade'?", options: ["Any winning trade", "A trade that followed the plan, win or lose", "A big trade", "A tip that worked"], answer: 1, explain: "Process over outcome." }
    ],
    task: "Look back at a past losing trade. Which emotion drove it? Write one sentence about it in your journal."
  },
  {
    id: "l10",
    module: "Strategy",
    title: "Paper trading and Indian market realities",
    minutes: 35,
    video: { id: "-KT3sXaMFaU", title: "How to Buy & Sell Stocks (Hindi) – Varsity Ep. 5" },
    altVideo: { id: "mGjzu79_5jA", title: "Time Frames Explained (Hindi)" },
    search: "paper trading india hindi",
    body: `
<h4>Paper trade first</h4>
<p>Use TradingView's <b>Paper Trading</b> account (free). Take at least <b>30 paper trades</b> following your written plan before using real money.</p>
<h4>Graduation checklist</h4>
<ul>
  <li>30+ trades logged in the journal</li>
  <li>Followed the plan in 90%+ of trades</li>
  <li>Positive result <i>after</i> estimating charges</li>
</ul>
<h4>Indian market realities</h4>
<ul>
  <li><b>Costs:</b> brokerage, STT, exchange fees, GST, stamp duty and DP charges all reduce profit. Use your broker's brokerage calculator.</li>
  <li><b>F&O warning:</b> SEBI's studies found that roughly 9 out of 10 individual traders in futures & options lost money. Stay in the cash market until you're consistently profitable on paper and with small real size.</li>
  <li><b>Intraday vs delivery:</b> intraday positions are squared off the same day and have different charges. Start with delivery/swing trades on the daily chart.</li>
  <li><b>Tax:</b> trading income is taxed; keep records (your journal helps).</li>
</ul>
<div class="callout">🎓 After this lesson: forex, crypto, futures, options and commodities unlock as "Advanced", but only after the graduation checklist.</div>`,
    quiz: [
      { q: "Minimum paper trades before going live (per this course)?", options: ["3", "10", "30", "None"], answer: 2, explain: "You need enough trades to see whether the plan works." },
      { q: "Most individual F&O traders in India…", options: ["Make steady profits", "Lose money", "Break even", "Unknown"], answer: 1, explain: "SEBI's data shows the large majority lose." },
      { q: "Profit before charges ₹800, charges ₹950. Real result?", options: ["+₹800", "−₹150", "+₹150", "₹0"], answer: 1, explain: "Charges are real costs: 800 − 950 = −₹150." }
    ],
    task: "Start your TradingView paper account with the same virtual capital as your real plan. Log your first paper trade in the Journal tab."
  }
];

window.ADVANCED = ["Options basics", "Futures & leverage", "Forex", "Crypto", "Commodities (MCX)", "Backtesting a strategy"];
