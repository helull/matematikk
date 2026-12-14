# Helges vurderingsstandard (HVS 1.0)
10. desember 2026 – fastlagt standard, versjon 1.0. Revidert 15. desember 2026.

Referanseimplementasjon: `vurderinger/terminprove-s1/index.html`, versjon 4.4, commit `33fa8a68a4b81ed6642c1fe3ebba9ab4f820111b`. Brukeren har godkjent og låst programversjonen etter praktisk test av lærervisningen og sanntidsoppdateringen. Standarden beskriver krav for fremtidige programmer, ikke en sertifisering av at alle krav er oppfylt i referanseprogrammet.

HVS supplerer HDS 1.1. Felles header, ikoner og animert lukkekryss skal følge HDS. HVS gjelder egenvurdering; eventuell hverandrevurdering er et separat, eksplisitt valg.

## Elevvisning
- Én skjerm per faktisk deloppgave. Stort oppgavenummer, diskret delnummer, fremdriftsindikator.
- PC: kompakt stabil vurderingskolonne ca. 25 %, matematikk ca. 75 %. Mobil portrett: matematikk øverst, fast vurderingsstripe nederst. Header beholdes, kompakt på mobil.
- Fem faste poengplasser 0–4, med ubrukte plasser deaktivert. Farger fra rød til grønn relativt til oppgavens maksimum. Oppgavespesifikke kriterier ved hover, fokus og valg. Ingen automatisk fremdrift. Valgfri beskjed til lærer.
- Blå oppgaveboks merket «Oppgaven var:», nøytral fasitboks merket «Forventet resultat», varm gul framgangsmåteboks. Etiketter øverst til venstre. Fast bokikon/LF øverst til høyre i gul boks.
- Boksene dimensjoneres etter innhold. Bruk hele bredden for lange uttrykk og svar. Korte tekster og figurer kan stå side om side på PC når dette gir større figur eller bedre plass. Mobil portrett stables. Unngå tomrom og unødig scrolling.

## Matematikk og pedagogikk
- Bruk KaTeX eller tilsvarende gjennomgående, også i fasit, forklaringer og utskrift. Presise rotstreker, dynamiske parenteser, brøker, eksponenter, indekser, grenseverdier og hensiktsmessig avstand.
- Norsk intervallnotasjon [a,b], <a,b], [a,b>, <a,b>. Endepunkttegn med hakeparentes for inkludert og vinkelparentes for ekskludert, orientert langs grafens lokale retning. Ikke piler. Grafer skal være matematisk korrekte, med lesbare akser og relevante verdier.
- Vis flere gyldige eksempler ved åpne grafoppgaver, og presiser at andre løsninger kan være riktige.
- Fasit viser resultat, framgangsmåte viser hva som forventes, LF viser selve utregningen. Unngå å gjenta oppgaven, framgangsmåten eller fasiten i LF når det ikke tilfører noe. Sluttresultat kan inngå naturlig i utregningen. Behold nødvendige begrunnelser, vilkår og konklusjoner.
- Kriteriene skal skille riktig fasit fra fullstendig besvarelse der begrunnelse kreves. Aksepter alternative gyldige metoder.

## LF-modal
- Innholdstilpasset bredde og høyde. Små løsninger får små modaler, omfattende løsninger får større. Prioriter høyde ved algebra, flere kolonner ved uavhengige utregninger eller graf og tekst.
- Stable utregninger, juster likhetstegn og skill uavhengige beregninger. Velg størst lesbare skrift som får plass, ikke samme størrelse uansett innhold. Mål faktisk tilgjengelig plass etter fontlasting og ved endret skjermstørrelse. Reduser først gjentakelser og tomrom, deretter skrift innen lesbare grenser. Scroll kun som siste utvei.
- HDS-lukkekryss øverst til høyre. Test på PC og telefon portrett; ingen særskilt landskapsmobilprioritet.

## Lærerens arbeidsflyt
- Fast klassevelger, kompakt lærerheader og mulighet for å logge ut. Ny klasse åpner eget opprettelsesfelt ved behov. Ikke vis alle funksjoner samtidig.
- Klargjør: store knapper for koblingsark, PIN-lapper og åpning av del 1, i naturlig rekkefølge.
- Del 1 og del 2: stor fremdriftsring med antall levert av totalt antall elever, kompakt arkkodeoversikt med grønn hake ved levering og nøytral markering ellers. Sanntidsoppdatering fra databasen uten manuell refresh; liten reserveknapp kan beholdes.
- Stenging av del 1 fører til pause/klargjøring av del 2, aldri automatisk åpning. Bekreft stenging og åpning av del 2. Bare én del skal være åpen om gangen i denne prøveformen.
- Retting: kompakt elevoversikt med arkkode og mestringsringer for begge deler, stor knapp for samlet PDF/utskrift. Bruk seks faser ved todelt prøve: Klargjør, Del 1, Del 2, Analyse, Lærers retting, Klasseoversikt. Tidligere faser kan besøkes for ny utskrift eller kontrollert gjenåpning.
- Sanntidsoppdateringer skal ikke overskrive pågående lærerinput. Avslutt lyttere når læreren går ut eller bytter klasse.

## Lærer og data
- Adaptiv arbeidsflyt: klargjør, del 1, del 2, retting. Vis bare relevant informasjon og tydelig neste handling. Åpning av neste prøvedel krever eksplisitt lærerhandling.
- Separate tilfeldige elev-PIN-er per del med intern arkkode. Navnekobling på lærerens lokale papir, ikke i databasen. PIN-lapper, navneliste og samlet utskrift.
- Rapporter sorteres per elev, én side per del når mulig. Elevens poengvalg, forventet resultat, plass til lærerpoeng og kommentarer. Ingen automatisk karakter med mindre eksplisitt avtalt.
- Bevar tidligere data ved endring av vurderingsskjema; ikke tolk gamle poeng som nye kriterier. PIN alene er ikke reell tilgangssikkerhet i en offentlig klient/database.

## Kvalitetskontroll før låsing
Kontroller originaloppgave og LF, alle grafer og kriterier, matematikkrendering, mobil/PC uten ordinær scrolling, modalstørrelse, lærerflyt, PIN-er og utskrift. Oppgi hva som ikke er testet. Denne standarden er normativ; eksisterende programmer kan ha avvik som må rettes.

## Utskriftsstandard for todelt egenvurdering
- Ett koblingsark med arkkode, plass til håndskrevet navn og begge PIN-er. Én klippbar lapp per elev med begge PIN-er og tydelig arkkode.
- Samlet rapport i elevrekkefølge: del 1 og del 2 etter hverandre for hver elev, også ved manglende innlevering. Tilrettelegg for dobbeltsidig A4.
- Kolonner: oppgavenummer, forventet resultat, felles poengskala med lærerens valg som fargefylt felt og elevens valg som ring rundt tallet, elevens beskjed og lærerens merknad. Plass til lærerens totalsum og faglige kommentar.
- Ingen utskrift av selve prøven eller distribusjon av originalfiler med mindre det er uttrykkelig avtalt.

## Lærers retting (fase 5)
- Gjenbruk elevens oppgave, fasit, framgangsmåte og LF-modal. Vis elevens låste poengvalg separat fra lærerens redigerbare valg på samme skala.
- Naviger direkte med arkkode, forrige/neste elev, prøvedel og oppgavenummer. Marker ferdig rettede oppgaver; behold valgt elev og del ved oppgavenavigasjon.
- Vis elevens beskjed og eget felt for lærerens merknad. Lagre lærerpoeng og merknader separat per elev, del og oppgave, med synlig lagringsstatus. Ikke overskriv elevens egenvurdering.
- Nullstill lærerens poengvalg med egen knapp ved skalaen; null betyr ikke vurdert, mens 0 er en faktisk vurdering. Behold merknad og elevdata. Ikke eksporter mens lagring pågår.
- PC: kompakt retteskjerm uten ordinær scrolling, med vurdering til venstre og matematikk til høyre. Mobil: tilpass navigasjon, lesbarhet og modaler etter HDS.

## Analyse, klasseoversikt og faglige råd
- Gruppér deloppgaver etter relevante fagområder. Vis mestring per fagområde og klasseoversikt, med tydelig skille mellom egenvurdering og lærerens vurdering.
- Gi eleven utskrivbar faglig tilbakemelding etter levering, tydelig merket som basert på egenvurdering. Lærerens rapport skal gi egne råd basert på lærerens poeng.
- Prioriter inntil tre svake, ferdig vurderte fagområder med konkrete øvingsråd. Ikke regn manglende vurderinger som null; opplys ved utilstrekkelig grunnlag. Tilpass fagområder og råd til prøven.

## Visuell vurdering og rapporteksport
- Lærerens vurdering har visuell prioritet i rapporter: fargefylt poengfelt fra rød til grønn relativt til maksimum. Elevens valg markeres med en ring rundt tallet, uten egen konkurrerende bakgrunnsfarge. Begge markeringer skal kunne vises samtidig på samme tall. Forklar symbolene i rapporten.
- Vis forventet svar, felles vurderingsskala, elevens beskjed og lærerens merknad, samt separate summer og status for ufullstendig retting. Ikke gi inntrykk av at manglende poeng er vurdert til null.
- Tilby samlet utskrift/PDF og ZIP med én individuell PDF per arkkode, alle prøvedeler samlet per elev. Behold anonymitet og elevrekkefølge. Inkluder faglige øvingsråd. Kontroller at PDF og nettleserutskrift gir samme vurderingsinformasjon, lesbare matematiske symboler og samme markeringer; håndter eksportfeil tydelig.

## Grafisk kvalitetssikring
- Generer grafer fra funksjonsuttrykket når det er kjent. Del kurven ved diskontinuiteter, klipp ved visningsgrensene og kontroller asymptoter algebraisk. Ikke tegn falske kryssinger eller forbindelser mellom grener; reelle kryssinger av horisontale/skrå asymptoter kan forekomme og må ikke fjernes.
- Ved grafisk vekstfart skal tangent eller sekant, avlesningspunkter, Δx og Δy samsvare med beregningen og aksenes målestokk. Merk skjematiske illustrasjoner som slike; ikke presenter dem som originalgrafen. Kontroller avlesningen mot originaloppgaven og bruk tilnærmet likhet ved estimater.
- Kontroller alle visninger av samme graf, også fasit og LF, ved rettelser.

## Gjenbruk og endringskontroll
Les HVS og HDS før utvikling av nye vurderingsprogrammer. Tilpass antall prøvedeler og faglig innhold til oppdraget; ikke kopier prøveinnhold eller tilgangsoppsett ukritisk. Bruk oppgavespesifikke kriterier og hold poengskalaen stabil innenfor en prøve. Levering bekreftes og låses; eleven kan endre valg før levering. Endringer i en låst referanseimplementasjon krever ny uttrykkelig bestilling. Nye standardkrav dokumenteres med versjonshistorikk.

## Versjonshistorikk
- 1.0 (10.12.2026): fastlagt etter iterasjon av terminprøve S1, versjon 4.4. Inkluderer adaptiv lærerflyt og sanntidsstatus. Full visuell kontroll av alle oppgaver, utskrifter og samsvar med eksakt HDS-lukkekomponent er ikke dokumentert som gjennomført.

- 1.0 (15.12.2026, revisjon): utvidet med seksfaset lærerflyt, separat digital lærerretting, nullstilling, fagområder og øvingsråd, farge/ring i rapporter, individuell PDF/ZIP og grafisk kvalitetssikring. Grunnlag: gjeldende S1-referanseprogram på main. Kravene er normative; full praktisk testing av programmet og eksportene er ikke utført ved denne dokumentrevisjonen.
