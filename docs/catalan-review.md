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
    vostra presència és, de debò, el millor regal que podríem desitjar" natural? Does "si us ve
    de gust, una aportació a la nostra guardiola ens faria moltíssima il·lusió" keep that tone?
    *Guardiola* translates the French *cagnotte* (a shared money pot for the couple): is it the
    right word, or would *fons comú*, *bossa* or *aportació econòmica* be better? Guests are
    addressed as *vosaltres* (plural) here: is that right?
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

26. **"Els acompanyants ja es van tenir en compte en enviar les invitacions"**
    (`faq.items.plusOne.content`, French *Les accompagnants ont déjà été comptés lors de
    l'envoi des faire-parts*): is *invitació* right for the French *faire-part* (printed
    wedding announcement), or would *participació de casament* be more usual? Is "aviseu-nos
    com més aviat millor" natural?
    **Answer:**

27. **Children FAQ answer** (`faq.items.children.content`): "els bessons Emy i Gabriel"
    (the couple's twins): fine? For the meal I used *àpat* (French *repas*) and "quin menú
    prendran (infantil o d'adult)": natural?
    **Answer:**

28. **RSVP FAQ answer** (`faq.items.rsvp.content`): the link text at the end is the
    French title of the Google Form ("Formulaire mariage Laurie & Simon - juillet 2027"), kept
    as-is in every language because the form itself is only in French. Is "Hauríeu d'haver
    rebut" natural?
    **Answer:**

29. **Dietary restrictions FAQ answer** (`faq.items.dietaryRestrictions.content`): *menú
    omnívor* (as opposed to vegetarian): natural, or would *menú clàssic* / *menú amb carn* be
    better? Is *p. ex.* the right abbreviation? Is "indiqueu-nos-ho al formulari" (French
    *merci de nous l'indiquer dans le formulaire*) natural?
    **Answer:**

30. **Parking FAQ answer** (`faq.items.parking.content`): "a prop de l'ajuntament de Fuilla"
    (French *mairie*): right word for a small village's town hall?
    **Answer:**

31. **Photos FAQ answer** (`faq.items.photos.content`): "aplicació mòbil per determinar"
    (French *à déterminer*, not decided yet): is *per determinar* right, or *encara per
    decidir*?
    **Answer:**

32. **Our story** (`ourStory.paragraphs.0`–`.2`): a short, personal and slightly poetic text.
    Several doubts:
    - **"els castells boirosos d'Escòcia"**, **"les planes nevades del Quebec"**, **"les llums
      de París"**: natural? *del Quebec* (with article) or *de Quebec*?
    - **"s'escriu a quatre mans i amb dos petits cors més"** (French *s'écrit à quatre mains
      et deux petits cœurs de plus*, a nod to the couple's twins): does *a quatre mans* work in
      Catalan the way it does in French, and does the "two more little hearts" image still read?
    - **"Que aquest dia estigui a l'altura de l'alegria que ens doneu"** (French *Que ce jour
      soit à la hauteur de la joie que vous nous apportez*): natural, or would *sigui digne de*
      be better?
    - **"i que sigueu molts a acompanyar-nos"** (French *que vous soyez nombreux à nous y
      rejoindre*): this may be a gallicism. Would *i esperem que vingueu ben nombrosos* or
      *que hi siguem tots* sound more natural?
    - Guests are addressed as *vosaltres* (see question 2).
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
| `ourStory.title` | Our Story | Notre histoire | La nostra història |
| `ourStory.photoAlt` | Laurie and Simon embracing, black and white portrait | Laurie et Simon enlacés, portrait en noir et blanc | La Laurie i el Simon abraçats, retrat en blanc i negre |
| `ourStory.paragraphs.0` | From the misty castles of Scotland to the snowy plains of Quebec, by way of the lights of Paris, we have built our life step by step. Each step brought us a little closer, until it led us here. | Des châteaux embrumés d'Écosse aux plaines enneigées du Québec, en passant par les lumières de Paris, nous avons construit notre vie pas à pas. Chaque étape nous a rapprochés un peu plus, jusqu'à nous mener ici. | Dels castells boirosos d'Escòcia a les planes nevades del Quebec, passant per les llums de París, hem construït la nostra vida pas a pas. Cada etapa ens ha apropat una mica més, fins a portar-nos aquí. |
| `ourStory.paragraphs.1` | Today, we write our story together, now with two more little hearts. It felt only natural to seal this love by celebrating it by your side. | Aujourd'hui, notre histoire s'écrit à quatre mains et deux petits cœurs de plus. Il nous a semblé tout naturel de sceller cet amour en le célébrant à vos côtés. | Avui, la nostra història s'escriu a quatre mans i amb dos petits cors més. Ens ha semblat ben natural segellar aquest amor celebrant-lo al vostre costat. |
| `ourStory.paragraphs.2` | May this day live up to the joy you bring us, and may many of you join us there. From the bottom of our hearts, thank you, each and every one of you: we can't wait to share these moments together. | Que ce jour soit à la hauteur de la joie que vous nous apportez, et que vous soyez nombreux à nous y rejoindre. Du fond du cœur, merci à chacun d'entre vous : nous avons hâte de partager ces moments ensemble. | Que aquest dia estigui a l'altura de l'alegria que ens doneu, i que sigueu molts a acompanyar-nos. De tot cor, gràcies a cadascun de vosaltres: tenim moltes ganes de compartir aquests moments amb vosaltres. |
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
| `faq.items.plusOne.content` | Plus-ones were already taken into account when the wedding invitations were sent. If you notice we've missed someone, please let us know as soon as possible! | Les accompagnants ont déjà été comptés lors de l'envoi des faire-parts de mariage. Si vous constatez un oubli, merci de nous prévenir au plus vite ! | Els acompanyants ja es van tenir en compte en enviar les invitacions de casament. Si observeu algun oblit, aviseu-nos com més aviat millor! |
| `faq.items.children.title` | Are children welcome at the wedding? | Les enfants sont-ils les bienvenus ? | Els infants són benvinguts al casament? |
| `faq.items.children.content` | Yes, of course, children are invited to the wedding. It will also be a chance to meet the twins, Emy and Gabriel ☺️. When you RSVP for the meal, please let us know how many children will be coming and which menu they will have (kids' or adult). | Oui, bien sûr, les enfants sont conviés au mariage. Ce sera également l'occasion de rencontrer les jumeaux Emy et Gabriel ☺️. Lorsque vous confirmerez votre présence au repas, merci de nous indiquer le nombre d'enfants qui seront présents ainsi que leur menu (enfant ou adulte). | Sí, és clar, els infants estan convidats al casament. També serà l'ocasió de conèixer els bessons Emy i Gabriel ☺️. Quan confirmeu la vostra assistència a l'àpat, indiqueu-nos quants infants vindran i quin menú prendran (infantil o d'adult). |
| `faq.items.rsvp.title` | What's the best way to RSVP, and by when? | Comment confirmer ma présence, et avant quelle date ? | Com puc confirmar l'assistència, i fins quan? |
| `faq.items.rsvp.content` | You should have received a wedding invitation with a link to a Google Forms form. Either way, you can use this link to RSVP: <a href="https://forms.gle/vCCAnLdwyc31Q94t8" target="_blank" rel="noopener noreferrer">Formulaire mariage Laurie & Simon - juillet 2027 🤍</a>. | Vous devriez avoir reçu un faire-part de mariage avec un lien vers un formulaire Google Forms. Dans tous les cas, vous pouvez utiliser ce lien pour confirmer votre présence : <a href="https://forms.gle/vCCAnLdwyc31Q94t8" target="_blank" rel="noopener noreferrer">Formulaire mariage Laurie & Simon - juillet 2027 🤍</a>. | Hauríeu d'haver rebut una invitació de casament amb un enllaç a un formulari de Google Forms. En qualsevol cas, podeu fer servir aquest enllaç per confirmar la vostra assistència: <a href="https://forms.gle/vCCAnLdwyc31Q94t8" target="_blank" rel="noopener noreferrer">Formulaire mariage Laurie & Simon - juillet 2027 🤍</a>. |
| `faq.items.dietaryRestrictions.title` | Will there be options for dietary restrictions? | Y aura-t-il des options pour les régimes alimentaires particuliers ? | Hi haurà opcions per a dietes especials o restriccions alimentàries? |
| `faq.items.dietaryRestrictions.content` | We offer two menu options: an omnivore menu and a vegetarian menu. If you have more specific dietary restrictions (e.g. gluten intolerance, allergies, etc.), please let us know in the form. | Nous proposons deux choix de menu : un menu omnivore et un menu végétarien. Si vous avez des restrictions alimentaires plus précises (p. ex. intolérance au gluten, allergies, etc.), merci de nous l'indiquer dans le formulaire. | Oferim dos menús: un menú omnívor i un menú vegetarià. Si teniu restriccions alimentàries més concretes (p. ex. intolerància al gluten, al·lèrgies, etc.), indiqueu-nos-ho al formulari. |
| `faq.items.parking.title` | Is there parking available near the venue? | Y a-t-il un parking à proximité du lieu ? | Hi ha aparcament a prop del lloc? |
| `faq.items.parking.content` | There is a large parking lot near the Fuilla town hall. | Il y a un grand parking proche de la mairie de Fuilla. | Hi ha un gran aparcament a prop de l'ajuntament de Fuilla. |
| `faq.items.photos.title` | Can I take photos during the ceremony? | Puis-je prendre des photos pendant la cérémonie ? | Puc fer fotos durant la cerimònia? |
| `faq.items.photos.content` | You can take as many photos as you like during the wedding. You'll also be able to share all your photos in real time using the QR codes placed on every table (mobile app to be confirmed). | Vous pourrez prendre toutes les photos que vous voudrez lors du mariage. Vous aurez également la possibilité de partager toutes vos photos en temps réel grâce aux QR codes disposés sur toutes les tables (application mobile à déterminer). | Podreu fer totes les fotos que vulgueu durant el casament. També podreu compartir totes les vostres fotos en temps real gràcies als codis QR que hi haurà a totes les taules (aplicació mòbil per determinar). |
| `faq.items.weddingGift.title` | How to contribute to the wedding gift? | Comment contribuer au cadeau de mariage ? | Com podem contribuir al regal de noces? |
| `faq.items.weddingGift.content.0` | Your presence is truly the best gift we could ask for | Votre présence est vraiment le plus beau cadeau que nous puissions espérer. | La vostra presència és, de debò, el millor regal que podríem desitjar. |
| `faq.items.weddingGift.content.1` | But if you feel called to give a little something, a contribution to our wedding fund would mean so much (link to the fund coming soon). Thank you for being part of this milestone with us. | Mais si le cœur vous en dit, une participation à notre cagnotte nous toucherait énormément (lien de la cagnotte bientôt disponible). Merci de faire partie de cette étape si importante avec nous. | Però si us ve de gust, una aportació a la nostra guardiola ens faria moltíssima il·lusió (l'enllaç a la guardiola estarà disponible aviat). Gràcies per formar part d’aquest moment tan important amb nosaltres. |
| `comingSoon.message` | We're still working on this part — check back soon! | Nous préparons encore cette partie, revenez bientôt ! | Encara estem preparant aquesta part, torneu aviat! |
