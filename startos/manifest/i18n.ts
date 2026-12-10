export const short = {
  en_US: 'See every bitcoin entry on the price chart, with your average cost',
  es_ES:
    'Cada entrada de bitcoin sobre la gráfica del precio, con tu precio medio',
  de_DE:
    'Jeder Bitcoin-Zugang im Kursdiagramm, mit deinem Durchschnittspreis',
  pl_PL: 'Każdy zakup bitcoina na wykresie ceny, z Twoją średnią ceną',
  fr_FR:
    'Chaque entrée de bitcoin sur le graphique du prix, avec votre prix moyen',
}

export const long = {
  en_US:
    'Orange Dots takes an xpub, an output descriptor (multisig included) or single addresses and draws every bitcoin entry as an orange dot on the price chart, with your average cost and your return. It is watch-only and never asks for private keys. Addresses are derived in your browser, so the xpub never reaches the server. On StartOS, addresses are looked up in your own Mempool, Fulcrum or Electrs, and prices come from your Mempool. Optional test networks go through Tor.',
  es_ES:
    'Orange Dots toma una xpub, un descriptor (también multifirma) o direcciones sueltas y dibuja cada entrada de bitcoin como un punto naranja sobre la gráfica del precio, con tu precio medio y tu rentabilidad. Es de solo lectura y nunca pide claves privadas. Las direcciones se derivan en tu navegador, así que la xpub nunca llega al servidor. En StartOS, las direcciones se consultan en tu propio Mempool, Fulcrum o Electrs, y los precios salen de tu Mempool. Las redes de prueba, opcionales, van por Tor.',
  de_DE:
    'Orange Dots nimmt einen xpub, einen Output-Deskriptor (auch Multisig) oder einzelne Adressen und zeichnet jeden Bitcoin-Zugang als orangefarbenen Punkt in das Kursdiagramm, mit deinem Durchschnittspreis und deiner Rendite. Es liest nur und fragt nie nach privaten Schlüsseln. Adressen werden in deinem Browser abgeleitet, der xpub erreicht den Server also nie. Auf StartOS werden Adressen in deinem eigenen Mempool, Fulcrum oder Electrs abgefragt, die Preise kommen von deinem Mempool. Optionale Testnetzwerke laufen über Tor.',
  pl_PL:
    'Orange Dots przyjmuje xpub, deskryptor (także multisig) lub pojedyncze adresy i rysuje każde wejście bitcoina jako pomarańczową kropkę na wykresie ceny, z Twoją średnią ceną i stopą zwrotu. Działa tylko do odczytu i nigdy nie prosi o klucze prywatne. Adresy są wyprowadzane w przeglądarce, więc xpub nigdy nie trafia na serwer. W StartOS adresy są wyszukiwane we własnym Mempool, Fulcrum lub Electrs, a ceny pochodzą z Twojego Mempool. Opcjonalne sieci testowe korzystają z Tor.',
  fr_FR:
    "Orange Dots prend une xpub, un descripteur (multisig compris) ou des adresses seules et dessine chaque entrée de bitcoin comme un point orange sur le graphique du prix, avec votre prix moyen et votre rendement. L'application est en lecture seule et ne demande jamais de clés privées. Les adresses sont dérivées dans votre navigateur : la xpub n'atteint jamais le serveur. Sur StartOS, les adresses sont recherchées dans votre propre Mempool, Fulcrum ou Electrs, et les prix viennent de votre Mempool. Les réseaux de test, optionnels, passent par Tor.",
}

export const mempoolDescription = {
  en_US:
    'Provides prices and transaction links, and address lookups unless you choose Fulcrum or Electrs.',
  es_ES:
    'Da los precios y los enlaces a las transacciones, y las consultas de direcciones salvo que elijas Fulcrum o Electrs.',
  de_DE:
    'Liefert Preise und Transaktionslinks sowie Adressabfragen, sofern du nicht Fulcrum oder Electrs wählst.',
  pl_PL:
    'Dostarcza ceny i linki do transakcji oraz wyszukiwanie adresów, chyba że wybierzesz Fulcrum lub Electrs.',
  fr_FR:
    "Fournit les prix et les liens de transaction, ainsi que les recherches d'adresses sauf si vous choisissez Fulcrum ou Electrs.",
}

export const fulcrumDescription = {
  en_US: 'Answers address lookups when chosen in Configure.',
  es_ES:
    'Responde a las consultas de direcciones si lo eliges en Configurar.',
  de_DE: 'Beantwortet Adressabfragen, wenn in Konfigurieren gewählt.',
  pl_PL: 'Odpowiada na zapytania o adresy, jeśli wybrano w Konfiguruj.',
  fr_FR: "Répond aux recherches d'adresses si choisi dans Configurer.",
}

export const electrsDescription = {
  en_US: 'Answers address lookups when chosen in Configure.',
  es_ES:
    'Responde a las consultas de direcciones si lo eliges en Configurar.',
  de_DE: 'Beantwortet Adressabfragen, wenn in Konfigurieren gewählt.',
  pl_PL: 'Odpowiada na zapytania o adresy, jeśli wybrano w Konfiguruj.',
  fr_FR: "Répond aux recherches d'adresses si choisi dans Configurer.",
}

export const torDescription = {
  en_US: 'Carries test-network lookups, when test networks are turned on.',
  es_ES: 'Lleva las consultas de las redes de prueba, si están activadas.',
  de_DE: 'Überträgt Testnetz-Abfragen, wenn Testnetzwerke aktiviert sind.',
  pl_PL: 'Przesyła zapytania sieci testowych, gdy są włączone.',
  fr_FR:
    "Transporte les recherches des réseaux de test, lorsqu'ils sont activés.",
}
