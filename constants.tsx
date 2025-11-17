import type { Recipe, InventoryCategory } from './types';

export const recipes: Recipe[] = [
  {
    id: 'tempe-mendoan',
    name: 'Tempe Mendoan',
    category: 'Cemilan',
    image: 'https://www.masakapahariini.com/wp-content/uploads/2018/11/tempe-mendoan-780x440.jpg',
    ingredients: [
      '1 papan tempe (iris tipis lebar)',
      '5 sdm tepung terigu',
      '1 sdm tepung beras',
      '2 siung bawang putih (haluskan)',
      '1 batang daun bawang (iris)',
      '1/2 sdt ketumbar bubuk',
      'Garam & kaldu bubuk secukupnya',
      'Air secukupnya',
    ],
    instructions: [
      'Campur semua bahan jadi adonan sedang, tidak terlalu cair.',
      'Celupkan tempe ke dalam adonan.',
      'Goreng sebentar dalam minyak panas, jangan terlalu kering.',
      'Angkat dan sajikan dengan cabai rawit.',
    ],
    price: 5000,
  },
  {
    id: 'caramel-toast',
    name: 'Caramel Toast',
    category: 'Cemilan',
    image: 'https://kirbiecravings.com/wp-content/uploads/2020/03/hong-kong-french-toast-5.jpg',
    ingredients: ['5 lembar roti tawar', 'Margarin', 'Gula pasir'],
    instructions: [
      'Olesi roti tawar dengan margarin di kedua sisi hingga rata.',
      'Taburi gula pasir di salah satu sisinya.',
      'Panggang hingga matang.',
      'Caramel toast siap disajikan.',
    ],
  },
  {
    id: 'klepon',
    name: 'Klepon Gula Merah',
    category: 'Dessert',
    image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/3/34/Klepon_snack_from_Indonesia.jpg/640px-Klepon_snack_from_Indonesia.jpg',
    ingredients: [
      '270 gr tepung ketan putih',
      '60 gr tepung beras putih',
      '60 gr gula merah (sisir)',
      '1 butir kelapa segar (parut)',
      '1 sdt garam',
      '2 lembar daun pandan',
      '2 sdt pasta pandan',
      '200 ml air',
    ],
    instructions: [
      'Campur tepung ketan, tepung beras, garam, dan pasta pandan. Tuang air sedikit demi sedikit sambil diuleni hingga kalis.',
      'Ambil sedikit adonan, pipihkan, isi dengan gula merah, lalu bulatkan.',
      'Rebus dalam air mendidih hingga mengapung. Angkat dan tiriskan.',
      'Gulingkan di atas kelapa parut yang sudah dikukus dengan garam dan daun pandan.',
      'Klepon siap disajikan.',
    ],
  },
  {
    id: 'capcay',
    name: 'Capcay Sayur Bakso',
    category: 'Makanan',
    image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/e/e3/Cap_cay_kuah.jpg/640px-Cap_cay_kuah.jpg',
    ingredients: [
        '1 bonggol sawi putih', '2 buah wortel', '2 bonggol pakcoy', 'Bakso sapi secukupnya', '2 batang bawang prei', '3 siung bawang putih', '1/2 siung bawang bombai', '1 sdm saus tiram', '1 sdm kecap asin', '1 sdt gula pasir', '1/2 sdt lada bubuk', '1 sdm tepung maizena', 'Air secukupnya', 'Minyak goreng'
    ],
    instructions: [
        'Potong sayur & bakso sesuai selera.', 'Cincang baput & bombai lalu tumis sampai agak kecoklatan.', 'Masukkan wortel, beri air secukupnya, masak sampai agak lunak.', 'Masukkan sawi putih, pakcoy, bawang prei & bakso, masak sampai lunak.', 'Bumbui dengan saus tiram, kecap asin, gula, lada & kaldu bubuk.', 'Larutkan tepung maizena dengan sedikit air, lalu tambah ke masakan.', 'Masak sebentar sampai kuah mengental, lalu siap disajikan.'
    ]
  },
  {
    id: 'ayam-crispy',
    name: 'Ayam Goreng Crispy',
    category: 'Makanan',
    image: 'https://images.unsplash.com/photo-1626645737590-b6a55b64c39a?q=80&w=300&h=200&fit=crop',
    ingredients: [
        '200gr paha ayam (fillet)', '1 siung bawang putih', '1 sdm kecap asin', '1/2 sdt lada bubuk', '7 sdm tepung bumbu instan', '5 sdm tepung terigu', 'Air secukupnya', 'Minyak goreng'
    ],
    instructions: [
        'Potong ayam bentuk dadu kecil atau sesuai selera.', 'Marinasi ayam dengan bawang putih halus, lada bubuk, & kecap asin, diamkan ± 10 menit.', 'Buat adonan tepung basah dengan mencampur 2sdm tepung bumbu & sedikit air.', 'Buat adonan tepung kering dengan mencampur 5sdm tepung bumbu & 5 sdm tepung terigu.', 'Celupkan ayam ke tepung basah, lalu ke tepung kering (ulangi 2x jika ingin lapisan luarnya tebal).', 'Goreng dengan api sedang hingga golden brown.'
    ],
    price: 8000,
  },
  {
    id: 'udang-jimbaran',
    name: 'Udang Saus Jimbaran',
    category: 'Makanan',
    image: 'https://img.kurio.network/x0-L-dIYh595NZZ3fFvE4yVHYeQ=/1200x1200/filters:quality(80)/https://kurio-img.kurioapps.com/21/04/20/8b8e612c-5645-4235-9831-50d453883a4a.jpeg',
    ingredients: [
        '10 Bawang merah', '3 Bawang Putih', '1/2 bawang bombay', '4 cabe merah besar', 'Cabe rawit sesuai selera', '1 ruas jahe', 'Kunyit', 'Terasi', 'Saus tiram', 'Saus tomat', 'Kecap'
    ],
    instructions: [
        'Haluskan semua bumbu.', 'Tumis bumbu yang sudah dihaluskan sampai harum.', 'Berikan air.', 'Masukkan saus tomat, saus tiram, kecap dan penyedap rasa.', 'Masukkan udang nya.', 'Masak hingga matang, udang siap disajikan.'
    ]
  },
   {
    id: 'brownies',
    name: 'Brownies',
    category: 'Premium',
    image: 'https://images.unsplash.com/photo-1606890737304-57a1ca8a5b62?q=80&w=300&h=200&fit=crop',
    ingredients: [
        '150 g cokelat dark, cincang', '100 g mentega tawar', '150 g gula pasir', '2 butir telur', '1/2 sdt ekstrak vanila', '100 g tepung terigu', '3 sdm cokelat bubuk', '1/4 sdt garam'
    ],
    instructions: [
        'Lelehkan cokelat dan mentega dengan cara ditim atau microwave, aduk rata lalu sisihkan.', 'Dalam wadah lain, kocok telur, gula, dan vanila hingga larut dan agak mengembang.', 'Tuang campuran cokelat leleh ke dalam adonan telur, aduk rata.', 'Ayak tepung, cokelat bubuk, dan garam, lalu masukkan ke adonan. Aduk hingga semua tercampur rata.', 'Tuang adonan ke loyang yang sudah dialasi baking paper. Panggang di oven suhu 180°C selama 25-30 menit.', 'Dinginkan, potong-potong sesuai selera.'
    ],
    price: 12000,
  },
  {
    id: 'puding-oreo',
    name: 'Puding Oreo Coklat',
    category: 'Premium',
    image: 'https://www.southernliving.com/thmb/9I7X25A8-r6wz-Ok2lti8s25m3M=/1500x0/filters:no_upscale():max_bytes(150000):strip_icc()/Southern-Living-Oreo-Pudding-034-4x3-3c224202a5c149d6a782a17081734685.jpg',
    ingredients: [
        'Lapisan 1: 1 bks agar-agar plain', '10 keping biskuit Oreo', '1 bks santan instan', 'Gula pasir secukupnya', 'Sejumput garam', 'Air sesuai takaran agar-agar', 'Lapisan 2: 1 bks agar-agar plain', '1 bks santan instan', '2 bks SKM cokelat', 'Gula pasir secukupnya', 'Air'
    ],
    instructions: [
        'Masak semua bahan lapisan 1 (kecuali Oreo) hingga mendidih.', 'Susun Oreo di dasar wadah, tuang adonan lapisan 1 perlahan, biarkan dingin.', 'Setelah lapisan 1 agak mengeras, masak semua bahan lapisan 2 hingga mendidih.', 'Tuang perlahan di atas lapisan 1.', 'Biarkan dingin lalu masukkan ke kulkas.'
    ],
    price: 10000,
  },
   {
    id: 'es-cendol',
    name: 'Es Cendol Kecebong',
    category: 'Dessert',
    image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/4/46/Es_cendol.jpg/520px-Es_cendol.jpg',
    ingredients: [
        '120 gr gula aren', '1 lembar daun pandan', '1/4 sdt vanili', '50 ml air', '1 bungkus bubble jelly', '1 bungkus cendol kecebong', '1 kaleng susu evaporasi', 'Es batu secukupnya'
    ],
    instructions: [
        'Masukkan gula aren, daun pandan, vanili dan, 50 ml air kedalam panci lalu masak sampai larut, sisihkan.', 'Siapkan wadah, masukkan bubble jelly, cendol kecebong, susu evaporasi, gula merah cair yang sudah disaring, aduk rata.', 'Siapkan gelas, beri es batu dan masukkan es cendol kecebong kedalam gelas lalu sajikan.'
    ]
  },
  {
    id: 'salmon-teriyaki',
    name: 'Salmon Teriyaki',
    category: 'Premium',
    image: 'https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?q=80&w=300&h=200&fit=crop',
    ingredients: [
        '2 potong salmon fillet (200g)', '2 sdm kecap asin (shoyu)', '2 sdm mirin', '1 sdm sake', '1 sdm gula pasir', '1 sdt jahe parut', 'Minyak sayur', 'Biji wijen untuk taburan'
    ],
    instructions: [
        'Campurkan kecap asin, mirin, sake, gula, dan jahe parut dalam mangkuk untuk saus teriyaki.', 'Panaskan minyak di wajan. Masak salmon dengan kulit di bawah hingga renyah, sekitar 4-5 menit.', 'Balik salmon, masak 2-3 menit. Tuang saus teriyaki ke wajan.', 'Masak sambil menyiram salmon dengan saus hingga mengental dan meresap.', 'Sajikan dengan taburan biji wijen.'
    ],
    price: 55000,
  },
  {
    id: 'beef-wellington',
    name: 'Beef Wellington',
    category: 'Premium',
    image: 'https://images.unsplash.com/photo-1625624131236-a149a46a1f10?q=80&w=300&h=200&fit=crop',
    ingredients: [
        '500g beef tenderloin', 'Garam dan lada hitam', '2 sdm minyak zaitun', '400g jamur champignon, cincang halus', '50g mentega', '1 siung bawang putih, cincang', '8 lembar prosciutto', '1 lembar puff pastry', '1 kuning telur, kocok'
    ],
    instructions: [
        'Bumbui daging dengan garam dan lada. Tumis dengan minyak panas di semua sisi hingga kecoklatan, angkat dan dinginkan.', 'Tumis jamur dengan mentega dan bawang putih hingga kering (duxelles). Dinginkan.', 'Letakkan prosciutto di atas plastic wrap. Olesi dengan duxelles jamur. Letakkan daging di atasnya, lalu gulung rapat.', 'Bungkus gulungan daging dengan puff pastry. Olesi dengan kuning telur.', 'Panggang di oven 200°C selama 20-25 menit hingga pastry keemasan.', 'Istirahatkan 10 menit sebelum diiris.'
    ],
    price: 25000,
  },
  {
    id: 'lobster-thermidor',
    name: 'Lobster Thermidor',
    category: 'Premium',
    image: 'https://www.allrecipes.com/thmb/H-kfr-3L1p5hY-52x3lTAvVzL-Y=/1500x0/filters:no_upscale():max_bytes(150000):strip_icc()/228943-LobsterThermidor-ddmfs-4X3-0478-f35133d1c34e402e97441a12e2f64603.jpg',
    ingredients: [
      '2 ekor lobster', '1/4 cangkir mentega', '1/4 cangkir tepung serbaguna', '1 cangkir susu', '2 sdm sherry kering', '1 sdt moster Dijon', 'Garam dan lada secukupnya', '1/2 cangkir keju Gruyere parut', 'Paprika untuk hiasan'
    ],
    instructions: [
      'Rebus lobster selama 8-10 menit. Belah dua dan ambil dagingnya. Potong-potong daging.', 'Lelehkan mentega di wajan, masukkan tepung dan aduk hingga menjadi adonan roux.', 'Secara bertahap, masukkan susu sambil terus diaduk hingga saus mengental.', 'Tambahkan sherry, moster, garam, dan lada. Masukkan daging lobster.', 'Isi kembali cangkang lobster dengan campuran tersebut.', 'Taburi dengan keju Gruyere dan sedikit paprika.', 'Panggang di bawah broiler selama 3-5 menit hingga keemasan.'
    ],
    price: 75000,
  },
  {
    id: 'truffle-pasta',
    name: 'Creamy Truffle Pasta',
    category: 'Premium',
    image: 'https://images.unsplash.com/photo-1595295333158-4742f28fbd85?q=80&w=300&h=200&fit=crop',
    ingredients: [
      '200g pasta tagliatelle', '1 sdm minyak zaitun', '2 siung bawang putih, cincang halus', '1 cangkir krim kental', '1/4 cangkir keju Parmesan parut', '1 sdm minyak truffle hitam', 'Garam dan lada hitam secukupnya', 'Irisan truffle segar untuk hiasan (opsional)'
    ],
    instructions: [
      'Masak pasta sesuai petunjuk kemasan. Tiriskan, simpan sedikit air rebusan pasta.', 'Panaskan minyak zaitun di wajan, tumis bawang putih hingga harum.', 'Tuangkan krim kental dan didihkan. Masak hingga sedikit mengental.', 'Masukkan keju Parmesan, aduk hingga meleleh dan saus menjadi lembut.', 'Angkat dari api, lalu masukkan minyak truffle, garam, dan lada.', 'Masukkan pasta yang sudah matang ke dalam saus, aduk rata. Tambahkan air rebusan pasta jika terlalu kental.', 'Sajikan segera dengan hiasan irisan truffle segar.'
    ],
    price: 60000,
  }
];

export const inventoryItems: InventoryCategory[] = [
    {
        name: 'BUAH-BUAHAN',
        items: [
            { name: 'Apel', quantity: 2, unit: '' },
            { name: 'Anggur', quantity: 2, unit: '' },
            { name: 'Pisang', quantity: 2, unit: '' },
            { name: 'Durian', quantity: 2, unit: '' },
            { name: 'Mangga', quantity: 2, unit: '' },
        ]
    },
    {
        name: 'SAYUR-SAYURAN',
        items: [
            { name: 'Sawi', quantity: 2, unit: '' },
            { name: 'Bayam Hijau', quantity: 2, unit: '' },
            { name: 'Brokoli', quantity: 2, unit: '' },
            { name: 'Tomat', quantity: 2, unit: '' },
            { name: 'Buncis', quantity: 2, unit: '' },
        ]
    },
    {
        name: 'ALAT DAPUR',
        items: [
            { name: 'Pisau', quantity: 2, unit: '' },
            { name: 'Talenan', quantity: 2, unit: '' },
            { name: 'Gunting', quantity: 2, unit: '' },
            { name: 'Wajan', quantity: 2, unit: '' },
            { name: 'Gas', quantity: 2, unit: '' },
        ]
    }
];
