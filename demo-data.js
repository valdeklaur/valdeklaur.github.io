// Näidistooted. Kasutatakse AINULT siis, kui config.js failis pole API_URL-i.
// Kui pood on Google Sheetsiga ühendatud, ei kasutata seda faili üldse.
(function () {
  function im(n) { return 'demo/' + n + '.png'; }
  function vid(n) { return 'demo/' + n + '.mp4'; }

  window.DEMO_SETTINGS = {
    valdek_nimi: 'Valdek Laur',
    liina_nimi: 'Liina Le Laur',
    tutvustus: 'Ehted, toaehted, piparkoogivormid ja mängud – tehtud kahe inimese käe ja südamega.',
    kategooriad: 'Ehted, Toaehted, Piparkoogivormid, Mängud',
    saatmistasu: 3.5,
    tasuta_saatmine_alates: 60,
    saaja_nimi: 'Valdek Laur',
    iban: 'EE00 0000 0000 0000 0000',
    makse_tahtaeg_paevi: 5,
    makse_lisainfo: 'Saadame paki teele pärast makse laekumist.'
  };

  var T = 'NÄIDISTEKST. ';
  var E = 'Ehted', K = 'Toaehted', P = 'Piparkoogivormid', M = 'Mängud';
  window.DEMO_PRODUCTS = [
    { id: 'e1', store: 'valdek', category: E, title: 'Orbiit', price: 89, stock: 1, description: T + 'Hõbedane ripats, mille sees tiirleb väike kera. Ainueksemplar.\n\nLäbimõõt 38 mm, kett 45 cm.', images: [im('v-orbiit'), im('v-orbiit-2')], video: vid('v-orbiit') },
    { id: 'e2', store: 'liina', category: E, title: 'Päikesesära', price: 42, stock: 5, description: T + 'Kuldsed päikesekujulised kõrvarõngad emailiga keskosaga.', images: [im('l-paike'), im('l-paike-2')], video: vid('l-paike') },
    { id: 'e3', store: 'valdek', category: E, title: 'Signaal', price: 64, stock: 3, description: T + 'Pikad kõrvarõngad peente märgijoontega.', images: [im('v-signaal')] },
    { id: 'e4', store: 'liina', category: E, title: 'Bumerang', price: 48, stock: 2, description: T + 'Kaelakee oliivrohelise bumerangi ja kolme värvilise täpiga.', images: [im('l-bumerang')] },
    { id: 'e5', store: 'valdek', category: E, title: 'Monoliit', price: 72, stock: 1, description: T + 'Sõrmus, mille peal seisab tume monoliit. Mõõt 17.', images: [im('v-monoliit'), im('v-monoliit-2')], video: vid('v-monoliit') },
    { id: 'e6', store: 'liina', category: E, title: 'Kirss', price: 35, stock: 1, description: T + 'Kuldne sõrmus tomatipunase klaashelmega. Ainueksemplar.', images: [im('l-kirss')] },
    { id: 'e7', store: 'liina', category: E, title: 'Laine', price: 39, stock: 3, description: T + 'Petrooleumsinine käevõru sinepikollase lainega.', images: [im('l-laine')] },

    { id: 'k1', store: 'liina', category: K, title: 'Aatom', price: 79, stock: 1, description: T + 'Mid-century stiilis seinakell. Läbimõõt 60 cm.', images: [im('l-aatom'), im('l-aatom-2')], video: vid('l-aatom') },
    { id: 'k2', store: 'liina', category: K, title: 'Kuldkala', price: 55, stock: 2, description: T + 'Keraamiline vaas triipudega. Kõrgus 24 cm.', images: [im('l-kuldkala')] },
    { id: 'k3', store: 'valdek', category: K, title: 'Pulsar', price: 45, stock: 4, description: T + 'Küünlajalg tumedast metallist ja hõbedase rõngaga.', images: [im('v-pulsar')] },
    { id: 'k4', store: 'liina', category: K, title: 'Kõrvits', price: 29, stock: 0, description: T + 'Tomatipunane kauss. See eksemplar on müüdud.', images: [im('l-korvits')] },

    { id: 'p1', store: 'valdek', category: P, title: 'Täht', price: 9, stock: 20, description: T + 'Roostevabast terasest piparkoogivorm. Laius 8 cm.', images: [im('p-taht')] },
    { id: 'p2', store: 'liina', category: P, title: 'Südames', price: 9, stock: 15, description: T + 'Südamekujuline piparkoogivorm. Laius 7 cm.', images: [im('p-sudames')] },
    { id: 'p3', store: 'valdek', category: P, title: 'Majake', price: 11, stock: 10, description: T + 'Majakese vorm koos uksega. Kõrgus 9 cm.', images: [im('p-majake')] },
    { id: 'p4', store: 'liina', category: P, title: 'Piparkoogimees', price: 10, stock: 12, description: T + 'Klassikaline piparkoogimees. Kõrgus 10 cm.', images: [im('p-mehike')] },
    { id: 'p5', store: 'valdek', category: P, title: 'Kuusk', price: 10, stock: 0, description: T + 'Kuusevorm. Sel aastal läbi müüdud.', images: [im('p-kuusk')] },

    { id: 'm1', store: 'valdek', category: M, title: 'Triibumäng', price: 34, stock: 6, description: T + 'Lauamäng 2–4 mängijale, alates 7. eluaastast.', images: [im('m-lauamang')] },
    { id: 'm2', store: 'liina', category: M, title: 'Vurr', price: 18, stock: 8, description: T + 'Triibuline puidust vurr.', images: [im('m-vurr')], video: vid('m-vurr') },
    { id: 'm3', store: 'liina', category: M, title: 'Pusle', price: 22, stock: 4, description: T + '120-tükiline pusle retrovärvides.', images: [im('m-pusle')] },
    { id: 'm4', store: 'valdek', category: M, title: 'Mälumäng', price: 16, stock: 9, description: T + '32 kaardiga mälumäng.', images: [im('m-kaardid')] }
  ].map(function (p, i) { p.order = i + 1; return p; });
})();
