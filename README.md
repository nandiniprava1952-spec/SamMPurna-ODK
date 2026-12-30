### Rev 200
- **Cloud save / load messages:** ANC and HBNC now have separate status lines, each starting with the module name.
- The version label now reads Rev 200 and the update id (`APP_BUILD`) was renewed.

### Rev 199
- **Upload summary and choice before saving to the cloud (ANC and HBNC):** when records from a loaded CSV / Excel file are about to be saved (automatically after loading, or with **Save records to cloud**), a window first shows how many records are on screen, how many can be saved and in how many districts, how many will be skipped (no recognisable district, or outside your district / block), and the date range. It then asks how the records join the cloud: **Add new records only** (records already in the cloud are left as they are; the default and the safest for ODK exports) or **Add new and update existing** (same id replaced by the file's version). **Cancel** saves nothing; the records stay on screen. The final message also says how many were already in the cloud and left unchanged. The automatic upload of offline New Entry records and facility logins are not asked.
- The version label now reads Rev 199 and the update id (`APP_BUILD`) was renewed.

### Rev 198
- **ANC, Matrix, Women with Missed Weekly Visits and Number of Weekly Visits Missed:** now include women with no visit in the selected period. The summary cards and record lists do not include them.
- The version label now reads Rev 198 and the update id (`APP_BUILD`) was renewed.

### Rev 197
- **ANC, missed weekly visits (Matrix columns, summary cards and their record lists):** only weeks ending within the selected Year / Month / date range are counted.
- The version label now reads Rev 197 and the update id (`APP_BUILD`) was renewed.

### Rev 196
- **ANC, Matrix, Repeat Visits after/from 28 weeks+ PW:** now counted only within the selected period and filters, so in each row Total 28 weeks+ Visits minus Total Women Covered (28 weeks+) equals the repeat visits.
- The version label now reads Rev 196 and the update id (`APP_BUILD`) was renewed.

### Rev 195
- **ANC, Matrix:** **Missed Scheduled Repeat Visits** is renamed **Women with Missed Weekly Visits** (the summary card too), and **Missed Visits** is renamed **Number of Weekly Visits Missed**. Calculations are unchanged.
- The version label now reads Rev 195 and the update id (`APP_BUILD`) was renewed.

### Rev 194
- **ANC, District / Block / Facility Matrix:** new columns **Total Women Covered (28 weeks+ Visits)**, **Total Women Covered (Repeat Visits 28 weeks+)** and **Missed Visits** (number of missed weekly visits; the column before it counts women).
- The version label now reads Rev 194 and the update id (`APP_BUILD`) was renewed.

### Rev 178
- **ANC:** **Anemia (classified)** moved from the District / Block / Facility Matrix to the District / Block Review.
- **ANC, District / Block Review:** new column **Anemia after 32 weeks (visits)**: visits at 32 weeks or more with an anemia classification; the % is out of all visits at 32 weeks or more.
- The version label now reads Rev 178 and the update id (`APP_BUILD`) was renewed.

### Rev 177
- **ANC, District / Block / Facility Matrix:** the **Repeat Visits** and **Danger Signs** columns are removed. **Expected Delivery Per Month(RCH)** is added before Expected PW per month.
- **ANC, District / Block Review:** the **Expected Delivery Per Month(RCH)** column is moved to the Matrix.
- The version label now reads Rev 177 and the update id (`APP_BUILD`) was renewed.

### Rev 176
- **ANC, Repeat Visits after/from 28 weeks+ PW:** counting now starts at 28 weeks. A woman's first visit at or after 28 weeks is no longer a repeat, even if she had earlier visits. The general **Repeat Visits** column and cards are unchanged.
- The version label now reads Rev 176 and the update id (`APP_BUILD`) was renewed.

### Rev 175
- **ANC, District / Block table:** column **Repeat Visits of 28 weeks+ PW** is renamed **Repeat Visits after/from 28 weeks+ PW**. The calculation is unchanged.
- The version label now reads Rev 175 and the update id (`APP_BUILD`) was renewed.

### Rev 173
- **Load latest no longer waits for a sync's file swap:** if the saved files of one district / block were replaced by a sync while the list was being read, the app now fetches the current entry for just that scope and reads the new version at once, instead of failing and repeating the whole load after 20 s.
- When a scope really cannot be read, the "Trying again in 20 s" message now names it and gives the reason, so the damaged one can be found.

### Rev 172
- **Faster Load latest:** the app now downloads up to 3 saved parts per request (new `chunkbatch` action in `Code.gs`), so a State login makes about a third of the round trips. With the old `Code.gs` it falls back to one part per request automatically. The new `Code.gs` also remembers the data folder instead of searching Drive for it on every request.

### Rev 171
- **Treatment Tracker:** new **Print / PDF** button before **Sync with cloud** (ANC and HBNC). It works like **District Review**: it opens the tracker list exactly as filtered (the same rows as Download) in a full-screen report viewer with **Print / PDF**, **HTML** and **Close**; choose *Save as PDF* in the print window to get a PDF.

### Rev 170
- **0 records, any login:** the full tab bar (Home, Calendar, Records, Treatment Tracker, Print / Export, ＋ New Entry, Offline Records, Load New CSV / Excel) is now shown in HBNC and ANC even when the facility has no cloud records, so the facility can add an entry straight away. The duplicate New Entry / Offline Records buttons on the upload card are hidden again; the Language row and GPS box stay.

### Rev 169
- **Facility login with no records:** the **＋ New Entry**, **Offline Records** and language buttons on the upload card were hidden whenever the phone was online, so a facility with 0 cloud records (for example HBNC) had no way to add an entry. They are now always shown for facility logins (ANC and HBNC).

### Rev 168
- **Offline Records:** an entry that the cloud has confirmed (auto-save or **Save records to cloud**) now shows a green **☁ Saved to cloud** tag before its Edit button, in both ANC and HBNC. Editing the entry removes the tag until it is saved again. Entries are never removed automatically.

### Rev 167
- **Colour theme choice:** new **Theme** button (cover page, and in the header after login) with **Dark** (the original look), **Light (blue)** (white and blue, like the ODK Web New Entry form) and **Auto** (follows the phone / computer setting). The choice is remembered on the device and applies to the cover page, the dashboards and the New Entry form.

### Rev 166
- **Green buttons:** **Share app** (cover page and header) and **Send reminders** (Weekly / VHND / EDD calendar views in the ANC and HBNC modules) are now green so they stand out.
- The version label now reads Rev 166 and the update id (`APP_BUILD`) was renewed.

### Rev 165
- **ANC module, Filters:** *Visit date from* and *Visit date to* now come first, before District / Block / Facility / Village.
- The version label now reads Rev 165 and the update id (`APP_BUILD`) was renewed.

### Rev 164
- **Automatic refresh from the cloud:** while the dashboard is open, every 10 minutes (and when the tab comes back to the front) it checks the cloud's small manifest and, only if new records were saved (for example by the ODK auto-sync), loads the latest records just like **Load latest**. It does not run for facility logins or offline sessions, while another cloud action is running, or after a CSV / Excel file was loaded by hand into that module (nothing unsaved is replaced); a manual cloud load turns it on again.
- The version label now reads Rev 164 and the update id (`APP_BUILD`) was renewed.

### Rev 163
- **Share app (QR):** the popup now shares the **QR as an image** (primary button) through the phone's share sheet, so WhatsApp receives the QR picture with the link as its caption instead of only the link text. **Download QR image** saves the PNG; **Send link on WhatsApp** (text link only) and **Copy link** remain. `install.html` got the same image sharing.
- The version label now reads Rev 163 and the update id (`APP_BUILD`) was renewed.

### Rev 162
- **Share app (QR):** new **Share app (QR)** button on the cover page (under Install app) and a **▦ Share app** button in the header after login. It opens a popup with the app's QR code (works offline), plus **Share**, **Share on WhatsApp** and **Copy link**. `install.html` (a stand-alone install / share page) and the `share/` folder (QR PNG / SVG and A4 poster) were added, and `sw.js` now always loads them from the network.
- The version label now reads Rev 162 and the update id (`APP_BUILD`) was renewed so installed apps offer the update.

### Rev 161
- **ANC Calendar: Send reminders now also works in the VHND windows and EDD views** (State / district / block logins, as before; facility logins still do not see the button). In **VHND windows** the message lists the women whose VHND window ends on the selected date; in **EDD** it lists the women whose expected delivery date is that day. One message per service provider, with WhatsApp, SMS (when a mobile is in the data), Copy all, as in the Weekly view. VHND and EDD have no due / missed status, so the provider line shows the number of VHND windows or expected deliveries instead of "missed / due". The Home reminder banner is unchanged (weekly visits).
- The version label now reads Rev 161 and the update id (`APP_BUILD`) was renewed.

### Rev 160
- **ANC: the 4 home visits (EDD-30, -23, -16, -9 days) are removed; the weekly visits (28+ weeks, up to the EDD) replace them.** (1) The Records column "Sched. Visits (EDD-30, 7-day interval)" is now **Weekly Visits (28+ wks)**: weeks done, missed weeks and the open week. (2) **Missed Scheduled Repeat Visits (Beneficiaries)** keeps its name but now counts missed weekly visits (the same rule as before for the weekly series: a completed 7-day window from EDD-84 days up to the EDD without a visit). It is used in the Home / District cards, the District / Block matrix column, the records filter and the Excel download. The separate "Missed Weekly Visits - after 28 weeks" card is removed because it would show the same number twice. (3) **Calendar:** the "Scheduled visits" view is removed; **Weekly visits (28+ wks)** is now the first and default view, and Send reminders / the Home reminder banner use it.
- **ANC Calendar: new "VHND windows" view.** Counted from the LMP (EDD - 280 days when the LMP is blank): VHND 1 within 12 weeks (LMP to day 84), VHND 2 at 14-26 weeks (day 98-182), VHND 3 at 28-34 weeks (day 196-238), VHND 4 from 34 weeks to the EDD (day 238-280). Each beneficiary appears on the last day of each window ("due by"); the day list shows the window dates. Done / missed is not tracked for VHND, so there are no status chips and Send reminders is not offered in this view. CSV download works (anc_vhnd_windows_<date>.csv).
- The version label now reads Rev 160 and the update id (`APP_BUILD`) was renewed so installed apps offer the update.

### Rev 159
- **Calendar > Send reminders: new "Copy all" button (ANC and HBNC, logins that can send).** Copies every provider's message in one list, each block headed by its number, provider name and mobile (or "no mobile number"), ready to paste into a broadcast tool. The per-provider **Copy** button is removed (use Copy all); the per-provider WhatsApp and SMS buttons are unchanged.

### Rev 157
- **Calendar (ANC and HBNC): "Send reminders" for State / district / block logins.** On a calendar date, press **Send reminders** to get one message per service provider listing that provider's pending (due or missed) visits for the date, with **WhatsApp**, **SMS** (when the data has the provider's mobile, i.e. HBNC) and **Copy** buttons. The message opens on the sender's phone and is sent by the sender; nothing is sent automatically. ANC data has no provider mobile, so WhatsApp opens its contact chooser. Facility logins do not see the button.
- **In-app visit reminder on Home for district / block / facility logins:** a banner with the visits missed in the last 14 days and due in the next 7 days, with an Open calendar button; Dismiss hides it for the day. Not shown for State login (large data).
- The calendar search box now keeps focus while typing. The version label reads Rev 157 and the update id was renewed.

### Rev 156
- **ANC: Calendar tab rebuilt in the same pattern as the HBNC calendar.** Month grid with a count per date (red = missed, amber = due, green = done), status chips (All / Due / Missed / Done), its own District / Block / Facility selects, click a date to list the beneficiaries (name, age, husband, address, mobile, visit due, status, last visit, worker) with search and **Download CSV**. Three views: **Scheduled visits** (the 4 ANC home visits at EDD-30, -23, -16, -9 days; a visit within +/-3 days counts), **Weekly visits (28+ wks)** (one visit per 7-day window from EDD-84 days to the EDD, shown on the day the window opens) and **EDD**. Windows that ended before the first recorded visit are not counted; the weekly view falls back to LMP + 280 days when the EDD is blank. The earlier EDD / missed-weekly calendar and its two KPI boxes are replaced; the Home cards are unchanged.
- The version label now reads Rev 156 and the update id (`APP_BUILD`) was renewed so installed apps offer the update.

### Rev 155
- **HBNC + New Entry:** removed the **RCH / ABHA ID** and **Child UID** fields from the form. (When you start a repeat visit through "Existing beneficiary? Search to pre-fill", or edit a record, the earlier visit's IDs are still carried silently so the child stays linked.)
- **HBNC + New Entry:** new field **SNCU / NBSU / NICU discharge date** (Birth details). It appears only when *Discharged from newborn care facility* is **Yes**, and is then required (not in the future, not before the delivery date). It is saved as `date_discharge_newborn_input`, which the SNCU discharge schedule already reads.

### Rev 154
- **SNCU-discharged babies: the visit schedule counts from the DATE OF DISCHARGE (Day 0, 3, 7, 14, 21, 28, 42), not from the date of birth.** Applies to the Calendar tab (Day 0 = the discharge-day visit is shown for these babies) and to "Missed Scheduled Repeat Visits" (Day 0 is still not counted as a missed repeat visit, as before). A baby is SNCU-discharged when the visit has the SNCU discharge answer yes (`class_discharge_sncu` / `discharge_sncu_input` / `discharge_sncu_reg`); the discharge date comes from `class_date_discharge_newborn`, `date_discharge_newborn_input` or `date_discharge_newborn_reg` (ignored when it is before the date of birth or more than 100 days after it - then the date of birth is used). The calendar list shows "Born ... - SNCU discharge ..." and the CSV has an SNCU discharge date column.
- The version label now reads Rev 154.

### Rev 153
- **HBNC: "Missed Scheduled Repeat Visits" (and 3+ consecutive missed) fixed for the newer ODK form.** (1) The date of birth is now also read from `child_dob_input` and `class_child_dob` (the older code read only `delivery_date`, `date_of_birth`, `child_dob`, `child_dob_reg`, which exist on about 8% of the visits of the 26 Nov export, so most beneficiaries had no schedule at all). This also fills the DOD column / filter for those visits. (2) A schedule point (Day 3, 7, 14, 21, 28, 42 + 2 days) counts as done when its visit number was logged OR any visit of the beneficiary falls in its window, because the newer form has no visit-number column. (3) Beneficiaries with a recorded newborn death are no longer counted as missing visits. (4) The Day 3-42 schedule is applied to newborns only: a child whose first logged visit is after day 42 (+ 2 grace days) is an HBYC child and is not counted. Same rules as the Calendar tab, which also leaves those children out.
- The version label now reads Rev 153.

### Rev 152
- **HBNC: new "Calendar" tab next to Home - scheduled visit calendar.** Month grid with the number of scheduled HBNC visits per date (red = missed, amber = due, green = done). Click a date to list the beneficiaries: child, mother / father, address (village or ward, facility, block, district), mobile, visit due (Visit 2-7 = Day 3 / 7 / 14 / 21 / 28 / 42), date of birth, status, last visit and ASHA / provider with mobile. Status chips (All / Due / Missed / Done), district / block / facility filters, a search box and a CSV download for the selected date. It follows the login (district / block / facility logins see only their own beneficiaries).
- The calendar reads the date of birth from both ODK form versions (`delivery_date`, `child_dob_input`, `class_child_dob`, `child_dob_reg`). The other KPIs are unchanged. Note: in the newer export most visits carry the date of birth in `child_dob_input` / `class_child_dob`, which the older KPI code (`delivery_date`, `child_dob`, `child_dob_reg`) does not read.
- A schedule point counts as Done when its visit number was logged or any visit falls in its window (day .. day + 2), so it also works when the form has no visit-number column.
- The version label now reads Rev 152.

# SAMMPurNA – MNC Dashboards (ANC · HBNC/HBYC/PNC)

Single-file, offline-capable dashboard for Odisha NHM (Rev 93).

- Live site: https://nandiniprava1952-spec.github.io/SAMMPurNA/
- Works offline after first load; "＋ New Entry" saves on the device.
- Form language: English / ଓଡ଼ିଆ / both (selector in the form).
- Existing beneficiary search under "＋ New Entry" (ANC and HBNC): find earlier visits by name, village or mobile and pre-fill the form. Works offline.

## What's new in Rev 93
### Near EDD now means "EDD in the current month"
- **ANC module: "Near EDD" counts beneficiaries whose EDD falls in the current calendar month (1st to the last day, 30 or 31 / 28 or 29 days), not "today to +30 days".** Changed in the Home KPI card, the District Review table and the Summary Report (PDF / Word / Excel), the EDD-ratio metric, and the records filter ("Due this month", replaces "Due in next 30 days"; "Due in next 7 / 14 days" and "Overdue" are unchanged). The Summary Report header now prints "Near EDD window: 1-30 Nov 2026 (current month)". The month is taken from the date the dashboard or report is opened; it does not change with the Visit Date filters. EDDs earlier in the same month are included.

### Rev 151
- **ANC: new Calendar tab (next to Home).** Month calendar showing the two Home cards by date: **Near EDD** (amber, shown on each woman's EDD) and **Missed weekly visits - after 28 weeks** (red, shown on the last day of each 7-day week, from EDD-84 days up to the EDD, in which no visit was recorded once that week has fully passed). Tap a date to list the beneficiaries: name, husband, mobile (tap to call), village and facility, EDD or the missed week, last visit date and number of visits. The two figures at the top are the same numbers as the Home cards. It uses the same filters as the Home cards (District / Block / Facility are changed on the Home tab) and works for district, block and facility logins. Both types can be switched off with the tick boxes above the calendar.
- The version label now reads Rev 151 and the build id (update check) is renewed.

### Rev 150
- **Update prompt no longer repeats.** The "Update available / Downloading update" card used to decide that a new version exists by comparing the server's ETag header of index.html with the one saved when the last update was downloaded. If the server gives a different ETag for the check than for the download, the app keeps finding a "new" version after every update. The check now compares a build id: every index.html carries an id in `var APP_BUILD` and the same id in a `<!--build:xxxxxxxxxxxx-->` tag at the very end of the file; the app reads the server's id from the last 400 bytes of index.html (a small Range request) and only offers an update when it differs from its own. The old ETag check remains only as a fallback when the server does not support Range requests. After an update the app also waits 10 minutes before checking again.
- **Release note:** the id is a short hash of the file, written in two places (`APP_BUILD` and the end tag). Any new build must get a new id, otherwise phones will think they are already up to date. Builds made by Claude are stamped automatically; if index.html is edited by hand, change both places to the same new 12-character value.
- The version label now reads Rev 150.

### Rev 149
- **+ New Entry form in offline use ("Use offline (no cloud)") now matches the facility login:** field label "Service provider name" and no Visit number field (a known visit number is still saved). District and block logins do not have the + New Entry form.
- The version label now reads Rev 149.

### Rev 148
- **+ New Entry form, facility login (HBNC and ANC):** the "Health worker (ASHA) name" / "Health worker name" field is now labelled "Service provider name" (with Odia text), and the "Visit number" field is no longer shown. A visit number is still saved when it is already known (next number worked out from the person's earlier visits when they are picked from the search, or the number of an entry being edited); otherwise it is left blank and the dashboard works out the visit number from the visit dates. District and other logins are unchanged.
- The version label now reads Rev 148.

### Rev 147
- **Cloud save no longer strips columns from older records.** When records were saved, only the columns of the file currently loaded were kept - for every row, including older cloud records merged in. After a newer CSV (about 900 columns) was saved on top of older records (from the older form, about 1,300 columns, 435 of them not in the newer file), the older records lost columns such as `user_name`, `user_designation`, `user_mobile` and many clinical fields. Those visits then showed no worker and "Not recorded" under Visits by Designation (for example 26 of 44 visits at Badkutru SC-HSC). Saving now keeps every data column a record has; only internal fields (starting with `__`) are left out.
- **Repair for records already saved:** load the full older export (Load New CSV / Excel) and click "Save records to cloud" once. A record in the file replaces the cloud record with the same ID, so the missing columns come back.
- The version label now reads Rev 147.

### Rev 146
- **Source file label for facility logins.** A facility login loads its own saved records, so no district or block snapshot set the "saved" time and the label showed "Cloud (saved 01/01/1970, 05:30:00)". The label now uses the latest saved time in the cloud list, or just "Cloud" when there is none.
- The version label now reads Rev 146.

### Rev 145
- **HBNC: worker name and designation.** The newer ODK form stores the health worker as `provider_name` / `provider_mobile`; the dashboard only read the older `user_name`, so the worker name was blank for new visits and could not be linked to older visits. Both are now read. A blank designation is filled from the same worker's other visits (shown as "inferred") when those visits all show ONE designation; the worker is recognised by name + district + block + facility, else by mobile number, else by name + district + block.
- **"Code 2" card:** a designation code that is not in the list (1 Medical Officer, 3 CHO, 4 ANM, 5 ASHA, 6 MPW, 7 Nursing Officer) is now treated as not recorded (and filled from the worker's other visits where possible) instead of getting its own "Code 2" card.
- The version label now reads Rev 145.

### Rev 144
- **HBNC: danger sign codes D1 to D10 of the newer ODK form now show their names.** The form uses one list up to 60 days of age (newborn) and another from 61 days (young child). Newborn list: D1 lethargy (movement only when stimulated / no movement), D2 not able to feed, D3 convulsion, D4 jaundice (yellow palms / soles), D5 fast breathing, D6 severe chest indrawing, D7 yellow palms / feet, D8 blood in stool, D9 fever, D10 low body temperature. Young-child list (shown as YC-D1 ...): D1 not able to feed, D2 vomits everything, D3 lethargy, D4 convulsion, D5 difficult breathing, D7 severe chest indrawing; D6, D8, D9, D10 show as "meaning not confirmed". The meanings were worked out from the 9 Nov 2026 export by matching each code with the individual Yes/No danger sign questions (most match exactly); D4, D5, D7 and D8 should be checked against the XLSForm. The newborn / child split used for counting is unchanged (up to 28 days = newborn); only the label list follows the 60-day rule. The danger sign pop-up shows the matching D-code list.
- The version label now reads Rev 144.

### Rev 143
- **HBNC Treatment Tracker: earlier treatment data shows again.** Treatment entries (admission, treatment, outcome) are saved per record under a key built from the beneficiary and the visit date. Rev 140 changed how the visit date part is read (the plain date from `today_date_decimal` instead of the full submission timestamp when `visit_date` / `today` are empty), so on the November exports every key changed and every entry saved earlier (on the device and in the cloud) stopped matching its record - the tracker showed "0 with treatment data". A record that has no entry under its current key now picks up the entry saved under its old key (Rev 135 rules; checked on 32,293 of 32,293 records of the 26 Nov export). Old entries are kept, nothing is deleted. It also applies to entries that arrive later through "Sync with cloud" or an Excel / CSV upload. ANC tracker keys did not change and are unaffected.
- The version label now reads Rev 143.

### Rev 142
- **HBNC: Newborn / Child danger sign cards now include danger signs recorded at registration.** On a registration visit (the row has the child's name in `child_name_reg`) the newer form stores the danger flag in `danger_sign_child_reg` (1 = yes) and the signs in `child_in_danger_reg`, while `class_child_in_danger` stays 3 for many of these. Those children were not counted. On the 9 Nov export (27,642 visits): Newborn 1,561 -> 1,622 and Child 742 -> 881 (200 more flagged visits: 61 newborn, 139 child); Mother stays 47. The newborn / child split is unchanged (age up to 28 days or not recorded = newborn). ANC unchanged.
- The version label now reads Rev 142.

### Rev 141
- ANC dashboard keeps **Near EDD = due this month** (as in Rev137_EDD_month). All Rev 138-140 fixes are kept (cloud load retry / save guard, new ODK column names, newborn / child danger split by age). Same code as Rev 140, version label Rev 141.

### Rev 140
- **Newborn vs child danger signs for the newer ODK form.** The newer export has one danger flag (`class_child_in_danger`) and one sign list (`danger_sign_child`) for both newborns and young children. They are now split by age at the visit, using the dashboard's existing rule: age up to 28 days (or age not recorded) = newborn danger sign, older = child danger sign. Mother danger signs still come from `class_mother_in_danger` / `danger_sign_mother`.
- Danger signs carried over from an earlier visit (`child_in_danger_reg`) are no longer counted as a new danger sign on the repeat visit.

### Rev 139
- **New ODK form version understood (columns `class_*`, `*_input`, `*_reg`, `uid_registered`, `today_date_decimal`).** The HBNC dashboard now reads preterm birth (`class_preterm_birth`), low birth weight (`class_low_birth_weight`), child danger sign (`class_child_in_danger`, signs from `danger_sign_child`) and mother danger sign (`class_mother_in_danger`, signs from `danger_sign_mother`) from the newer export, besides the old column names. Old-format rows are read exactly as before.
- Repeat visits are linked to the beneficiary through `uid_registered` (and the `_reg` name / date-of-birth columns), so Beneficiaries Covered and Repeat Visits are counted per beneficiary.
- The visit date comes from `today_date_decimal` (when valid) instead of the submission date.
- Not changed (needs the XLSForm): newborn danger signs (no field in the new export), referral cases, and the child danger-sign labels (new codes D1, D2, D10 ... shown as codes).

### Rev 138
- **Cloud load no longer shows an incomplete result as if it were the full data (State login: HBNC showed 308 visits instead of ~87,000).** If some saved snapshots cannot be read (for example while an ODK sync is rewriting them) or the cloud returns less than half of what was on screen, the load is retried up to 3 times (20 s apart, fresh manifest). If it still fails and the old data was not cleared, the data on screen is kept and a message says so. If the old data had already been cleared to save memory, the partial records are shown with a clear WARNING and **Save records to cloud is blocked** until a full Load latest or a CSV / Excel load succeeds (offline-entry auto-sync is not affected).
- The version label now reads Rev 138.

### Rev 137
- **HBNC: no more "Page Unresponsive" right after login (State / large logins).** After login the dashboard loads the saved records from the cloud and then built every record and drew every screen in one long step (a State login is about 28,000 HBNC visits with about 900 columns each), so the browser could show "Page Unresponsive". The cloud load now does the same work in slices of about 1,200 records and draws the screens one after another, giving the browser a turn in between, with the status line showing "Preparing N records ...". The records and the screens are identical to before (checked on a 27,642-visit file). Logging out or starting another load stops a load that is still running. Small loads (under 3,000 records), CSV / Excel loads and ANC are unchanged.
- The version label now reads Rev 137.

### Rev 136
- **New "⟳ Sync from ODK" button (all logins, including facility logins).** Next to "Save records to cloud" and "Load latest". It asks the cloud script to fetch the newest ODK Central submissions right now (the script also does this by itself every 15 minutes), then reloads the open module from the cloud (a facility login receives only its own facility's records). It needs the OdkIngest.gs add-on and the `odksync` action in the cloud script. Nothing else in the dashboard changed.
- **PC / tablet header layout.** Log out now sits in the top-right corner right after the Online / Offline pill, and the cloud buttons, status message and "Viewing: ..." line sit on their own row under the title (same in HBNC, ANC and Training Tracker). Phones are unchanged.

### Rev 135
- **ANC on phones: the Visit date From / To filter boxes are now clearly visible.** They were bare, unlabelled native date boxes (and could show blank or collapsed on some phones). Each now has a label ("Visit date from" / "Visit date to"), the dark theme, a full-width 44 px box on phones, and the same look on larger screens. Filtering itself is unchanged.
- **ANC: fixes the "Page unresponsive" prompt on large files.** The danger-sign and High Risk Pregnancy checks were recalculated for every record on every load, filter change and redraw, and date text was re-parsed each time. They are now calculated once per record and cached (an edited record is recalculated), dates are parsed / formatted once per distinct value, and a filter change now redraws once instead of twice (typing in the search box waits 0.25 s). In a 20,000-visit test loading went from about 3.3 s to 1.5 s and a redraw from about 0.44 s to 0.17 s. Results are unchanged.
- **Log out button on phones.** The power symbol was a text character that many phones do not have in their font (shown as an empty box); it is now a small drawn icon that shows everywhere. On phones the button also no longer sits on top of the "Training Tracker" tab: it stays in the "Viewing: ..." row at the right.
- **Phones: the dashboard tabs fill the full row width** (HBNC / HBYC / PNC and ANC Home Visit side by side, equal width; Training Tracker shares the row when it is shown).

### Rev 134
- **HBNC / HBYC / PNC: designation labels corrected.** The HBNC form saves the worker's designation as 1 = Medical Officer, 3 = CHO, 4 = ANM, 5 = ASHA, 6 = MPW (7 = Nursing Officer kept). The dashboard had 2 = CHO, 3 = ANM, 4 = ASHA, 5 = Data Entry Operator, so ANMs were shown as ASHA, CHOs as ANM and ASHAs as Data Entry Operator. Fixed everywhere a designation is shown or chosen (Worker column, Designation filter, "Visits by Designation" cards, record detail, "＋ New Entry" list). The codes were confirmed by matching HBNC workers to the ANC export by mobile number. Raw data is unchanged. Codes 2 and Data Entry Operator are no longer listed because no record uses them; tell us if the form has them under another number.
- Note: HBNC entries made with "＋ New Entry" before Rev 134 were saved with the old numbering and will show a different designation now. Check and correct them with Edit. If a device has an uploaded designation list (code master upload), clear it so the built-in list applies.

### Rev 133
- **ANC on phones: the filter boxes are no longer huge.** On narrow screens the filters are stacked in a column, but each dropdown still had a "140 px" flex size that was applied as its height, and the searchable Block / Facility boxes copied it. All filter controls (Records filters and the Home chart controls) now keep their normal height and the full width. No change on larger screens.

### Rev 132
- **ANC: designation labels corrected - code 2 is ANM and code 3 is CHO (they were the other way round).** In the ANC form data, `user_designation` 1 = MO, 2 = ANM, 3 = CHO. The dashboard showed 2 as CHO and 3 as ANM, so every ANM was listed as a CHO (and every CHO as an ANM). Fixed in the Worker (Designation) column, the Designation filter, the "Visits by Designation" cards, the Worker Type chart choices and the record detail view. The "＋ New Entry" Designation list now saves the right code too (order: MO, ANM, CHO). The raw data is unchanged. HBNC is not changed in this revision.
- Note: ANC entries made with the PWA's "＋ New Entry" before Rev 132 were saved with the old numbering (choosing CHO saved 2, choosing ANM saved 3), so on the dashboard they now show the opposite designation. Check and correct them with Edit.

### Rev 131
- **New Entry (ANC and HBNC): a carried-over designation no longer sticks to the wrong worker.** After *Save & add another* (or when a beneficiary is picked from the search), the form keeps the previous worker's name and designation. If a different worker (for example an ANM taking over from a CHO) typed their own name but did not touch the Designation box, the entry was saved with the earlier worker's designation. Now, as soon as the worker name is changed, the carried-over designation is cleared, the field is marked and a note asks the worker to select their own designation (it is a required field, so the entry cannot be saved without it). A designation the worker has chosen by hand is never cleared. Entries already saved with the wrong designation are not changed; correct them with Edit.

### Rev 130
- **HBNC: faster loading of records (fixes the repeated "Page unresponsive" prompt while HBNC data loads).** The per-visit checks for death flags, SNCU/NICU discharge, GPS columns and designation columns each scanned every column of every record with text patterns. The column scan is now done once per column layout and reused. Results are unchanged; building the records is about 5x faster in a 5,000-record test.

### Rev 129
- **New Entry: "Existing beneficiary? Search to pre-fill" no longer copies the previous visit's worker name and designation.** Before, an ANM adding a repeat visit could be saved as the CHO (or MO) who made the earlier visit. Worker name and designation now stay as the person typed or selected them (they still carry over with Save & add another).

### Rev 126
- **Treatment Tracker (State login): records with no treatment data can now be deleted.** Ticked records that have treatment data are cleared as before; ticked records with no treatment data are removed from the Treatment Tracker list (the visit stays in the dashboard). The removal syncs to the cloud and is covered by **Undo delete**. Uploading a tracker file with data for a removed record brings it back.
- **Records table (State login): Edit / Delete buttons now also appear for records whose ID is in `meta/instanceID`, `instanceID`, `_id`, `KEY` or `uuid`** (previously only records with a `_uuid` column). Records with no ID column at all still show View only.
- **Treatment Tracker (State login): keyboard multi-select.** Shift+click a tick box selects the range since the last one clicked; Tab / ↑ ↓ / Home / End move between tick boxes (Space ticks), Shift+↑ / ↓ extends or shrinks the range; Ctrl/Cmd+A selects all; Esc clears; Delete key opens Delete selected (still asks you to type DELETE). Keys are ignored while typing in a text box.
- **Treatment Tracker Summary: From date / To date filter** (visit date) beside District / Block / Facility, with a Clear dates button. Applies to the case-type table and the District / Block / Facility table.
- **New Entry form (facility login): ODK-style appearance** with a header toggle: **ODK Web** (light Enketo-style page, numbered questions, section header bars), **ODK Collect** (one section per screen, progress bar, Jump-to list, Back / Next with required-question check, Save on the last screen) or **Classic** (old dark form). The choice is remembered on the device; phones default to ODK Collect. The form opens **full screen** for facility login (all three styles); on wide screens the questions stay centred in a readable column. The page's own top bar (title, Save / Load, tabs) is hidden while the form is open and returns when it is closed, and the form header is compact on phones. Other logins are unchanged.

- **Load latest / cloud load uses much less memory** (State login): when memory use is already high, the data already on screen is released before the cloud data is read in (instead of holding two full copies), and districts are read two at a time. If the load does not finish, a message says the screen data was cleared and to try again.

### Rev 92
- **Faster, lighter "Save records to cloud"** (State login especially): rows are compared without building two JSON strings each (about 4x faster), rows are no longer copied when they already have only the known columns, big uploads (over 30,000 records) save one district at a time with short pauses so the browser can free memory, and the save pauses with a clear message (instead of crashing) if memory runs very low. Districts already saved stay saved; run it again to continue.

### Rev 91
- **Out-of-memory guard** for *Load New CSV / Excel*: very large files (over 25,000 records) skip the automatic cloud save, and files over 8,000 records skip the automatic refresh from the cloud, so the browser tab doesn't crash. Use "Save records to cloud" / "Load latest" instead (a computer works best). For huge files prefer CSV over Excel, or split by district.

### Rev 90
- HBNC: after login the dashboard now opens on a clean **Home** view (previously Records-only cards and filters could also appear on Home).

### Rev 89
- HBNC: **Nursing Officer** added to the Designation choices ("＋ New Entry" and the Visits by Designation cards).

### Rev 88
- ANC "＋ New Entry": the **Home location (GPS)** section (latitude, longitude, accuracy, area; auto-captured, works offline) is now inside the form, like HBNC, and is saved with the entry and to the cloud.

### Rev 87
- % KPI cards (HBNC and ANC) now show the **figure as the main number and the percentage in brackets**, e.g. **3 (12.5%)**.

### Rev 86
- % KPI cards (HBNC and ANC) now show the figure in brackets right next to the percentage, e.g. **12.5% (3)**; hover for "3 of 24 visits".

### Rev 85
- **% KPI cards now also show the figure** (e.g. "12.5% - 3 of 24 visits") in HBNC and ANC.
- HBNC death cards: death columns are now found by name more flexibly (e.g. "Death of Newborn", "Mother Died").
- The running build ("Rev 85") is shown next to the login badge, so you can check you have the latest file.

### Rev 84
- HBNC: new KPI cards **Newborn / Child Deaths** and **Mother Deaths** (visits with a death reported) under Dashboard, District Review and Records. Click a card to list those visits. Not shown on Home.

### Rev 83
- HBNC Home: removed the "Fast Breathing (>60/min)" and "No Spontaneous Movement / Lethargy" cards; "Preterm / Low Birth Weight" is now two cards, **Preterm Births** and **Low Birth Weight** (each clickable to list its visits).

### Rev 82
- HBNC **Visits by Designation**: the worker's designation is now read from `user_designation` (code or label text) or any other column containing "designation". Visits with a blank designation take the designation the same worker (name + district + block) has in their other visits when it clearly dominates (60%+). Only visits with no usable information stay in "Not recorded".

### Rev 81
- **Cloud repair:** if saved cloud data for a block/district is damaged ("Skipped: saved data incomplete or damaged"), saving no longer refuses. Load a file that contains those records (Load New CSV / Excel saves automatically, or click Save records to cloud) and the damaged copy is rebuilt from it. Network/server hiccups are still only retried, never overwritten.

### Rev 80
- Auto-save after **Load New CSV / Excel** made more reliable: it now waits for any cloud save/load already running (instead of failing), retries 6 times over about 5 minutes, and shows the real reason if it still cannot save. Offline-entry auto-save uses the same safe wait.

### Rev 79
- WhatsApp summary (ANC and HBNC offline entries) now has an **Address** line (village name, facility name) right below the visit date.

### Rev 78
- HBNC "＋ New Entry": **Notes** field added under Action & referral (same as ANC).
- Notes now appear in the WhatsApp summary message (ANC and HBNC).
- The "WhatsApp" section is renamed **WhatsApp (referral)** in ANC and HBNC.

### Rev 77
- HBNC tab renamed **Load New CSV / Excel**.
- After a CSV / Excel file is loaded in ANC or HBNC, its records are **saved to the cloud automatically** (merged with existing records) and the dashboard **refreshes with the updated records**. Needs a cloud login and internet; if not available yet, it waits and retries (every minute, when back online, after login).

### Rev 76
- Removed the "Send WhatsApp (BDM)" button and the BDM number box from Offline Records (ANC and HBNC). CSV / Excel export and Delete all are unchanged.

### Rev 75
- "＋ New Entry" (ANC and HBNC): dropdown choices (District, Block, Visit number, etc.) now always show readable text on the dark list, on phones/browsers that open a white native dropdown.

### Rev 74
- HBNC "＋ New Entry": new **Availability** field under *Child & mother* (Available / Not available / Migrated / Died / Refused).

### Rev 73
- HBNC "＋ New Entry": new **Discharged from newborn care facility (SNCU/ NBSU/NICU)** (Yes/No) field under *Birth details*. It feeds the SNCU Discharged KPI card and is saved to the cloud with the entry.

### Rev 72
- Removed the "＋ New Entry" and "Offline Records" tabs from the top bar of ANC and HBNC (the buttons on the upload card are unchanged).

### Rev 71
- HBNC **SNCU Discharged** KPI card now follows the response to *"Discharged from newborn care facility (SNCU/ NICU)"* (Yes = discharged; counted once per beneficiary; the card opens all their visits).

### Rev 70
- **Auto cloud save of offline "＋ New Entry" records**: as soon as the phone is online and a district/block/State login is active, new entries are uploaded to the cloud automatically (when the phone comes back online, when the app is reopened, and by a retry every minute). Entries always stay on the phone too. Offline (no-cloud) mode never uploads.

### Earlier (Rev 69)
- Search box under "＋ New Entry" now searches by **name / village / mobile** in both ANC and HBNC.
- Village names match in English or Odia and can be combined with a name (e.g. `Sita Badmal`).
- HBNC also searches the WhatsApp number; search results show the village.

## Install as an app (PWA)
Open the live site once online. Android/Chrome: tap the **Install** bar (or menu → Install app). iPhone/Safari: Share → Add to Home Screen. After that it opens full-screen and works offline. Needs `manifest.webmanifest`, `sw.js` and the icon PNGs committed next to `index.html`; when you replace `index.html`, installed apps pick it up through the in-app update flow below.

## In-app update flow
1. **Update found** – the app checks for a new version when it opens, when you return to it, when the phone comes back online, and every 30 minutes. If one exists, a card appears at the top with a circular progress ring and a percentage, labelled *Downloading update…*.
2. **Update ready** – at 100% the card changes to *Update available* with **Update** and **Later** buttons. **Later** hides the card until the next check (the downloaded copy is kept, so it reappears instantly).
3. **Installing** – **Update** shows a spinning ring with *Installing update…*, then the app restarts on its own.
4. **After the restart** – *✔ Updated to the latest version* appears for a few seconds.

How it works: `sw.js` serves the cached app (cache `sammpurna-shell-v2`) and no longer swaps in a new `index.html` silently. The page compares the `ETag` (or `Last-Modified`) of `index.html` on GitHub Pages with the one it has cached, downloads the new file into a staging cache with real progress, and only replaces the running copy when **Update** is tapped. Saved offline entries are not touched (they live in the browser's own storage, not in the app cache). Checks need internet; offline the app just keeps running the installed version.
To release: replace `index.html` and commit as before – nothing else to change. Only bump `CACHE` in `sw.js` if you change `sw.js` itself in a way that needs a fresh shell.

## Update the dashboard
Replace `index.html` with the new revision and commit to `main`. GitHub Pages redeploys in ~1 minute.

## Note on offline entries
Offline entries are stored in the browser for the exact address the page is opened from. Export a CSV before switching between the downloaded file and the GitHub link.

## Do NOT commit
Raw Kobo/CSV/Excel exports or any beneficiary data (blocked by `.gitignore`).

## Language button on the login screen
A **ଓଡ଼ିଆ / English** button sits in the top-left corner of the login screen (the Online / Offline pill is top-right). It switches the login screen between English and Odia. The choice is saved in the same setting the New Entry forms use (`sampurna_oe_lang`), so the forms open in the language chosen at login (the form's own English / ଓଡ଼ିଆ / both selector still works and stays in sync).
