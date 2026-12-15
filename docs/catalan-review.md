# Catalan translation — questions for a native speaker

The wedding website is translated into Catalan in `public/i18n/es-ct.json`. The translation
was written by a non-native speaker, starting from the French version. Please check
the questions below, then the full list of texts at the bottom.

Context: wedding on 17 July 2027 at the Domaine de la mairie de Fuilla (Conflent,
Pyrénées-Orientales, Northern Catalonia). Guests are family and friends, so the tone is
warm but polite. Texts that are still "Lorem ipsum…" are placeholders and don't need
review.

To answer, write after each **Answer:** line, or correct the Catalan column directly in
the table at the end.

## General questions

1. **Standard or Northern Catalan?** I used standard (central) Catalan. Since the venue is in
   Northern Catalonia, would you rather use Northern Catalan (*rossellonès*) words and
   forms, or is standard Catalan best for all guests?
   **Answer:**

2. **How to address the guests.** French uses *vous*. In Catalan, should a wedding site
   use *vosaltres* (warm, plural), *vostès* (formal), or *vós*? The current texts avoid
   the question by speaking in the first person ("Puc…?"), but future texts will need a
   choice.
   **Answer:**

3. **Time format.** I wrote `15.00 h`, following the Institut d'Estudis Catalans'
   recommendation. Would `15:00 h`, `15 h` or "a les 3 de la tarda" read more naturally?
   **Answer:**

4. **Date format.** "Dissabte, 17 de juliol de 2027": is the comma after the day name
   right, and should *dissabte* be capitalised at the start?
   **Answer:**

## Word choices

5. **"Aperitiu"** (French *vin d'honneur*, English *cocktail hour*), meaning the drinks
   after the ceremony. Alternatives: *vi d'honor*, *còctel*. Which is most natural for a
   wedding?
   **Answer:**

6. **"Festa i ball"** (French *soirée dansante*, English *party*): is that right, or
   just *Festa* / *Ball*?
   **Answer:**

7. **"Codi de vestimenta"** (dress code): does it sound natural, or would *Vestimenta*,
   *Indumentària* or the English *Dress code* (kept as-is in French) be better?
   **Answer:**

8. **"Llista de noces"** (wedding gift / registry): right term? Alternatives: *Regal de
   noces*, *Llista de casament*.
   **Answer:**

9. **"Preguntes freqüents"** (FAQ): fine, or would *PMF* / *FAQ* be more usual?
   **Answer:**

10. **"Casa d'hostes"** (French *chambres d'hôtes*, English *guesthouse*): is this the usual
    term? Alternatives: *Habitacions d'hostes*, *Allotjament rural*.
    **Answer:**

11. **"Texans o sabatilles esportives"** (jeans or sneakers): would *vambes* or *bambes*
    be more natural than *sabatilles esportives*?
    **Answer:**

12. **"Blanc o ivori (reservats per a la núvia)"**: *per a* or *a*? Is the agreement
    (*reservats*) right?
    **Answer:**

13. **"Puc venir amb acompanyant?"** (can I bring a plus-one?): is it natural? I avoided
    *acompanyat/ada* to keep it gender-neutral.
    **Answer:**

14. **"Els infants són benvinguts al casament?"**: *infants* or *nens*? *casament* or
    *noces*?
    **Answer:**

15. **"Com puc confirmar l'assistència, i fins quan?"** (how to RSVP and by when): does
    it sound natural?
    **Answer:**

16. **"Navegació del lloc web"**, **"Canvia d'idioma"**, **"Obre el menú"**: these are
    screen-reader labels for buttons. Is the imperative right here (rather than
    *Obrir el menú*)?
    **Answer:**

17. **"Casa rural"** (French *gîte*, English *holiday cottage*): a self-catering rental
    house. Is *casa rural* right here, or would *allotjament rural*, *gîte* or *casa de
    lloguer* be better? (Shown as a category label on each accommodation card.)
    **Answer:**

18. **"A {{minutes}} min"** (French *À 10 min*): the estimated driving time from each
    accommodation to the venue. Is "A 10 min" natural, or would "A 10 min en cotxe" /
    "10 min de trajecte" be better?
    **Answer:**

19. **"Visualització dels allotjaments"**, **"Per distància"**, **"Per tipus"**: two
    buttons that switch the accommodation list between sorted by distance and grouped by
    type. *Visualització* is only read out by screen readers. Is it natural?
    **Answer:**

20. **"Veure el web"** and **"Veure el web de {{name}} (s'obre en una pestanya nova)"**,
    **"Veure a Google Maps"**, **"Veure {{name}} a Google Maps (s'obre en una pestanya nova)"**:
    link texts and the screen-reader labels for the accommodation links. Is *Veure* right here (rather than
    *Visiteu el web*)?
    **Answer:**

21. **Accommodations introduction** (`accommodations.description`): written impersonally
    on purpose, without addressing guests directly ("ajudar tothom", "val la pena
    comprovar"). Does it read naturally? Is "Alguns potser ja són complets" right for
    places that may already be fully booked?
    **Answer:**

22. **Wedding gift FAQ answer** (`faq.items.weddingGift.content.0` and `.1`): the English
    is warm and a little informal ("if you feel called to give a little something"). Is "La
    vostra presència és, de debò, el millor regal que podríem desitjar" natural? Do "si us ve de gust fer-nos un
    petit detall", "les coses que més il·lusió ens fan", "fer-nos costat en els nostres
    primers passos com a casats" and "una aportació al nostre futur" keep that tone? Guests
    are addressed as *vosaltres* (plural) here: is that right?
    **Answer:**

23. **"Encara estem preparant aquesta part, torneu aviat!"** (`comingSoon.message`, French
    *Nous préparons encore cette partie, revenez bientôt !*): shown in place of a section
    that isn't ready yet. Is it natural? *torneu* addresses guests as *vosaltres*, like the
    wedding gift FAQ answer: see question 2. Would *tornarem a publicar-ho aviat* or *properament*
    read better?
    **Answer:**

24. **"Com podem contribuir al regal de noces?"** (`faq.items.weddingGift.title`, French
    *Comment contribuer au cadeau de mariage ?*): FAQ question asked from the guests' point
    of view (*podem*, "can we"). Would an impersonal *Com es pot contribuir…* or the
    singular *Com puc contribuir…* (like the other FAQ questions) be more natural? Is
    *regal de noces* right here, or *regal de casament*?
    **Answer:**

25. **Location description** (`location.description`): a short, warm text about the
    village. Several doubts:
    - **Place names**: I kept the French "Fuilla" (as in the address) but used the Catalan
      "Canigó". Should it be "Fullà" in the Catalan text, for consistency?
    - **"vetllat pel majestuós Canigó"** (French *veillé par le majestueux Canigou*,
      "watched over by"): natural, or would *sota la mirada del Canigó* / *als peus del
      Canigó* sound better?
    - **"el cim llegendari cantat pels poetes"** (a nod to Verdaguer's *Canigó*): does it
      read well?
    - **"hem escollit amb tota naturalitat"** (French *c'est tout naturellement que nous
      avons choisi*): natural, or would *ha estat ben natural escollir…* be better?
    - **"Esperem que us toqui el cor tant com ens l'ha tocat a nosaltres"** (French *Nous
      espérons qu'il vous touchera autant qu'il nous a touchés*): is the pronoun use
      right, and does it sound natural?
    **Answer:**

## All texts

Lorem-ipsum placeholders and fixed values (names, address, map link) are left out.

| Key | English | French | Catalan |
| --- | --- | --- | --- |
| `nav.home` | Home | Accueil | Inici |
| `nav.openMenu` | Open menu | Ouvrir le menu | Obre el menú |
| `nav.siteNavigation` | Site navigation | Navigation du site | Navegació del lloc web |
| `nav.closeMenu` | Close menu | Fermer le menu | Tanca el menú |
| `nav.switchLanguage` | Switch language | Changer de langue | Canvia d'idioma |
| `nav.availableLanguages` | Available languages | Langues disponibles | Idiomes disponibles |
| `couple.weddingDate` | July 17, 2027 | 17 juillet 2027 | 17 de juliol de 2027 |
| `location.title` | Location | Lieu | Lloc |
| `location.description` | Nestled in the Rotja valley, in the heart of the Conflent, Fuilla is a peaceful Catalan village of some 400 inhabitants, watched over by the majestic Canigou, the legendary peak sung by poets. Having spent many happy moments in this valley, choosing this wonderful place for our wedding came naturally to us. We hope it will touch your heart as it touched ours. | Niché dans la vallée de la Rotja, au cœur du Conflent, Fuilla est un paisible village catalan d'environ 400 habitants, veillé par le majestueux Canigou, sommet légendaire chanté par les poètes. Après y avoir passé de nombreux moments heureux, c'est tout naturellement que nous avons choisi ce lieu merveilleux pour célébrer notre mariage. Nous espérons qu'il vous touchera autant qu'il nous a touchés. | Situat a la vall de la Rotja, al cor del Conflent, Fuilla és un tranquil poble català d'uns 400 habitants, vetllat pel majestuós Canigó, el cim llegendari cantat pels poetes. Després d'haver-hi passat molts moments feliços, hem escollit amb tota naturalitat aquest indret meravellós per celebrar el nostre casament. Esperem que us toqui el cor tant com ens l'ha tocat a nosaltres. |
| `location.directionsLabel` | Get Directions | Itinéraire | Com arribar-hi |
| `eventDetails.title` | Event Details | Programme | Programa |
| `eventDetails.date` | Saturday, July 17, 2027 | Samedi 17 juillet 2027 | Dissabte, 17 de juliol de 2027 |
| `eventDetails.schedule.ceremony.name` | Ceremony | Cérémonie | Cerimònia |
| `eventDetails.schedule.ceremony.time` | 3:00 PM | 15h00 | 15.00 h |
| `eventDetails.schedule.cocktailHour.name` | Cocktail Hour | Vin d'honneur | Aperitiu |
| `eventDetails.schedule.cocktailHour.time` | 4:30 PM | 16h30 | 16.30 h |
| `eventDetails.schedule.receptionDinner.name` | Reception & Dinner | Réception et dîner | Recepció i sopar |
| `eventDetails.schedule.receptionDinner.time` | 6:00 PM | 18h00 | 18.00 h |
| `eventDetails.schedule.party.name` | Party | Soirée dansante | Festa i ball |
| `eventDetails.schedule.party.time` | 10:00 PM | 22h00 | 22.00 h |
| `accommodations.title` | Accommodations | Hébergements | Allotjaments |
| `accommodations.description` | Here are a few addresses in and around Fuilla, gathered to help everyone find a place to stay. They're meant as a starting point: we're not handling bookings, which are made directly with each place. Some may already be fully booked, so it's best to check availability for the wedding weekend and book early. | Voici quelques adresses à Fuilla et dans les environs, rassemblées pour aider chacun à trouver où dormir. Elles sont à prendre comme un point de départ : nous ne nous chargeons pas des réservations, qui se font directement auprès de chaque hébergement. Certains sont peut-être déjà complets, mieux vaut donc vérifier les disponibilités pour le week-end du mariage et réserver tôt. | Aquí hi ha algunes adreces a Fuilla i als voltants, recollides per ajudar tothom a trobar on dormir. Són un punt de partida: no ens encarreguem de les reserves, que es fan directament amb cada allotjament. Alguns potser ja són complets, així que val la pena comprovar la disponibilitat per al cap de setmana del casament i reservar aviat. |
| `accommodations.types.camping` | Campsite | Camping | Càmping |
| `accommodations.types.gite` | Holiday cottage | Gîte | Casa rural |
| `accommodations.types.guesthouse` | Guesthouse | Chambres d'hôtes | Casa d'hostes |
| `accommodations.types.hotel` | Hotel | Hôtel | Hotel |
| `accommodations.travelTime` | {{minutes}} min away | À {{minutes}} min | A {{minutes}} min |
| `accommodations.view.label` | Accommodation display | Affichage des hébergements | Visualització dels allotjaments |
| `accommodations.view.byDistance` | By distance | Par distance | Per distància |
| `accommodations.view.byType` | By type | Par type | Per tipus |
| `accommodations.websiteLink` | Visit website | Voir le site | Veure el web |
| `accommodations.websiteLinkLabel` | Visit the {{name}} website (opens in a new tab) | Voir le site de {{name}} (nouvel onglet) | Veure el web de {{name}} (s’obre en una pestanya nova) |
| `accommodations.mapLink` | See on Google Maps | Voir sur Google Maps | Veure a Google Maps |
| `accommodations.mapLinkLabel` | View {{name}} on Google Maps (opens in a new tab) | Voir {{name}} sur Google Maps (nouvel onglet) | Veure {{name}} a Google Maps (s’obre en una pestanya nova) |
| `dressCode.title` | Dress Code | Dress code | Codi de vestimenta |
| `dressCode.doList.0` | Lorem ipsum cocktail attire | Lorem ipsum tenue de cocktail | Lorem ipsum vestit de còctel |
| `dressCode.doList.1` | Dolor sit amet pastel or earth tones | Dolor sit amet tons pastel ou couleurs terre | Dolor sit amet tons pastel o colors terrosos |
| `dressCode.doList.2` | Consectetur adipiscing comfortable shoes | Consectetur adipiscing chaussures confortables | Consectetur adipiscing calçat còmode |
| `dressCode.avoidList.0` | White or ivory (reserved for the bride) | Blanc ou ivoire (réservés à la mariée) | Blanc o ivori (reservats per a la núvia) |
| `dressCode.avoidList.1` | Jeans or sneakers | Jean ou baskets | Texans o sabatilles esportives |
| `dressCode.wearTitle` | What to Wear | À porter | Què portar |
| `dressCode.avoidTitle` | What to Avoid | À éviter | Què evitar |
| `faq.title` | FAQ | FAQ | Preguntes freqüents |
| `faq.items.plusOne.title` | Can I bring a plus-one? | Puis-je venir accompagné(e) ? | Puc venir amb acompanyant? |
| `faq.items.children.title` | Are children welcome at the wedding? | Les enfants sont-ils les bienvenus ? | Els infants són benvinguts al casament? |
| `faq.items.rsvp.title` | What's the best way to RSVP, and by when? | Comment confirmer ma présence, et avant quelle date ? | Com puc confirmar l'assistència, i fins quan? |
| `faq.items.dietaryRestrictions.title` | Will there be options for dietary restrictions? | Y aura-t-il des options pour les régimes alimentaires particuliers ? | Hi haurà opcions per a dietes especials o restriccions alimentàries? |
| `faq.items.parking.title` | Is there parking available near the venue? | Y a-t-il un parking à proximité du lieu ? | Hi ha aparcament a prop del lloc? |
| `faq.items.photos.title` | Can I take photos during the ceremony? | Puis-je prendre des photos pendant la cérémonie ? | Puc fer fotos durant la cerimònia? |
| `faq.items.weddingGift.title` | How to contribute to the wedding gift? | Comment contribuer au cadeau de mariage ? | Com podem contribuir al regal de noces? |
| `faq.items.weddingGift.content.0` | Your presence is truly the best gift we could ask for | Votre présence est vraiment le plus beau cadeau que nous puissions espérer. | La vostra presència és, de debò, el millor regal que podríem desitjar. |
| `faq.items.weddingGift.content.1` | But if you feel called to give a little something, we’ve put together a small registry with some of our most wished-for items. Alternatively, if you prefer to support us as we begin our married life, a contribution to our future would mean so much. Thank you for being part of this milestone with us. | Mais si le cœur vous en dit, nous avons préparé une petite liste de mariage avec quelques-unes de nos plus grandes envies. Et si vous préférez nous soutenir financièrement dans nos premiers pas de jeunes mariés, une participation à notre cagnotte nous toucherait énormément. Merci de faire partie de cette étape si importante avec nous. | Però si us ve de gust fer-nos un petit detall, hem preparat una petita llista de noces amb algunes de les coses que més il·lusió ens fan. I si preferiu fer-nos costat en els nostres primers passos com a casats, una aportació al nostre futur significaria molt per a nosaltres. Gràcies per formar part d’aquest moment tan important amb nosaltres. |
| `comingSoon.message` | We're still working on this part — check back soon! | Nous préparons encore cette partie, revenez bientôt ! | Encara estem preparant aquesta part, torneu aviat! |
