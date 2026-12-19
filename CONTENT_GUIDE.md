# Updating the website: a guide for volunteers

You don't need to know anything about websites to keep this one up to date. Almost everything
is done in **Google Calendar**: you add or change an event there, and the website picks it up by
itself. You never have to touch the website.

**Questions or something looks wrong?** Contact the website volunteer: _[name, email]_.

## What you need

- A computer with an internet browser (Chrome, Edge, Safari or Firefox). These steps are written
  for a computer; the Google Calendar phone app works too, but its buttons are in different places.
- A Google account that has been given access to the chapel calendar. If you don't have this yet,
  ask the website volunteer.
- The website's address: **saintfrancischapel.com**

---

## Open the chapel calendar

1. In your browser, go to **calendar.google.com**.
2. If Google asks you to sign in, sign in with the Google account that has access to the chapel
   calendar.
3. On the left side of the screen, find the list of calendars. **Saint Francis Mission Chapel**
   should be in it, with a ticked box next to it. If the box isn't ticked, click it so the chapel's
   events show.
4. If you can't find **Saint Francis Mission Chapel** in the list at all, stop and ask the website
   volunteer to give you access.

---

## How quickly do changes appear?

| Where on the website                        | When your change shows up                      |
| ------------------------------------------- | ---------------------------------------------- |
| **"This Week"** box on the home page        | **Right away.** Visitors just reload the page. |
| Everything else (Upcoming Events, Calendar) | Within about **3 hours**                       |

Need the whole site updated sooner (say, a cancellation tonight)? The "This Week" box already
shows it. For the rest, ask the website volunteer to trigger an update.

---

## Before you start: use the right calendar

The website only reads the chapel's calendar, **Saint Francis Mission Chapel**. When you create an
event, check the calendar name shown in the event window (next to a colored dot). If it shows your
personal calendar, click it and switch to the chapel calendar. **Events on your personal calendar
won't appear on the website.**

---

## Add a one-time event

Examples: a feast-day Mass, a potluck, a work day, a talk.

1. Open the chapel calendar (see above) and click **Create** at the top left. (You can also click
   on the day itself.)
2. A small box opens. Click **More options** at the bottom of it, so you get the full page with
   every field.
3. **Title** (the box at the top): what it is, e.g. `Rosary and Benediction`.
4. **Date and time:** click the date and the times to change them. For something that lasts the
   whole day, tick **All day**.
5. **Calendar:** make sure it says **Saint Francis Mission Chapel** (see "use the right
   calendar" above). If it shows your own name, click it and choose the chapel calendar.
6. **Location** (optional): the place, e.g. `Holy Crucifixion Hermitage`. It's shown on the
   website. Please don't put the address of the temporary Sunday Mass location here; see
   "Please don't" at the end.
7. **Description** (optional): a short note, e.g. "Bring a dish to share." It's shown as plain
   text; formatting like bold won't carry over.
8. Click the blue **Save** button at the top.

One-time events appear in **This Week** (if they're this week), in **Upcoming Events**
on the home page, and on the **Calendar** page.

**Check your work:** open **saintfrancischapel.com** and look at "This Week" or the Calendar page.
If you don't see it yet, see "How quickly do changes appear?" above.

---

## Cancel a Mass (or anything else)

**Don't delete it.** If you delete it, it just vanishes from the website, and people won't know it
was cancelled. Instead, mark it:

1. Click the event on the day it's cancelled, then click the **pencil** (Edit).
2. Change the title so it **starts with `CANCELLED:`**. For example,
   `Daily Mass` becomes `CANCELLED: Daily Mass`.
3. Optional: in the **Description**, say why or what to do instead, e.g.
   "Father is traveling. Confessions as usual on Sunday."
4. Click **Save**. If Google asks **"Edit recurring event"**, choose
   **This event** (not "All events"!) and click **OK**.

The website shows it with a red **CANCELLED** label at the top of **This Week**.

## Change a time or place

1. Open the event on that day and click the **pencil** (Edit).
2. Change the time or location.
3. Change the title so it **starts with `CHANGED:`**, e.g. `CHANGED: Holy High Mass`.
   You might add the reason in the description.
4. **Save**. If asked, choose **This event**.

## Post a general notice

For something that isn't a single event ("Chapel road closed; use the back entrance"), create an
**All day** event on the relevant day with a title that **starts with `NOTICE:`**, e.g.
`NOTICE: Use the back entrance this week`.

### The three special words

| Start the title with… | The website shows…        | Use it for                |
| --------------------- | ------------------------- | ------------------------- |
| `CANCELLED:`          | a red **CANCELLED** label | Something isn't happening |
| `CHANGED:`            | a gold **CHANGED** label  | Different time or place   |
| `NOTICE:`             | a navy **NOTICE** label   | General announcements     |

Capital letters don't matter (`Cancelled:` works too), but **the colon is needed**.

---

## Weekly (repeating) events

The regular weekly Masses can be set up in Google Calendar as **repeating** events
(Event options → _Does not repeat_ → _Weekly on Sunday_, etc.).

- On the **Calendar** page, every occurrence is listed.
- On the **home page**, repeating events are **not** listed in "This Week" or "Upcoming Events",
  because the regular schedule is already shown above them. They only appear there when marked
  `CANCELLED:`, `CHANGED:` or `NOTICE:`.

## Changing the regular weekly schedule

The **Mass & Confession Times** box on the home page is the _normal_ week, and it doesn't come from
the calendar. Changing it is rare (e.g. Adoration moves to Fridays permanently). Ask the website
volunteer, or, if you're comfortable:

1. On GitHub, open the file `src/data/schedule.yaml` and click the **pencil** icon.
2. Change the text, keeping the spacing at the start of each line exactly as it is.
3. Click **Commit changes**. The site updates in a few minutes.

If something is typed wrong, the update simply doesn't go through and the old version stays online.
Nothing breaks. The website volunteer gets an email and can fix it.

---

## Fundraising total _(coming soon: not connected yet)_

Once the website volunteer connects the fundraising sheet, updating the total on the website
will work like this:

1. Open the **Fundraising** sheet in Google Drive.
2. Type the new total under **Raised** (like `$33,500`) and today's date under **As of**.

That's it. The website shows the new amount and moves the progress bar within about 3 hours.
Please don't rename the **Raised** column or add rows above it; the website looks for that
header.

---

## Bulletins _(not used for now)_

For now the weekly **newsletter is the bulletin**. The website's News page links to the newsletter
sign-up and its past issues, so there is nothing to post on the website each week.

If the chapel ever starts a separate bulletin, the website volunteer can connect a Google Drive
folder. Posting a bulletin would then work like this:

1. Save the bulletin as a **PDF**.
2. Name it with the **Sunday date first**, like `2026-11-01 Bulletin.pdf`
   (year-month-day, so they sort correctly).
3. Upload it to the shared **Bulletins** folder in Google Drive.

The website lists every PDF in that folder, newest first, within about 3 hours.

**Please don't change the folder's sharing settings.** It must stay "Anyone with the link can
view", or the website can't see the bulletins.

---

## Something isn't showing up?

- **Is it on the chapel calendar?** Open the event and check the calendar name.
- **Has it been 3 hours?** Only "This Week" updates instantly.
- **"This Week" says "As of" a past time:** the live check couldn't reach Google just then (maybe
  a weak phone signal). It still shows the most recent copy. Reload to try again.
- **A cancelled event disappeared entirely?** It was probably deleted. Re-create it with
  `CANCELLED:` at the start of the title.
- Still stuck? Contact the website volunteer.

## Please don't

- Make the chapel calendar **private**. The website would stop showing events.
- Put private information (phone numbers of families, children's names) in event titles or
  descriptions. Everything on the chapel calendar is **public**.
- Put the **address of the temporary Sunday Mass location** in an event. The website doesn't
  publish it and asks visitors to contact the office instead. In the Location box, write
  `Temporary location (contact us for the address)`.
