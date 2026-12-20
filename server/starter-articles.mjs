// Private editorial queue. Imported once when the owner activates the studio.
import { emptyPost } from "../shared/writing.mjs";
export const initialDrafts = [
  {
    ...emptyPost,
    title: "What does a $1,000 outbound retainer actually cost?",
    slug: "outbound-budget",
    topic: "Pricing",
    summary:
      "If you’ve got $3,000 set aside for a three-month campaign, our performance plan will use it up before the first email goes out.",
    seoTitle: "What three months of managed outbound can cost | Aureli",
    description:
      "Work through the upfront payment, meeting fees and extra costs on Aureli’s performance plan, including what happens when two buyers miss their calls.",
    links: ["/pricing", "/faq"],
    text: `We quote management from $1,000 a month. We collect the first three months up front. So the figure I’d put on a purchase order for management starts at $3,000.

That leaves two lines to fill in. One you can settle with us before you sign. The other depends on who shows up.

## Ask for the expenses in dollars

Software, labor, infrastructure and operating costs are extra on this plan. Get an estimate for each. If someone has already bought the software, ask whether the campaign can use that account and who keeps paying for it after the work ends.

There’s a useful question to ask while you’re looking at the quote. “What would I owe you if nobody took a meeting?” That’s the amount you need to be comfortable spending before you start.

## Now put eight calls on the invoice

Say ten qualified buyers book a meeting in the first 90 days of a live campaign. Two miss it. Eight attend.

At $250 per attended meeting, the eight calls add $2,000. At $750 they add $6,000. Your market determines the rate you agree to. Add the minimum management charge and the subtotal lands between $5,000 and $9,000, before those expenses.

Here’s the part worth reading twice. All ten qualified bookings count toward the guarantee. Only eight go on the invoice as meeting fees. If one of the two missing buyers reschedules and attends, that’s a ninth fee. It’s still the same ten bookings.

## The guarantee has a narrower job

We assess eligibility individually for businesses with an established offer. If an eligible managed campaign falls short of ten qualified bookings in 90 days from launch, we keep working and waive management fees until we reach ten. You still cover the other operating costs and any earned meeting fees.

If you need to know the whole spend before the quarter starts, ask for a fixed proposal as well. Put the exclusions from both quotes side by side before you choose.`,
  },
  {
    ...emptyPost,
    title: "Before you hire an SDR, read the last ten replies",
    slug: "before-you-hire-an-sdr",
    topic: "Sales operations",
    summary:
      "The most useful part of a sales hiring discussion might be sitting in the inbox of a rep who left six months ago.",
    seoTitle: "Should you hire a sales development rep? | Aureli",
    description:
      "Use ten real sales conversations to decide whether to hire a rep, outsource prospecting or fix a follow-up problem first.",
    links: ["/services", "/services/gtm-engineering"],
    text: `Pick ten recent conversations with potential customers. Take the last ten in order, including the ones you’d rather forget.

Open the original threads. The CRM will tell you somebody marked a deal as lost. The thread might tell you that a buyer asked for a price on Tuesday and got it the following Monday.

Those are two very different things to bring to a hiring meeting.

## Who had the next move?

Write down the last thing each buyer asked for. Beside it, put the name of the person who owed them an answer and the date they got one.

If you keep writing the founder’s name, look at the questions. Are buyers asking for a technical judgment only the founder can make? Or does everybody still go through the founder to get a copy of the price sheet?

Hiring a junior rep to chase the founder for a price sheet is a very expensive way to share a document.

## When I’d hire

I’d lean toward a hire if there’s enough daily research and follow-up to fill the role, someone can coach the rep, and what they’ll learn belongs inside the company. A rep who hears the same objection twelve times can walk over to the person who wrote the proposal and get it changed.

Ask who will sit down with that rep on Friday and read the replies. If nobody has time, include management in the cost of the hire.

## When I’d wait

If good inquiries are already going unanswered, give every open thread an owner first. A shared inbox and a short daily review might be enough. If that breaks down across territories or systems, look at routing.

If the replies get handled quickly but there are too few of them, try a small prospecting project. Agree on the customer you want, who takes the calls and what you’ll count. After the first batch, read the threads together. You’ll have a better job description if you still want to hire.`,
  },
  {
    ...emptyPost,
    title: "Who opens the mail at your best prospect?",
    slug: "who-opens-the-mail",
    topic: "Outreach",
    summary:
      "A handwritten letter has to survive the mailroom before it has any chance of making an impression. Start there.",
    seoTitle: "When a handwritten sales letter makes sense | Aureli",
    description:
      "A practical way to decide when to send a business letter, how to check the address and what to do after delivery.",
    links: ["/test-aureli", "/services/managed-outbound"],
    text: `Take the company you most want to work with. Look up its address.

You’ll often find several perfectly good answers. The registered office. The branch nearest you. A head office in a different state. The building where the person you’d like to reach actually works.

A beautifully written letter sent to the first address can spend its whole career in an accountant’s office.

## Make one phone call first

Call the main number. Ask whether the person works from that office and whether the company accepts business mail for them. If the receptionist tells you the team is remote and gives you a departmental email address, use it. Leave home addresses out of it.

There’s a second question if you’re thinking about sending anything of value. Can the recipient accept it? A buyer responsible for choosing vendors may have a very good reason to send your gift straight back.

## What belongs in the envelope?

Try writing the letter on ordinary printer paper first. If it still makes sense to send it, think about the stationery.

A marked-up floor plan might be useful to someone deciding where equipment will fit. A one-page estimate with the assumptions written in the margin gives a buyer something to correct. Both can sit on a desk and pass from one person to another.

If the envelope would contain a brochure and a request for thirty minutes, I’d save the postage.

## What counts as a response?

A courier signature tells you a package reached a building. Keep that date separate from the day the buyer replies.

If you follow up, ask about the estimate or the drawing. They shouldn’t have to thank you for the envelope before you get around to the reason you sent it.`,
  },
];
