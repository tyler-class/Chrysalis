<div align="center">

<img src="icons/icon128.png" width="96" alt="Chrysalis">

<h1>Chrysalis</h1>

<strong>Sync Monarch Money balances into ProjectionLab — in one click.</strong>

<p>🟧 <strong>Monarch</strong> <em>(source)</em> &nbsp;→&nbsp; 🟦 <strong>ProjectionLab</strong> <em>(destination)</em></p>

<p>
  <a href="https://chromewebstore.google.com/detail/chrysalis/jjlpglgnadfdnfflgnpgcamfeacbhood"><img src="https://img.shields.io/badge/Add%20to%20Chrome-1b1a14?style=for-the-badge&logo=googlechrome&logoColor=white" alt="Add to Chrome"></a>
  &nbsp;
  <img src="https://img.shields.io/badge/always%20free-0f8f63?style=for-the-badge" alt="Always free">
</p>

</div>

Chrysalis is a Chrome extension that pulls your live account balances from Monarch Money and pushes them into ProjectionLab with one click. No scripts, no terminal, no copy-pasting numbers by hand.

Chrysalis is, and will always be, **free** to use. But if you want to say thank you, [coffee is my love language](https://ko-fi.com/tylerclass).

📧 Need help, or have feedback, an idea, or a bug to report? Email [chrysalis@tylerclass.net](mailto:chrysalis@tylerclass.net?subject=Chrysalis%20Feedback).

---

## 📣 Release Announcement — v1.3.1

**Fixed: manual investment accounts that track holdings now sync the right balance.** For
Monarch investment accounts set to **Track holdings manually**, Chrysalis could send an old,
stale balance instead of the holdings total Monarch shows. It now syncs the same balance you
see in Monarch. _(#31)_

<details>
<summary><strong>Previous release — v1.3.0</strong></summary>

<br>

**ProjectionLab's new plugin API is now supported.** The new API is on ProjectionLab Early
Access (`ea.projectionlab.com`) today and will move to Production (`app.projectionlab.com`)
soon. If your account is on Early Access, turn on **Opt in to ProjectionLab Early Access** in
Setup → Step 1. When the new API reaches Production, Chrysalis switches to it on its own, and
until then nothing changes on `app.projectionlab.com`.

**The main change is how assets are mapped.** With the new API, ProjectionLab keeps a loan
as its own account instead of a second value on its asset. So a house and its mortgage, or a
car and its auto loan, are now two rows in Map Accounts: one for the asset's value and one
for the loan. See [Assets and loans with ProjectionLab's new API](#assets-and-loans-with-projectionlabs-new-api).

- **Your existing rows are moved for you.** The first time you click **Sync Now** or sync
  ProjectionLab accounts in Setup on the new API, each asset + loan row becomes an asset row
  followed by its own loan row, before anything is synced.
- **Loans are matched automatically.** When exactly one ProjectionLab loan is secured by that
  asset, it's filled in. Otherwise the new row is titled "Loan for …" and asks you to pick it.
- **Your previous mappings are kept.** A notice in Map Accounts explains what moved and has a
  **Download previous mappings** button.
- **Loans show what they're secured by** ("Secured by …") in the ProjectionLab account list,
  and debts are grouped under **Debts**.
- **Only current values change.** Chrysalis updates balances and asset values; purchase price
  and cost basis in ProjectionLab are left alone.

**Also in v1.3.0: one reliable way to sync**

- **The popup shows exactly what's needed to sync.** Two checks, one for Monarch and one for
  ProjectionLab, each with a dot that turns from gray to green once that site is open in a tab
  and signed in (for ProjectionLab, that your API key is accepted too). A button next to each
  opens the site or jumps to its tab. **Sync Now** turns on when both are green, and the popup
  works from any tab.
- **Sync accounts in Setup opens Monarch for you** if it isn't open, the same way it already did
  for ProjectionLab.
- **Syncing always goes through your open ProjectionLab tab.** The old fallback that tried to
  update ProjectionLab with no tab open didn't work reliably, so it's gone.
- **Scheduled auto-sync is removed.** It depended on that fallback. Sync with **Sync Now**
  instead.

</details>

<details>
<summary><strong>Previous release — v1.2.0-2</strong></summary>

<br>

**Split cash and investment accounts across ProjectionLab accounts.** One Monarch cash or
investment account can now feed several ProjectionLab accounts by percentage. For example, you
can send the pre-tax, Roth and after-tax parts of a 401(k) to separate ProjectionLab accounts so
you can model retirement withdrawals differently for each, or split one savings account
between an emergency fund and a house down payment. Splits from different
accounts can also be combined into one ProjectionLab account (e.g. both spouses'
mega-backdoor money into one bucket). Each split can carry a note, splits are included
in mapping backups, and Sync History shows exactly how every split was calculated.
See [Splitting an account](#splitting-an-account).

**Also in v1.2.0:**

- **Sync is paused while a split doesn't total 100%.** The popup shows
  **Incomplete split percentages** with a link to Setup instead of **Sync Now**,
  and scheduled auto-syncs are skipped until the split is fixed.
- **"Last refreshed" only appears after a successful load.** A failed Monarch or
  ProjectionLab load (bad API key, timeout, missing tab) no longer looks like a
  refresh. _(#30)_
- **Auto-sync schedule fields are locked properly.** Frequency, Day and Time can
  only be changed when Advanced Settings is unlocked and **Run sync automatically**
  is on. _(#33)_
- **Setup uses your most recently used Monarch tab** when more than one is open,
  and your ProjectionLab API key is no longer printed to the extension's console
  log. _(Thanks @jaronrubenstein — #32)_
- **Setup polish:** steady column widths in the mapping table, styled dropdowns
  and hover tips, smooth open/close for each section, and popovers that always
  stay inside the window.

<strong>Fast Follow v1.2.1: quality-of-life improvements to account mapping</strong>
<br>

- **Drag and drop Monarch accounts** to reorder them in a row, or move them to another
  row or lane. A dashed placeholder shows where the account will land.
- **Pick several Monarch accounts at once.** Accounts you pick get a ✓ and stay in the
  list until you close it; click one again to remove it. Each category also has a
  **Select All**.
- **Asset-with-loan rows sort accounts by type:** the **Loan** side only takes loans,
  credit cards and other liabilities, and the **Asset value** side takes everything else.
- **Swap rows:** hover a row and use the ⇅ on the table's right edge to swap it with the
  row below. The order is saved and kept in backups.
- **Optional row titles:** hover the top of a row and click ✎ to label it (up to 250
  characters), e.g. "All my checking accounts". Titles are kept in backups.
- **A chosen ProjectionLab account stays put** until you clear it with ×, so a stray
  click can't change it.
- **Dropdowns fit the window:** they open upward near the bottom of the page, sit
  closer to their field, and the Monarch lists are wider so names don't wrap.
- **Tidier layout:** fields match the account chips' height, there's more room for
  Monarch accounts, the column headers show the Monarch and ProjectionLab logos, all
  hover tips share one style, and sections no longer jump on hover.

<strong>Fast Follow v1.2.2: clearer account syncing, easier support, and setup polish</strong>
<br>

- **Sync Accounts shows Monarch → ProjectionLab side by side.** Each source gets its own
  card with how many accounts are synced and when they last synced, laid out in the same
  left-to-right order as the mapping table below it. "Sync" is now the word used for this
  step everywhere in Setup.
- **You can see a sync happening and how it ended.** A progress bar runs while accounts
  sync, with short status lines ("Contacting Monarch…", "Fetching Monarch accounts…"), then
  a green ✓ or a red ✕ with a short, actionable error.
- **Failed syncs are impossible to miss.** If the latest Monarch or ProjectionLab account
  sync failed, that card says **Last sync failed** and notes which older accounts it's still
  using, the Sync Accounts step shows a red ✕, the **Ready to Sync** pill turns into a red
  **Account sync failed**, and the popup asks you to fix it in Setup before syncing
  balances. The error stays until a sync on that side succeeds, even after a reload.
- **Sync history:** hover the clock icon on either card to see its last 5 syncs, with
  the date and time and how many accounts synced, or the error if it failed.
- **Remove Split:** a red button in the split panel turns a split account back into a
  regular one. It stays on the row you opened the panel from, and its splits on other
  rows are removed.
- **Email support built in:** an ✉️ button sits next to the GitHub button in the popup,
  and replaces the **?** in the top right of Setup, so you can email
  [chrysalis@tylerclass.net](mailto:chrysalis@tylerclass.net?subject=Chrysalis%20Feedback)
  in one click.
- **Setup polish:** click anywhere on a section's header to open or close it (the whole
  card when it's closed), **Save Key** and **Clear API Key** sit beside the API key field,
  the mapping table's column headers and logos are larger, and each open section has a
  divider under its header that fades in and out with the drawer.
- The extension's full name is now **Chrysalis: Monarch to ProjectionLab Sync**.

</details>

<details>
<summary><strong>Previous release — v1.1.0</strong></summary>

<br>

A total visual refresh: a top-to-bottom redesign of Chrysalis's interface and a new
logo, with no changes to core functionality.

</details>

<details>
<summary><strong>Previous release — v1.0.6</strong></summary>

<br>

**v1.0.6** focused on compatibility and reliability:

- **Works on Chromium browsers beyond Chrome** (Dia, Arc, Brave, Edge, Opera, Vivaldi)
  — the **Setup** button now opens reliably everywhere.
- **Fixed Monarch "Failed to fetch."** Auth now uses the Monarch tab's CSRF token (a
  `MAIN`-world script) with **no new browser permissions**. _(#13, #17, #18, #19, #21)_
- **ProjectionLab Early Access is a manual opt-in** toggle in Setup, rather than being
  chosen automatically. _(#14)_
- **Account-mapping storage** is chunked so larger setups don't hit Chrome's
  `storage.sync` per-item limit. _(Thanks @billda — #10)_
- **Coinbase balances** that report a zero `currentBalance` now sync the displayed
  value. _(Thanks @billda — #12)_
- **In-app announcement banner** added to the popup.

_Credits: CSRF auth fix by @seanius (#22), `MAIN`-world approach suggested by
@incorvia; storage & Coinbase fixes by @billda._

</details>

---

## 🤔 Why Chrysalis?

ProjectionLab is a powerful financial planning tool, but it need an accurate starting point for projections. Monarch Money knows exactly what your accounts are worth. Chrysalis serves as the bridge between the two, so your plan stays grounded in your actual balances without manual data entry.

There are a couple of workarounds floating around the internet, but they had various issues and I wanted a full-service product experience... so I built it. My goal with Chrysalis is to make a full-featured, polished integration between Monarch and ProjectionLab.

---

## ✅ Requirements

- Google Chrome or a Chromium browser (I like Dia)
- A [Monarch Money](https://monarchmoney.com) account
- A [ProjectionLab](https://projectionlab.com) account with Plugins enabled
- Your accounts must already exist in ProjectionLab (Chrysalis updates ProjectionLab balances; it cannot create accounts)

---

## 📦 Installation

Chrysalis is [available on the Google Chrome Web Store](https://chromewebstore.google.com/detail/chrysalis/jjlpglgnadfdnfflgnpgcamfeacbhood). Just click "Add to Chrome" to get started.

The Chrysalis icon will appear in your Chrome toolbar. Pin it for easy access.

### Load from source (Load unpacked)

To run Chrysalis from this repo instead of the Web Store version, build it with the packaging script. You need [Node.js](https://nodejs.org) 18 or newer.

```
git clone https://github.com/tyler-class/Chrysalis.git
cd Chrysalis
./scripts/package.sh
```

The script runs the tests, copies only the files the extension uses into `dist/chrysalis-<version>/`, and checks them. Then:

1. Open `chrome://extensions` and turn on **Developer mode** (top right).
2. Click **Load unpacked** and pick the `dist/chrysalis-<version>/` folder.
3. Pin the Chrysalis icon and follow [Setup](#%EF%B8%8F-setup).

To update, pull the latest code, run `./scripts/package.sh` again, and click the reload icon on the Chrysalis card in `chrome://extensions`.

An unpacked copy is a separate extension from the Web Store one. It doesn't update itself and doesn't share settings, so use [Back up or restore mappings](#back-up-or-restore-mappings) to move your mappings over. Run only one of the two at a time.

---

## ⚙️ Setup

Setup takes about two minutes and only needs to be done once. Before you ever configure your settings, the popup will indicate that setup is required.

<kbd><img src="screenshots/popup-setup-reqd.png" width="400"></kbd>

Click the Chrysalis icon and then click **Setup ↗** in the top-right corner of the popup to open the setup page.

<kbd><img src="screenshots/full-setup-not-configured.png" width="600"></kbd>

### Step 1 — Set up ProjectionLab

Chrysalis uses ProjectionLab's official Plugin API to update your account balances. You need to enable this and generate a key:

1. Log into [ProjectionLab](https://app.projectionlab.com)
2. Go to **Account Settings** (top-right menu) → **Plugins**
3. Toggle **Enable Plugins** on
4. Copy the value shown in the **Plugin API Key** field

Paste it into the **ProjectionLab API Key** field in Chrysalis and click **Save Key**.

**ProjectionLab Early Access (optional):** Most people should skip this — by default Chrysalis uses the standard `app.projectionlab.com`. If your ProjectionLab account is enrolled in the Early Access program (`ea.projectionlab.com`), flip on the **Opt in to ProjectionLab Early Access** toggle (below the Save/Clear buttons) so account loading and balance syncs use the Early Access endpoint instead. If ProjectionLab sends you to `ea.projectionlab.com` when you sign in, your account is on Early Access and you need this on.

### Step 2 — Sync your accounts

Before you can map anything, Chrysalis needs to fetch your account lists from both services.

1. Make sure you're signed in to Monarch Money (`app.monarch.com`)
2. On the **Monarch** card, click **Sync accounts**. If Monarch isn't open, Chrysalis opens it in a new tab. A green ✓ shows when it's done
3. Make sure you're signed in to ProjectionLab (`app.projectionlab.com`, or `ea.projectionlab.com` if you enabled Early Access in Step 1)
4. On the **ProjectionLab** card, click **Sync accounts**. If ProjectionLab isn't open, Chrysalis opens it in a new tab. A green ✓ shows when it's done
5. Anytime you add/remove/rename accounts in either tool, come back to Setup and click **Sync accounts** on that card again. Your mappings are keyed by ID and will be preserved even if you change the name of an account.

### Step 3 — Map your accounts

This is where you tell Chrysalis which Monarch account corresponds to which ProjectionLab account.

Each row represents one **ProjectionLab account** (the destination). On the left side, you select one or more **Monarch accounts** to map to it.

**One-to-one mapping** (most common): select one Monarch account on the left, one ProjectionLab account on the right.

<kbd><img src="screenshots/mapping-simple.png" width="600"></kbd>

**Many-to-one mapping**: if you have multiple Monarch accounts that should roll up into a single ProjectionLab account — for example, two checking accounts that map to one "cash" entry — select all of them on the left. Chrysalis will sum their balances before syncing.

<kbd><img src="screenshots/mapping-many-to-one.png" width="600"></kbd>

To add a mapping:

1. Use the **+ Add Monarch Account** dropdown to select a Monarch account — it will appear as a chip
2. Add more Monarch accounts to the same row if needed
3. Select the corresponding ProjectionLab account on the right
4. Click **+ add PL account mapping** to add another row for a different PL account

Mappings are saved automatically. When a row is completed, a green checkbox appears on the right indicating it has been saved. When all ProjectionLab accounts have been mapped, a green success message appears at the bottom of the section and the "Add ProjectionLab account mapping" button is hidden.

You are not required to map every account, only map the ones you want Chrysalis to sync.

When your setup is complete, you'll see green visual feedback indicating each section is done, as below:

<kbd><img src="screenshots/setup-configured.png" width="600"></kbd>

**Special mapping for assets**: Monarch and ProjectionLab work differently in terms of how the data is structured for various types of assets (real estate, cars, motorcycles, jewelry, precious metals, etc.). Monarch stores an asset's value and a loan against that asset as *2 separate accounts*, while ProjectionLab has both the value of an asset and a loan against an asset in *1 account*. Don't fret, the mapping of this kind of asset is **fully supported**. (This section is for ProjectionLab's current API. With the new API, see [Assets and loans with ProjectionLab's new API](#assets-and-loans-with-projectionlabs-new-api).)

When you select a ProjectionLab account that is one of these asset types, the row switches to a 2-lane layout that supports both the Asset and the Loan amount for that ProjectionLab account. On the Monarch side, you choose the Asset and Loan accounts individually. When synced to ProjectionLab, the Asset and Loan amounts from the 2 separate Monarch accounts are automatically merged into the 1 ProjectionLab account in the correct target fields.


### Assets and loans with ProjectionLab's new API

With ProjectionLab's new plugin API (on Early Access now, and on Production soon), a loan is its own ProjectionLab account, separate from the asset it's secured by. So there's no 2-lane row: map the asset's value and its loan as two normal rows.

- **Asset row:** the Monarch asset account (e.g. your home's value) → the ProjectionLab real asset.
- **Loan row:** the Monarch loan account (e.g. your mortgage) → the ProjectionLab loan. In the ProjectionLab list, loans are under **Debts** and show "Secured by …" with the asset they belong to.

<kbd><img src="screenshots/mapping-asset-and-loan-rows.png" width="600" alt="Two mapping rows: 42 Maple St to the ProjectionLab asset Home, and Rocket Mortgage to the ProjectionLab loan Mortgage"></kbd>

If you had 2-lane rows before switching to the new API, Chrysalis splits each one into these two rows the first time you click **Sync Now** or sync ProjectionLab accounts in Setup, and fills in the loan when it can find exactly one ProjectionLab loan secured by that asset. Any loan it can't match gets a row titled "Loan for …": pick its ProjectionLab loan account there. A notice in Map Accounts lists what moved and lets you download your previous mappings.

### Splitting an account

Any Monarch account under the **Cash** heading (checking, savings, money market…) or the **Investments** heading (brokerage, 401(k), IRA, Roth, HSA, 529…) can be split by percentage across multiple ProjectionLab **Savings** or **Investments** account types. Common reasons:

- A 401(k) holds pre-tax, Roth and after-tax money in one Monarch account, but you want each in its own ProjectionLab account so withdrawals and taxes are modeled correctly.
- One savings account holds money for several goals (e.g. an emergency fund and a house down payment) that you prefer to track as separate ProjectionLab accounts.

1. Map the account to one ProjectionLab Savings or Investments account as usual. Cash and Investment account chips show a **split icon**.

   <kbd><img src="screenshots/split-chip-split-icon.png" width="600" alt="A Monarch checking account mapped to one ProjectionLab account, with the split icon on its chip"></kbd>

2. Click the **split icon** on its chip. The split panel opens, with the whole balance (100%) in this row to start.

   <kbd><img src="screenshots/split-panel-new.png" width="600" alt="The split panel just opened: one split at 100% ($7,500), fully allocated"></kbd>

3. Under **Add a split to…**, pick another ProjectionLab account. If that account already has a row, the split is added to that row; otherwise a new row is created for it. The panel shows each split's dollar amount and anything still unallocated. The totals of all split entries for a Monarch account must be exactly 100%.

   <kbd><img src="screenshots/split-panel-under-100.png" width="600" alt="Split panel with two splits at 75% and 15%, showing 10% ($750) unallocated"></kbd>

4. Enter each split's percentage. A newly added split starts with whatever is unallocated so far. When the splits add up to 100%, the panel shows **Fully allocated** in green.

   <kbd><img src="screenshots/split-panel-fully-allocated.png" width="600" alt="Split panel with two splits at 75% and 25%, fully allocated"></kbd>

   Thinking in dollars? Click the **calculator icon** next to a split, type the dollar amount, and Chrysalis works out the percentage from the account's current Monarch balance (keep a Monarch tab open). **Use this percent** puts it in the split.

   <kbd><img src="screenshots/split-calculator.png" width="400" alt="Split calculator: $1,250 of a $7,500 balance is 16.67%"></kbd>

5. Optionally write a **Note** (up to 500 characters) to remind yourself where the percentages came from, documenting your thought process so you can easily remember what you did later.

How the rules work:

- **Each ProjectionLab account has one row**, and a row can still sum several Monarch accounts. A row can mix whole accounts and splits (for example, 10% of a 401(k) plus a whole Roth IRA into one "Roth" account).
- **Each Monarch account's splits must add up to 100% across all rows.** Percentages inside one row are never added to each other: a row with 15% of one 401(k) and 20% of another is fine because they are from different Monarch accounts. The total must be 100% per each Monarch account being split.
- **Not at 100%? Nothing syncs.** If any split account totals more or less than 100%, Setup shows a warning and hides the **Ready to Sync** pill, the popup shows **Incomplete split percentages** instead of **Sync Now**. Fix the split and syncing resumes. Under 100%, Setup also shows the dollars that wouldn't sync anywhere; over 100%, the account turns red.

  <kbd><img src="screenshots/split-rows-under-100.png" width="600" alt="Two rows sharing one checking account at 50% and 40%, each warning that it is 90% allocated"></kbd>
- **A 0% split never syncs**, so it can't inadvertently overwrite a ProjectionLab balance to $0.
- **Rounding:** splits are rounded to the cent so they always add back up to the exact Monarch balance.
- **To stop splitting,** remove the splits with ×, then remove the last chip and add the account back without a split.
- Each row shows an **Estimated sync $X** preview based on the balances from your last account refresh.

Split percentages do not update themselves. You will need to periodically review your split percentages and update them according to your purposes. For example, as the Roth vs. traditional portions of a retirement account drift over time, you may need to adjust the split percentages to keep the right balance distribution in your target ProjectionLab accounts.

### Sync Accounts

Once setup is complete, syncing takes two open tabs and one click:

1. Have **Monarch** (`app.monarch.com`) open in a tab and be signed in
2. Have **ProjectionLab** open in a tab and be signed in (`app.projectionlab.com`, or `ea.projectionlab.com` if you turned on Early Access in Step 1)
3. Click the Chrysalis icon in your toolbar, then click **Sync Now**

The popup checks both for you. Each one has a dot that stays gray until that site is open and signed in, then turns green. If one isn't ready, a small button next to it opens that site (or jumps to its tab). **Sync Now** turns on once both dots are green. You can open the popup from any tab.

Chrysalis reads balances through your Monarch tab and writes them through your ProjectionLab tab, so both need to be open. This is intentional: it reuses the sessions you're already signed into instead of storing any credentials.

After you have at least 1 sync in the cache, the popup will also include details about the past syncs. An expandable gray section appears showing you the most recent sync job that occurred. You also have links out to each sync in memory in the table below. Clicking **View History** opens the Sync History page, while clicking a row in the table opens that specific record.

<kbd><img src="screenshots/popup-ready-to-sync-subsequent.png" width="400"></kbd>

---

## 🔬 How it works

### Authentication

Chrysalis never sees or stores your Monarch or ProjectionLab username or password.

**Monarch** is authenticated by reusing the session you're already logged into. When you sync, Chrysalis reads the CSRF token that Monarch's web app keeps in the page — via a `MAIN`-world script injected into your open Monarch tab — and sends it together with your browser's existing Monarch session cookies on the API request. Because it rides on your existing session, there are no credentials to store and **no extra browser permissions** are required (notably, the `cookies` permission is *not* used). This is also why syncing only works while a Monarch tab is open.

**ProjectionLab** is authenticated with the Plugin API key you saved in Step 1, through the Plugin API on your open, signed-in ProjectionLab tab (`app.projectionlab.com` by default, or `ea.projectionlab.com` if you opted into Early Access). Before you sync, the popup checks that the Plugin API is available on that tab and that it accepts your key.

### Fetching balances

Once authenticated, Chrysalis makes a GraphQL request directly to Monarch's API — the same endpoint the Monarch web app uses — and retrieves the current balance for each of your mapped accounts.

### Updating ProjectionLab

Chrysalis calls ProjectionLab's official Plugin API for each mapped account, sending the current balance. If you have multiple Monarch accounts mapped to one ProjectionLab account, Chrysalis sums the balances first, then makes a single API call with the total.

### What stays on your machine

*Everything.* Your API key is stored in Chrome's extension storage. Your account mappings are stored there too, and sync across your Chrome profiles if you're signed into Chrome. No data is sent to any server other than Monarch and ProjectionLab's own APIs.

---

## ✨ Other features

### Sync results

After each sync, the popup shows a per-account breakdown:

- ✓ Each successfully updated account, with the balance that was written and the Monarch source(s) it came from
- ✗ Any accounts that failed, with the specific error
- ⚠ A warning if some (but not all) source accounts in a many-to-one mapping couldn't be found — Chrysalis will still sync using the accounts it could find

The result list stays visible until you run the next sync, so you can close and reopen the popup without losing the last run's details. The most recent sync section collapses after 5 seconds, but you can always re-expand it as you like.

<kbd><img src="screenshots/popup-just-synced.png" width="400"></kbd>

### Sync history

Click **View History** on the setup page, or the same link in the extension popup when you are on a Monarch tab. The Sync History keeps a log of recent syncs with timestamps and outcomes including the Monarch accounts synced to which ProjectionLab target accounts, the amount that was synced (positive or negative), and a status of that account's sync job. Useful for confirming a sync ran correctly or diagnosing a pattern of failures. The most recent Sync History shows up under a collapsed gray section on the popup after you have run at least 1 sync.

<kbd><img src="screenshots/sync-history-main.png" width="600"></kbd>

<kbd><img src="screenshots/sync-history-run-record.png" width="600"></kbd>

For rows that sum several accounts or use splits, each run record lists every source with its percentage, the Monarch balance it came from, the amount it contributed and any rounding. A **Split settings at sync time** section records every split as it was when the sync ran, so older runs still make sense after you change a split.

### Partial sync behavior

If one of your mapped accounts is deleted or hidden in Monarch after you set up a mapping, Chrysalis will:

- Skip that account with an error rather than writing a wrong balance
- Still sync all other accounts that resolved correctly
- Report partial success so you know something needs attention

---

## 🛠️ Advanced

The **Advanced** section lives at the bottom of the setup page. It's collapsed by default and intended for diagnostics and data management. You won't need it during normal use.

<kbd><img src="screenshots/setup-advanced.png" width="700"></kbd>

### Lock / Unlock Advanced Settings

To help ensure people don't accidentally take an irreversible action on their Chrysalis instance, the Advanced section is locked. Click "Unlock Advanced Settings" to enable the section, and it can be re-locked when you're done.

### Show sync debug details

This checkbox will inject more detailed, technical debug details in 2 places: (1) on the extension popup after a sync job has run, and (2) at the bottom of any sync record under Sync History. If something is wonky, this is a good place to start.

### Sync history retention

If you want to automatically clear out your sync history data based on their age, you can use this as a TTL (time-to-live) setting. Enter the number of days that is the acceptable age of sync history records. When they have passed this age, they will be automatically deleted when the next sync job runs. If you leave this blank, records will be retained forever (or, until you manually delete them - see below).

### Reset / Clear Data

#### "Reset Everything"

This button does just that. It clears your API key, account mappings, and cache all in 1 click. This is effectively a full reset.

#### "Clear cache"

This button clears your cache, including sync history and account lists. Your account mappings and API key are retained.

#### "Clear mappings"

This button only clears your account mappings, but keeps your API key and cother cached data in place.

### Back up or restore mappings

This section has 2 buttons: one to download your current mappings as a JSON file, and another to upload mappings. This is useful if you need to migrate your Chrysalis settings from one computer to another. Or, if you are someone who clears your cache a lot for software development purposes or what have you, then you might want to keep your account mappings saved to your local machine to re-upload when you're ready to sync again. The upload takes <1 second, and replaces any pre-existing mappings that may be there.

Backups include your splits and their notes. Files downloaded from older versions of Chrysalis still upload. Older versions of Chrysalis can't read a backup made by v1.2.0 or later, and refuse it rather than loading part of it. On upload, Chrysalis rejects files with invalid percentages or a ProjectionLab account mapped twice, and lists any splits that don't add up to 100% so you can fix them.

---

## 🚑 Troubleshooting

**"Failed to fetch" or Monarch accounts won't load**

Make sure you're logged into Monarch Money and that the Monarch tab is open when you sync (Chrysalis reads its auth from that tab). The popup's Monarch dot turns green once it can reach your signed-in session. Try refreshing the Monarch page and syncing again. If you're still having issues, go to the Advanced section under Setup and click the "Run Monarch diagnosis" button. It will generate some text that should help you solve the issue.

**"ProjectionLab plugin API not found"**

Plugins are not enabled in your ProjectionLab account. Go to Account Settings → Plugins and toggle them on. If ProjectionLab still won't connect after your API key is enabled and entered in Setup, then go to the Advanced section under setup and click the "Run ProjectionLab diagnosis" button. It will generate some text that should help you solve the issue.

**ProjectionLab dot stays gray when ProjectionLab is open**

If your ProjectionLab tab is on `ea.projectionlab.com`, turn on **Opt in to ProjectionLab Early Access** in Setup → Step 1. Without it, Chrysalis only looks for `app.projectionlab.com` tabs.

**Balances look wrong after sync**

Check the sync result detail in the popup — if a many-to-one mapping is partially resolving (some source accounts missing), the balance shown will be lower than expected. Update your mappings to reflect your current Monarch accounts.

**Still stuck, or something looks like a bug? [Open an Issue](https://github.com/tyler-class/Chrysalis/issues) on the GitHub repo.**

---

## ⚠️ Known limitations

- Chrysalis requires both a Monarch tab and a ProjectionLab tab to be open (and signed in) when syncing. This is a trade-off for not needing to store your credentials. For the same reason there's no scheduled or background sync.
- ProjectionLab accounts must already exist. Chrysalis cannot create new accounts, only update balances on existing ones. This is a limitation of the ProjectionLab API which does not expose any "create account" method.
- This uses Monarch's internal GraphQL API, which is unofficial and unversioned. It could change without notice. See [Contributing](#contributing) for how to report or fix breakage.

---

## 🤝 Contributing

Contributions are welcome, especially fixes when Monarch or ProjectionLab change their APIs.

**When Monarch breaks auth or account fetching**, the relevant file is `content-scripts/monarch.js`. Auth relies on the CSRF token read from the logged-in Monarch tab (a `MAIN`-world script) plus the existing session cookies; the auth and request-building logic is at the top of that file.

**When ProjectionLab's Plugin API changes**, the relevant call is in `background/service-worker.js`.

**Mapping rules, split math and backup files** live in `shared/mapping-model.js`, which the service worker, setup page and popup all share. Its tests run with Node's built-in test runner, no install needed:

```
node --test tests/*.test.js
```

To build and load your changes, see [Load from source](#load-from-source-load-unpacked).

When you [open an Issue](https://github.com/tyler-class/Chrysalis/issues), please include:

- What error you saw (exact text)
- Whether the Monarch web app itself was working normally at the time
- Your Chrome version

---

## ⚖️ Disclaimer

Chrysalis is an independent project and is not affiliated with, endorsed by, or supported by Monarch Money or ProjectionLab. It uses unofficial APIs that may change at any time. Use it at your own risk, and always keep a backup of your ProjectionLab data (Account Settings → Export Data) before syncing.

---

## 📄 License

MIT
