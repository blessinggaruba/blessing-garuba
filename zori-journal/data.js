const ICON={box:'<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="M3 7l9-4 9 4-9 4z"/><path d="M3 7v10l9 4 9-4V7"/></svg>',alert:'<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="9"/><path d="M12 7v6M12 16.5v.5"/></svg>',clock:'<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>',check:'<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>'};
const TAILOR=`<p class="first">The order came in on a Tuesday in March. Twelve aso-ebi outfits for a wedding in Enugu, matching fabric, a deposit of ₦200,000 paid by transfer. Adaeze Okafor wrote it in her blue notebook, the same way she had written every order since she opened her shop in 2017.</p>
    <p>Three weeks later, the bride’s sister called to ask about the final fitting. Adaeze checked the notebook. The order was there, but it was on a page she had marked as done.</p>
    <p>“I had mixed it up with another order of twelve,” she says. “Same week, same number. I just turned the page.”</p>
    <p>She had nine days. Her tailors worked through two nights and she hired help from a neighbouring shop. The outfits were ready, but the rush fabric, the extra hands and a refund for one late piece cost her ₦480,000. It was most of the month’s profit.</p>
    <blockquote class="pq"><p>“The notebook was never the problem. The problem was that only I could read it.”</p><cite>Adaeze Okafor</cite></blockquote>
    <h2>Too many places to look</h2>
    <p>Like most small business owners, Adaeze did not have one system. She had several. Orders lived in the notebook. Deposits lived in her bank app. Customer measurements lived in WhatsApp voice notes. Fabric stock lived in her head.</p>
    <p>When the shop was just her, that worked. By 2025 she had four tailors and about 60 orders a month, many from customers outside Aba who never came to the shop.</p>
    <p>“Every evening I was checking three things to know one answer,” she says. “Has this person paid? Is this one ready? Do we have enough of that lace?”</p>
    <figure class="inline"><div class="photo"><img src="https://images.pexels.com/photos/38487457/pexels-photo-38487457.jpeg?auto=compress&amp;cs=tinysrgb&amp;w=1600" alt="Stacks and rolls of colourful wax-print fabric at a market stall" loading="lazy" width="1150" height="647"></div><figcaption>Wax prints stacked at a fabric stall. Adaeze now labels her stock and counts it every Saturday before the shop opens.</figcaption></figure>
    <h2>What she changed</h2>
    <p>She did not change everything at once. She started with three habits.</p>
    <p>First, every order gets a status the whole team can see: received, cutting, sewing, fitting, ready, collected. Her lead tailor, Chinedu, updates it as he works.</p>
    <p>Second, no order starts until the deposit is confirmed and recorded against that order, not just seen in the bank app.</p>
    <p>Third, a stock count every Saturday morning. It takes her ten minutes. “Before, I found out we were out of a fabric when a customer was standing in front of me,” she says.</p>
    <p>She now runs all three in Zori, which she started using in January. But she is clear that the habits came first. “An app cannot help you if you don’t decide how you want to work.”</p>
    <blockquote class="pq"><p>“Now when a customer calls, anybody in the shop can answer them.”</p><cite>Adaeze Okafor</cite></blockquote>
    <aside class="nums" aria-labelledby="nums-h"><h3 id="nums-h">Key numbers</h3><dl>
      <div><dt>Orders a month</dt><dd>About 60</dd><span class="ic" style="--t:#EFF6FF;--c:#2563EB" aria-hidden="true">${ICON.box}</span></div>
      <div><dt>Cost of the missed order</dt><dd>₦480,000</dd><span class="ic" style="--t:#FEF2F2;--c:#DC2626" aria-hidden="true">${ICON.alert}</span></div>
      <div><dt>Weekly stock count</dt><dd>10 min</dd><span class="ic" style="--t:#FFFBEB;--c:#D97706" aria-hidden="true">${ICON.clock}</span></div>
      <div><dt>Late orders since June</dt><dd>None</dd><span class="ic" style="--t:#ECFDF5;--c:#059669" aria-hidden="true">${ICON.check}</span></div>
    </dl></aside>
    <h2>What’s next</h2>
    <p>Adaeze is now looking at a second shop in Port Harcourt, where a third of her customers live. Before, she says, she would not have considered it. “I could not be in two places. Now I don’t have to be in the shop to know what is happening in the shop.”</p>
    <p>The blue notebook is still on her table. She uses it for sketches now.</p>`;
const AUTHORS={'Tolu Adebayo':'Tolu Adebayo writes about small businesses in south-east Nigeria for Zori Journal.','Ifeoma Nwosu':'Ifeoma Nwosu writes about money, pricing and margins for Zori Journal.','Kunle Bakare':'Kunle Bakare covers selling online and social commerce for Zori Journal.','Zainab Musa':'Zainab Musa writes about stock, staff and running a shop day to day.','Bisi Ogunleye':'Bisi Ogunleye reports on Lagos markets and the people who trade in them.'};
const ARTICLES=[
{slug:'tailor',sec:'Stories',h:'The tailor who stopped losing orders',s:'Adaeze Okafor ran her Aba tailoring business from a notebook for nine years. Then a missed wedding order cost her ₦480,000.',stand:'Adaeze Okafor ran her Aba tailoring business from a notebook for nine years. Then a missed wedding order cost her ₦480,000, and she changed how she works.',by:'Tolu Adebayo',ago:0,min:7,img:'lead',alt:'A tailor lays out orange fabric on a cutting table in her workshop',cap:'Laying out fabric for a client order. Adaeze’s shop in Aba has four tailors who work six days a week.',body:'TAILOR'},

{slug:'pricing',sec:'Money',h:'How to price when your suppliers change prices every month',s:'A simple rule for keeping your margin when costs keep moving.',by:'Ifeoma Nwosu',ago:7,min:5,img:'money',alt:'A smiling trader behind baskets of peppers at an outdoor market',cap:'Pepper and tomato prices can move from one market day to the next.',body:`
<p class="first">When Mama Bisola restocks peppers and tomatoes at the market in Sango-Ota, she rarely pays the same price twice in a month. A basket that cost her ₦18,000 in October cost ₦23,000 by late November. The price on her cardboard sign had not changed in weeks.</p>
<p>She is not alone. For many small businesses, what you pay suppliers moves faster than what you charge customers. The gap comes out of your margin, quietly, one sale at a time.</p>
<h2>Start with your margin, not your price</h2>
<p>Most owners set a price once and change it when they feel the pinch. A better habit is to decide the margin you need first, then let the price follow your cost.</p>
<p>If you want to keep 25% of every sale as gross profit, divide your cost by 0.75. A basket that costs ₦18,000 should sell for ₦24,000. When the cost rises to ₦23,000, the same rule gives about ₦30,700.</p>
<blockquote class="pq"><p>“If your cost moved and your price didn’t, you gave the difference away.”</p><cite>Ifeoma Nwosu</cite></blockquote>
<h2>Write down your cost every time you restock</h2>
<p>Record what you paid each time you buy stock, not just what you sell for. A notebook works. A stock app works better, because it keeps the history for you. With your last three purchase prices side by side, you can tell a one-off spike from a real rise.</p>
<h2>Change prices in small, regular steps</h2>
<p>Customers notice one big jump more than several small ones. Some traders review prices every Monday and move them a little when costs have risen, instead of waiting until a sudden 30% increase can’t be avoided.</p>
<p>Round to prices that are easy to pay. ₦30,500 or ₦31,000 is easier to handle in cash or by transfer than ₦30,667.</p>
<aside class="box"><h3>Try this week</h3><ol>
<li>List your 10 best-selling items and what you last paid for each.</li>
<li>Choose the margin you need on each one.</li>
<li>Divide the cost by (1 minus your margin) to get the new price, then round it.</li>
<li>Compare it with what you charge today and start with the biggest gaps.</li></ol></aside>
<p>Mama Bisola now writes her cost on the back of her sign, under each item. “Before, I was guessing,” she says. “Now I know when I’m losing.”</p>`},

{slug:'instagram',sec:'Selling online',h:'Instagram brought the customers. Now what?',s:'Three owners on turning DMs into repeat buyers.',by:'Kunle Bakare',ago:9,min:6,img:'online',alt:'Hands packing an order box next to a laptop and a delivery list',cap:'Packing orders that came in through Instagram DMs.',body:`
<p class="first">For many Nigerian small businesses, Instagram is where new customers find them. Keeping those customers is harder. A sale that starts in the DMs can end there too, buried under a hundred new messages. We asked three owners what keeps people coming back.</p>
<h2>Fola, skincare, Ibadan: “Reply fast, then follow up once”</h2>
<p>Fola answers DMs within an hour during business hours. She keeps saved replies for the questions she gets every day: prices, delivery areas and how to pay. Two days after an order is delivered, she sends one message asking how the product is working.</p>
<p>“Just one,” she says. “Not every day. People can tell when you care and when you’re chasing them.” She estimates that about one in four customers who get that message order again within a month.</p>
<h2>Emeka, sneakers, Lagos: “Keep a list outside Instagram”</h2>
<p>Emeka stopped relying on his inbox. He records every buyer’s name, phone number, shoe size and what they bought in a simple customer list. When new stock lands in someone’s size, he messages them on WhatsApp before he posts it.</p>
<blockquote class="pq"><p>“The post is for new customers. The message is for the ones who already trust you.”</p><cite>Emeka, sneaker seller</cite></blockquote>
<h2>Halima, fabrics, Kano: “Make paying clear”</h2>
<p>Halima sends every customer one message with the account details, the total including delivery, and the expected delivery date. When payment arrives, she confirms it in her bank app and sends a short receipt.</p>
<p>“The ‘I’ve paid, where is my order?’ messages almost stopped,” she says. “People just want to know what happens next.”</p>
<aside class="box"><h3>What all three do</h3><ul>
<li>Save replies for the questions they answer every day.</li>
<li>Record every order somewhere other than the chat.</li>
<li>Confirm payment and the delivery date in writing.</li>
<li>Follow up once after delivery, not every day.</li></ul></aside>`},

{slug:'stock-count',sec:'Operations',h:'The 10-minute stock count',s:'A weekly habit that stops you selling what you don’t have.',by:'Zainab Musa',ago:14,min:4,img:'ops',alt:'A shopkeeper in an apron talks with a customer between stocked shelves',cap:'Knowing what’s on the shelf before a customer asks for it.',body:`
<p class="first">Selling something you don’t have costs more than the sale. There’s the refund, the apology and, often, a customer who quietly goes elsewhere next time. You don’t need a full stocktake every week to avoid it. You need ten minutes and a short list.</p>
<h2>Count what moves, not everything</h2>
<p>Pick the 20 items that sell fastest. These are the ones most likely to run out and the ones customers notice first. The slow movers can wait for a full count once a month.</p>
<h2>How to do it in ten minutes</h2>
<ol>
<li>Choose the same time every week, ideally before you open.</li>
<li>Count only your top 20 items.</li>
<li>Compare each count with what your records say you should have.</li>
<li>Write down every difference and look into it the same day.</li>
</ol>
<blockquote class="pq"><p>“Counting tells you what you have. Comparing tells you what went wrong.”</p><cite>Zainab Musa</cite></blockquote>
<h2>What the differences tell you</h2>
<p>If you’re often short, look for sales that weren’t recorded, supplier deliveries that came in short, or theft. If you’re often over, a sale may have been recorded twice or a return never written down.</p>
<h2>Set a reorder point for each item</h2>
<p>A reorder point is the number at which you buy more. Base it on how many you sell before a new delivery arrives. If you sell 10 a week and your supplier takes a week to deliver, reorder when you get to about 15. The extra five cover a busy week.</p>
<aside class="box"><h3>Weekly count checklist</h3><ul>
<li>Same day, same time, every week.</li>
<li>Top 20 items only.</li>
<li>Count, compare, write down the difference.</li>
<li>Reorder anything at or below its reorder point.</li></ul></aside>`},

{slug:'second-shop',sec:'Growth',h:'Should you open a second shop?',s:'Five questions to answer before you sign another lease.',by:'Tolu Adebayo',ago:16,min:8,img:'growth',alt:'A woman sorts clothes on a rail inside a busy boutique',cap:'A second shop doubles the rent before it doubles the sales.',body:`
<p class="first">A second shop feels like the natural next step when the first one is busy. It can be. But it also doubles your rent, splits your attention and asks your systems to work without you watching. Before you sign, answer these five questions honestly.</p>
<h2>1. Does your first shop run without you?</h2>
<p>If sales drop every time you travel for a day, a second shop will make that worse, not better. Spend a week away from the counter first. Watch what breaks.</p>
<h2>2. Where are your customers coming from?</h2>
<p>Look at your delivery addresses and where your regular buyers live. If a third of them are in one area, as Adaeze Okafor found with Port Harcourt, that’s your strongest case for a location.</p>
<h2>3. Can you afford a slow first six months?</h2>
<p>New shops are rarely busy from day one. Landlords often ask for a year or more of rent upfront. Work out how long you could keep paying staff and restocking if the new shop only covered half its costs.</p>
<blockquote class="pq"><p>“Open the second shop with money you can afford to wait for.”</p><cite>Tolu Adebayo</cite></blockquote>
<h2>4. Who will run it?</h2>
<p>The person in charge matters more than the location. Ideally it’s someone who has already run your first shop on a day you weren’t there, and whom your customers already know.</p>
<h2>5. Can you see both shops’ numbers in one place?</h2>
<p>Two notebooks in two locations is how stock goes missing between them. Before you open, make sure sales, stock and cash from both shops land somewhere you can check from your phone.</p>
<aside class="box"><h3>Before you sign the lease</h3><ul>
<li>A week away from your first shop went well.</li>
<li>You know where at least a quarter of your customers live.</li>
<li>You have six months of costs set aside.</li>
<li>You’ve chosen who will run it.</li>
<li>You can see both shops’ sales and stock in one place.</li></ul></aside>`},

{slug:'cash-or-transfer',sec:'Money',h:'Cash or transfer: what each one really costs you',s:'Both have costs. Most owners only count one of them.',by:'Ifeoma Nwosu',ago:21,min:4,body:`
<p class="first">Ask a shop owner which payment costs them more and most will say transfers, because the fees show up on a statement. Cash has costs too. They’re just harder to see.</p>
<h2>The hidden costs of cash</h2>
<ul>
<li>Trips to the bank or a POS agent, and the time you’re away from the counter.</li>
<li>Withdrawal charges when you need cash to pay suppliers.</li>
<li>Time spent counting and finding change.</li>
<li>Theft, and the occasional fake note.</li>
</ul>
<h2>The costs of transfers</h2>
<ul>
<li>Bank charges on some transfers, which add up across a month.</li>
<li>Transfers that fail or arrive late, holding up an order.</li>
<li>Fake alerts: screenshots or SMS messages for payments that never arrived.</li>
<li>Time spent matching payments to orders at the end of the day.</li>
</ul>
<blockquote class="pq"><p>“A screenshot is not a payment. Your bank app is.”</p><cite>Ifeoma Nwosu</cite></blockquote>
<h2>Which should you encourage?</h2>
<p>For most small businesses, the answer is both, handled well. Accept transfers, but confirm every one in your bank app before goods leave the shop. Accept cash, but set a limit for how much stays in the drawer and bank the rest.</p>
<aside class="box"><h3>Three habits that cut the cost of both</h3><ul>
<li>Confirm every transfer in your own bank app, never from a customer’s screenshot.</li>
<li>Write the transfer reference next to the order.</li>
<li>Bank cash once it passes a daily limit you set.</li></ul></aside>`},

{slug:'separate-money',sec:'Money',h:'Separating your money from the business’s money',s:'If both live in one account, you can’t tell whether the business is making a profit.',by:'Ifeoma Nwosu',ago:28,min:6,body:`
<p class="first">Funmi sells drinks and snacks from a kiosk in Abeokuta. Sales are good. But at the end of most months, she can’t say whether she made money, because school fees, transport and stock all come out of the same account.</p>
<p>It’s one of the most common problems in small businesses, and one of the easiest to fix.</p>
<h2>Step 1: Give the business its own account</h2>
<p>Most banks ask for your business registration documents to open a business account. If you’re not registered yet, open a second personal account and use it only for the business. Every sale goes in. Every business expense comes out of it, and nothing else does.</p>
<h2>Step 2: Pay yourself a fixed amount</h2>
<p>Instead of taking money whenever you need it, choose an amount you’ll pay yourself and a day you’ll pay it, like every Friday. If the business can’t afford it, that’s worth knowing too.</p>
<blockquote class="pq"><p>“You are the business’s first employee. Pay yourself like one.”</p><cite>Ifeoma Nwosu</cite></blockquote>
<h2>Step 3: Write down every withdrawal</h2>
<p>Sometimes you’ll need to take money out early. That’s fine. Write down how much, when and why. At the end of the month, those notes explain where the money went.</p>
<h2>What changes</h2>
<p>After three months, Funmi could see that the kiosk made a steady profit, and that two slow weeks every term were the real problem. She now buys less stock in those weeks.</p>
<aside class="box"><h3>Start this month</h3><ul>
<li>Open a separate account for the business.</li>
<li>Choose your weekly or monthly pay and the day you’ll take it.</li>
<li>Keep a short list of every extra withdrawal.</li></ul></aside>`},

{slug:'end-of-day',sec:'Money',also:['Operations'],h:'The end-of-day check that catches missing cash',s:'Five minutes at closing time that tells you whether money went missing.',by:'Zainab Musa',ago:35,min:3,body:`
<p class="first">Money rarely disappears all at once. It goes missing in small amounts across many days, and by the time you notice, it’s impossible to say when. A five-minute check at closing time fixes that.</p>
<h2>The check</h2>
<ol>
<li>Count the cash in the drawer.</li>
<li>Add the transfers you received today, from your bank app.</li>
<li>Add today’s POS payments.</li>
<li>Add any cash you paid out for expenses.</li>
<li>Compare the total with today’s recorded sales plus the cash you started the day with.</li>
</ol>
<aside class="box"><h3>The formula</h3><p>Starting cash + recorded sales = cash in drawer + transfers + POS + expenses paid in cash</p></aside>
<h2>When it doesn’t match</h2>
<p>A small difference happens: a wrong change or a sale written down twice. Look into it today, while everyone still remembers the day. A difference that keeps coming back is a pattern worth taking seriously.</p>
<blockquote class="pq"><p>“The check isn’t about trust. It protects your staff as much as you.”</p><cite>Zainab Musa</cite></blockquote>
<h2>Make it routine</h2>
<p>Do it at the same time every day, with the person who closed the till. Write the result down, in a book or an app. After a month, you’ll know what a normal day looks like.</p>`},

{slug:'market-to-delivery',sec:'Growth',also:['Stories','Selling online'],h:'From market stall to delivery in three Lagos neighbourhoods',s:'How a Mushin foodstuff seller added delivery without losing her stall customers.',by:'Bisi Ogunleye',ago:42,min:7,body:`
<p class="first">For eleven years, Ngozi Eze sold foodstuffs from a stall in Mushin market: crayfish, egusi, palm oil and dried fish, measured out by the cup and the bottle. Her customers came to her. Then, during a long rainy season, many of them stopped coming.</p>
<p>“They still wanted my crayfish,” she says. “They just didn’t want to come to the market in the rain.”</p>
<h2>It started on WhatsApp</h2>
<p>A few regular customers began sending orders on WhatsApp. Ngozi packed them and paid a dispatch rider to deliver. At first every order was a separate trip, and the rider’s fee ate most of the profit.</p>
<h2>Delivery days and zones</h2>
<p>The fix was to stop delivering every day. Ngozi chose three neighbourhoods where most of her WhatsApp customers lived: Surulere, Yaba and Ilupeju. Each one got a delivery day. Orders had to arrive by 10am, and one rider took them all in a single trip.</p>
<blockquote class="pq"><p>“One rider, one route, many orders. That’s when delivery started making money.”</p><cite>Ngozi Eze</cite></blockquote>
<h2>A fixed delivery fee</h2>
<p>She set one fee per neighbourhood instead of negotiating every order. Customers knew the price before they ordered, and the arguments stopped.</p>
<h2>The stall stayed</h2>
<p>Ngozi still opens her stall every day. Delivery orders are packed in the morning before the market gets busy, and her sister runs the stall while she checks the packed bags. Today, delivery brings in about a third of her sales.</p>
<p>“The market customers are my foundation,” she says. “Delivery is the extra floor I built on top.”</p>`},

{slug:'first-hire',sec:'Growth',also:['Operations'],h:'Hiring your first staff member without losing control',s:'How to share the work without losing track of the money.',by:'Zainab Musa',ago:49,min:6,body:`
<p class="first">Your first hire is the moment the business stops being only you. It frees up your time, but it also means someone else is handling customers, stock and, often, money. A few decisions at the start make the difference.</p>
<h2>Write the job down</h2>
<p>Before you hire, list exactly what this person will do each day: open the shop, serve customers, record sales, restock shelves. A short list avoids “I didn’t know that was my job” later.</p>
<h2>Start with a trial period</h2>
<p>Agree on a trial of a few weeks with clear expectations and pay. It gives you both a fair chance to decide.</p>
<h2>Separate the jobs that touch money</h2>
<p>Where you can, the person who sells shouldn’t be the only one who counts the cash at closing. Do the end-of-day check together.</p>
<blockquote class="pq"><p>“Clear roles aren’t about suspicion. They make it easy for good people to do a good job.”</p><cite>Zainab Musa</cite></blockquote>
<h2>Give them their own access</h2>
<p>If you use an app for sales or stock, give your new staff member their own login with only the access they need. In Zori, that means giving them a role, like Sales or Inventory, so their work is recorded under their name.</p>
<h2>Hand over every day</h2>
<p>Spend five minutes at the end of each day on what was sold, what ran low and anything that went wrong. It’s the fastest way to spot problems while they’re small.</p>
<h2>Pay on time, every time</h2>
<p>Nothing builds trust faster. If the business can’t pay a salary reliably yet, it isn’t ready for a full-time hire.</p>`},

{slug:'good-month',sec:'Growth',h:'What a good month looks like, in numbers',s:'Five numbers to check at the end of every month.',by:'Ifeoma Nwosu',ago:56,min:5,body:`
<p class="first">“Busy” and “profitable” are not the same thing. A month can feel great and still lose money. These five numbers tell you which kind of month it really was.</p>
<h2>1. Revenue</h2>
<p>Everything you sold, before any costs. It tells you how busy you were, nothing more.</p>
<h2>2. Gross margin</h2>
<p>Revenue minus what you paid for the goods you sold, shown as a percentage of revenue. If it shrinks while revenue grows, your prices aren’t keeping up with your costs.</p>
<h2>3. Expenses</h2>
<p>Rent, salaries, transport, data, generator fuel: everything it costs to keep the doors open.</p>
<h2>4. Profit</h2>
<p>Gross profit minus expenses. This is the number that decides whether the business can pay you, save and grow.</p>
<aside class="box"><h3>A worked example</h3><dl class="calc">
<div><dt>Revenue</dt><dd>₦1,200,000</dd></div>
<div><dt>Cost of goods sold</dt><dd>₦840,000</dd></div>
<div><dt>Gross profit (30% margin)</dt><dd>₦360,000</dd></div>
<div><dt>Expenses</dt><dd>₦210,000</dd></div>
<div class="tot"><dt>Profit</dt><dd>₦150,000</dd></div></dl></aside>
<h2>5. Repeat customers</h2>
<p>How many of this month’s customers bought from you before. Repeat customers cost nothing to find. A month where they grow is a good month, even if revenue was flat.</p>
<blockquote class="pq"><p>“Revenue tells you how busy you were. Profit tells you if it was worth it.”</p><cite>Ifeoma Nwosu</cite></blockquote>
<p>Check all five on the same day each month, and compare them with the month before. The trend matters more than any single number.</p>`}
];
