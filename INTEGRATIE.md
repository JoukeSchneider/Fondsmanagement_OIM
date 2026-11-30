# Huurdocumenten in het dashboard — integratie (Fase 2)

Logo zit **ingebed** als dataURL in dashboard_rentdocs.js (geen externe fetch nodig).

## 1. Scripts toevoegen in <head> (versies ≥2 weken oud), ná chart.js/xlsx
```html
<script src="https://cdn.jsdelivr.net/npm/pdfmake@0.2.20/build/pdfmake.min.js"></script>
<script src="https://cdn.jsdelivr.net/npm/pdfmake@0.2.20/build/vfs_fonts.js"></script>
<script src="rentdocs.js"></script>
<script src="dashboard_rentdocs.js"></script>
```
(rentdocs.js en dashboard_rentdocs.js committen in de repo-root.)

## 2. Downloadlink achter de huur/omzet-ratio (AM-tab)
In `renderRentRollAsset()` de laatste cel vervangen:

Oud:
```js
<td class="tr-right" id="rrAssetRatio">&mdash;</td>
```
Nieuw:
```js
<td class="tr-right"><span id="rrAssetRatio">&mdash;</span>
  <a href="#" title="Huurnota / indexatiebrief genereren"
     onclick="rentDocMenu('${a.id}');return false"
     style="text-decoration:none;color:var(--text3);font-size:12px;margin-left:6px">&#x2913;</a></td>
```
De `id="rrAssetRatio"` blijft op de span, dus het invullen van de ratio-waarde elders werkt gewoon door.
(Zelfde truc kan in `renderRentRoll()` op `rrRatio_${a.id}` als je 'm ook in de portefeuilletabel wilt.)

## 3. Werking
Klik op het pijltje → prompt "brief" of "nota" → jaar (→ brief: klaar; → nota: kwartaal + factuurnummer).
De PDF wordt **gedownload** én opgeslagen in bucket `rent-documents` + geregistreerd in `rent_documents` (status `concept`).
Cijfers komen live uit `turnover_rent_thresholds`; factor uit de 2025=100-waarden op de 2027-regel.

De prompt-flow is bewust minimaal ("link, geen knop"). Wil je later een net inline-menuutje i.p.v. prompts,
dan vervang je alleen `rentDocMenu()` — de genNota/genBrief blijven ongewijzigd.

## 4. Nog te doen
- **Word (.docx) erbij:** de token-templates (nota_template_tok.docx, brief_template_tok.docx, mét pagina-fix) zitten in de zip.
  Browser-fill via JSZip (~15 regels) levert naast de PDF ook de .docx. Voeg ik toe zodra dit PDF-deel in het dashboard draait.
- **Factuurnummers** komen per kwartaal handmatig (prompt) — later evt. uit een reeks in het dashboard.
- **Fase 3:** kwartaalreminder (Resend) + jaarlijkse CBS-ophaal (ultimo november).
