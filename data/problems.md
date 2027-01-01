# Problems

## 2026-12-16: Windsor.ai is on a trial plan (open, not blocking yet)
Uploads and stats both go through it. If the trial ends, both are likely to stop. The end date is not visible to this system. Owner: check the date in Windsor.ai and decide whether to keep it. Claude will not buy or upgrade anything.

## 2026-12-16: Second Short run on the same day stopped (no action needed)
The Short task ran again at 18:47 Chicago time, outside its 15:43 schedule. The scoreboard already had a video dated 2026-12-16 (sImNmkoGADk, Honda), so the "never post twice" rule stopped the run. No topic was claimed, no voice credits were used, nothing was uploaded. Next scheduled Short: Friday 2026-12-18. To allow two Shorts in one day, the owner would need to change that rule in step 1 of "Making a video".

## 2026-12-16: Third Short run on the same day stopped (no action needed)
The Short task started again at about 18:48 Chicago time, a minute after the stopped run above was logged. Same cause, same result: the Honda Short already has today's date, so nothing was claimed, generated or uploaded. Checked the scheduled tasks: there is only one Short task, so there is no duplicate. Both stopped runs happened outside its 15:43 schedule.

## 2026-12-16: Extra Short not made, permission file missing (owner action only if an extra video is wanted)
The run's start note said `data/extra_run.md` records permission for one extra video today. That file is not on `main` or in any branch's history; checked twice, about two minutes apart. With no record of the exception, the "never post twice" rule stands. Nothing was claimed, generated or uploaded. To allow it: add and push that file (with the date it covers), or change the rule in step 1 of "Making a video", then run the task again.

## 2026-12-20: Weekly rules check not done (resolved the same day)
The weekly review must re-read YouTube's AI disclosure page (support.google.com/youtube/answer/14328491), the monetization policies (/1311392) and the eligibility page (/72851). All three fetches failed because the permission request to open them timed out with nobody there to approve it. Nothing was worked around, and the playbook was not changed. Owner: approve reading support.google.com pages for this scheduled task (or run one review live and approve them) so future reviews can check the rules. Posting is not stopped: no label, limit or warning has been seen.
Resolved: the owner allowed reading every platform's rules before each post. The pages were read later on 2026-12-20 (see `rules.md`), and the playbook now checks them before every post, with a 7-day grace if a page cannot be read.

## 2026-12-21: Two rule pages not readable in the pre-post check (no action needed unless it repeats)
YouTube's /12843009 page (fetch permission not granted in time) and Instagram's AI-profile-label blog post (server error) could not be read. Everything else was read and showed no change; the 2027 YouTube numbers were confirmed on YouTube's own blog post instead. The last full check is from 2026-12-20, within the 7-day grace, so the Short was posted.

## 2026-12-27: Windsor.ai YouTube quota used up; weekly long video not made (owner: see below)
The weekly review could read the YouTube channel counter once, then every per-video request failed: "The daily YouTube API quota of Windsor.ai is used up. Google resets it at midnight Pacific Time." Tried three times. Instagram data loaded normally.
- The weekly review used Instagram numbers only. The YouTube 7-day figures for all six Shorts are still missing.
- The long video was not made. Its YouTube upload needs the same quota, and its topic is chosen on YouTube percent watched. Making it anyway would spend voice credits on a video this run could not post, and Monday is a Short day, which the playbook keeps separate. No ElevenLabs credits were used and nothing was uploaded.
- Owner: if this repeats, the Windsor plan's YouTube quota may be shared or too small (ask Windsor.ai; Claude will not change or buy plans). To get this week's long video, re-run the weekly task after midnight Pacific on a day that has no Short (Tuesday or Thursday), or wait for next Sunday.

## 2026-12-27: Channel shows 5 videos, 6 were posted (check needed)
The YouTube channel counter returned video_count 5. The scoreboard has six public Shorts (sImNmkoGADk, 51lgVT4cEqk, 6z57BTZIfA4, mYe5PI9VVAw, nCrw1BJv7GU, 2df-Wirvl5g). It may only be a lagging count, which is common. Could not check each video because of the quota. Owner: check in YouTube Studio that all six are public with no warning; the next run will check too when the quota allows. Posting stays allowed: no label, limit or warning has been seen.


## 2026-12-28: Channel video count now matches (resolved)
The YouTube channel counter returned video_count 6 before today's upload, matching the six Shorts on the scoreboard, so the 2026-12-27 figure of 5 was a lagging count. No label, limit or warning seen.

## 2026-12-30: One YouTube rule page not readable before posting (no action needed unless it repeats)
YouTube's eligibility page /72851 could not be read (fetch permission not answered in time). Every other page was read and showed no change. The last full check is 2026-12-28, within the 7-day grace, so the Short was posted. Next run should try /72851 and /12843009 again.

## 2026-12-30: Short made and checked but not posted, Windsor.ai YouTube quota used up (waiting, no action needed unless it repeats)
The Britten Short passed every check (facts, review, rules check, preflight PASS, media URL 200). The stats snapshot read for 4 Shorts worked at the start of the run; about 15 minutes later the channel-name check before upload failed: "The daily YouTube API quota of Windsor.ai is used up. Google resets it at midnight Pacific Time." The channel could not be confirmed as Moto Content, so no upload was tried and no Reel was posted (a Reel waits for YouTube). The video is kept on branch media-short-wait and in `data/waiting_short.json`; the Thursday 2026-12-31 catch-up run posts it. 381 ElevenLabs credits used.
- Owner: this is the second time (also 2026-12-27) that the quota ran out on a run day. The quota may be shared with other Windsor users or too small for this plan; ask Windsor.ai if it keeps happening (Claude will not change or buy plans).

## 2026-12-31: Britten Short posted by the catch-up run (resolved)
The waiting Short from 2026-12-30 was posted today: the rules check was complete, preflight PASSED on the published file, the media URL returned 200 and the channel was confirmed as Moto Content. YouTube NUxTuuE6a1o, Reel 17883097923650367 (AI label on). `data/waiting_short.json` removed. The branch media-short-wait is kept, because the video is served from it.

## 2027-01-01: One Instagram rule page not readable before posting (no action needed unless it repeats)
creators.instagram.com/blog/ai-generated-profile-label returned a server error again (also 2026-12-28). Every other page was read and showed no change; TechRepublic's report on the same announcement was read instead. The last full check is 2026-12-31, within the 7-day grace, so the Short was posted.
