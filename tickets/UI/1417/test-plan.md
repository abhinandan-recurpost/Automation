# PMS #1417 UI test plan

Environment: `https://dev3.recurpost.com` using the approved Dev3 QA account. Use the approved MT Interiors Google Business Profile for test edits. Record the baseline first and restore edited fields after checking the result.

| Case | Check | Expected result |
| --- | --- | --- |
| UI-01 | Sign in and open the connected Google Business location as a user who can manage the social account | **Edit profile** is available and the form shows the location's current values. |
| UI-02 | Save new regular hours and add two holiday dates in one edit | Both holiday dates and the updated hours persist after reopening. Compare with Google Maps or Search and record any pending review. |
| UI-03 | Save the description, primary phone, up to two additional phones, and website | Each changed value persists after reopening. Unedited fields retain their original values. |
| UI-04 | Add holiday hours to a test location that has no regular hours, then try a holiday period of 24 hours or longer | Saving is rejected, the UI explains the validation error in plain language, and the profile stays unchanged. |
| UI-05 | Change between Open and Temporarily closed on the test location | The chosen status persists. Restore the original status after checking. |
| UI-06 | Select Permanently closed and cancel at confirmation | Confirmation appears before the change is applied. Cancelling preserves the original status. Submit permanent closure only after verifying a recovery path for MT Interiors. |
| UI-07 | Reopen a test location for which Google reports pending edits or Google updates | The corresponding notice is visible for each applicable state. |
| UI-08a | Enable Social profiles and Edit social account settings, then open the business editor as a member | The member can see the profile, settings, and Google Business editor. |
| UI-08b | Keep Social profiles enabled, disable Edit social account settings, and inspect the profile as a member | The member can see the profile. Settings and Google Business editing are unavailable. |
| UI-08c | Disable Social profiles, then inspect member navigation and open the normal Social profiles URL directly | The sub-permission is disabled, the sidebar hides Social profiles, and the direct route denies access. |
| UI-08d | Grant both permissions to the second member and retry the editor in a fresh session | The second member can open the profile editor. Restore the original roles after each member finishes. |