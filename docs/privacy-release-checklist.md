# Privacy release checklist

Do not publish the policy until the owner confirms the public privacy email,
the facts below, and the wording of the notice.

- Replace the contact marker in the policy with the public privacy inbox and
  verify that the owner can receive and respond to requests. Do not commit
  correspondence, passwords, or private contact details.
- Confirm whether edge settings inject analytics, ads, challenges or cookies
  not present in Hugo, including hosting and DNS/proxy settings. Repeat the
  network and storage check on production after deployment.
- Verify provider roles, retention criteria and any applicable international
  transfer safeguards for hosting, email and optional viewer delivery. Replace
  the transfer review note with the actual safeguards if the applicable rules
  require them. Confirm archive and email retention with the owner.
- GDPR applicability depends on EU establishment, targeting, monitoring, and
  other facts. Review the [GDPR](https://eur-lex.europa.eu/eli/reg/2016/679/oj/eng),
  [EDPB territorial scope guidance](https://www.edpb.europa.eu/system/files/documents/files/file1/edpb_guidelines_3_2018_territorial_scope_after_public_consultation_en_1.pdf),
  and [cookie banner guidance](https://www.edpb.europa.eu/system/files/documents/2023-01/edpb_20230118_report_cookie_banner_taskforce_en.pdf)
  together with applicable ePrivacy rules. This is not compliance certification.
- Test /links → privacy, on phone and desktop, with and without JavaScript.
  On /aprilsveryown/, verify no cross-origin requests by default or after **Keep
  off**, that **Load 3D viewer** loads the model, and that **Turn off 3D viewer**
  restores the default-off state. Recheck whenever viewer libraries, codecs or
  AR integrations change.
- Do not add a site-wide banner unless there is an actual optional purpose to
  disclose. Block optional tracking before opt-in, make rejection as easy as
  acceptance, and provide an easy way to withdraw. Update the policy first.
