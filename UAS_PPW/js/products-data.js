// Data perlengkapan sewa yang akan muncul di dropdown pilihan produk
const PRODUCTS = [
    { 
      id: 1, 
      name: 'Tenda Dome 4P Premium', 
      desc: 'Tenda lapisan ganda andalan pendaki tipe waterproof.', 
      price: 35000, 
      rating: 4.9, 
      img: 'https://antarestar.com/wp-content/uploads/2021/01/Tenda-Camping-200-x-200-1.png', 
      category: 'tenda', 
      categoryLabel: 'Tenda' 
    },
    { 
      id: 2, 
      name: 'Carrier Arei 60L', 
      desc: 'Sangat kokoh dengan bantalan punggung super empuk.', 
      price: 25000, 
      rating: 4.8, 
      img: 'https://www.static-src.com/wcsstore/Indraprastha/images/catalog/full//catalog-image/84/MTA-151043132/br-m036969-04893_tas-keril-eiger-ecosavior-45-liter-rucksack-carrier-white-tas-gunung_full01-59428cea.jpg', 
      category: 'tas', 
      categoryLabel: 'Tas' },
    { 
      id: 3, name: 'Jaket Gunung Gorpcore', desc: 'Menahan angin kencang dan suhu ekstrem puncak gunung.', price: 20000, rating: 4.7, img: 'https://www.static-src.com/wcsstore/Indraprastha/images/catalog/full/catalog-image/97/MTA-169036224/brd-60517_credifox-jaket-gunung-gorpcore-puffer-jacket-gelembung-bahan-cire_full17-ee8ee64a.jpg', category: 'pakaian', categoryLabel: 'Pakaian' },
    { id: 4, name: 'Cooking Set & Kompor Portable', desc: 'Paket nesting dan kompor untuk memasak praktis.', price: 45000, rating: 4.6, img: 'https://www.static-src.com/wcsstore/Indraprastha/images/catalog/full/catalog-image/104/MTA-56585029/no-brand_paket-kompor-gunung-kotak-cooking-set-outdoor-nesting-ds-200-sy-200_full01.jpg', category: 'memasak', categoryLabel: 'Memasak' },
    { id: 5, name: 'Lampu Tenda', desc: 'Untuk penerangan sekitar tenda', price: 9000, rating: 4.6, img: 'https://antarestar.com/wp-content/uploads/2022/08/LAMPU-BAPAO-min.png', category: 'aksesori', categoryLabel: 'Aksesoris'},
    { id: 6, name: 'Tenda Camping 4 Orang', desc: 'Tenda dengan ukuran 200cm x 200cm.', price: 45000, rating: 4.9, img: 'https://media.dinomarket.com/docs/imgTD/2022-03/_SMine_1647922162858_220322110323_xl.jpg', category: 'tenda', categoryLabel: 'Tenda' },
    { id: 7, name: 'Tenda Camping 7 Orang', desc: 'Tenda dengan ukuran 360cm x 290cm', price: 70000, rating: 4.7, img: 'https://image.made-in-china.com/202f0j00NnaTzYRqutro/B2b-Manufacturer-Fire-Retardant-7-Person-Customized-Tents-for-Festival.webp', category: 'tenda', categoryLabel: 'Tenda' },
    { id: 8, name: 'Tenda Camping 2 Orang', desc: 'Tenda dengan ukuran 200cm x 120cm', price: 35000, rating: 4.9, img: 'https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEhACwJtM_kXF_Nq1D7cgdFMq3sCKrdB9y0ubsZxGGMFJsD55lic12pS7VTv4TgIq1xdciPVUQVlZF0CpR4hifRUSJZtf-PAyIjzb04uBDwMthUcml7qB0PiJOC9-3LnWoYkNXt7aEbpDTi_tls81KSEv3L_FQhfhHSALMXZQy8CmK3rvnCSxf60AjpKaA/s1024/Harga%20Tenda%20Camping%20Ringan%20untuk%202%20Orang.png', category: 'tenda', categoryLabel: 'Tenda' },
    { id: 9, name: 'Daypack', desc: 'Sangat kokoh dengan bantalan punggung super empuk.', price: 15000, rating: 4.8, img: 'https://d1yutv2xslo29o.cloudfront.net/product/photo/6f0d4823-bb9a-497c-9be2-c64caeaae1ef.jpg', category: 'tas', categoryLabel: 'Tas' },
    { id: 10, name: 'Hydropack', desc: 'Hydropack Pionero Outdoor.', price: 15000, rating: 4.8, img: 'https://down-id.img.susercontent.com/file/id-11134207-7rasf-m3uc9jjpt1wj45', category: 'tas', categoryLabel: 'Tas' },
    { id: 11, name: 'Carrier', desc: 'Carrier 30 Liter.', price: 30000, rating: 4.8, img: 'https://www.static-src.com/wcsstore/Indraprastha/images/catalog/full/catalog-image/97/MTA-165531390/arei_outdoorgear_tas_ransel_semi_carrier_sumba_30_liter_arei_outdoorgear_full06_kbt1y9sc.jpg', category: 'tas', categoryLabel: 'Tas' },
    { id: 12, name: 'Baselayer', desc: 'Lapisan pakaian pertama untuk menyerap keringat.', price: 10000, rating: 4.9, img: 'https://antarestar.com/wp-content/uploads/2022/08/Desain-tanpa-judul-11.png', category: 'pakaian', categoryLabel: 'Pakaian' },
    { id: 13, name: 'Jaket Fleece', desc: 'Jaket Fleece untuk wanita.', price: 15000, rating: 4.9, img: 'https://contents.mediadecathlon.com/p2718231/k$33cd91594e6abcd5d8ee0a30d81fb0c7/jaket-fleece-pendaki-gunung-wanita-mh120-quechua-8550837.jpg?f=1920x0&format=auto', category: 'pakaian', categoryLabel: 'Pakaian' },
    { id: 14, name: 'Jaket Gorpcore', desc: 'Credifox Adventurre.', price: 20000, rating: 4.9, img: 'https://down-id.img.susercontent.com/file/id-11134207-7r98q-lw8ehuto33wq76', category: 'pakaian', categoryLabel: 'Pakaian' },
    { id: 15, name: 'Kompor Portable', desc: 'Kompor praktis mudah di  bawa.', price: 10000, rating: 4.8, img: 'https://www.indonesiatrekkingcamping.com/wp-content/uploads/2023/03/IMG-20230326-WA00021.jpg', category: 'memasak', categoryLabel: 'Memasak' },
    { id: 16, name: 'Gas Portable', desc: 'Tokai tabung gas portable 235gram.', price: 7000, rating: 4.9, img: 'https://image.astronauts.cloud/product-images/2024/12/TokaiTabungGasPortableKaleng235g_e156c45f-3791-4c4f-b474-ba83b22ead66_900x900.jpg', category: 'memasak', categoryLabel: 'Memasak' },
    { id: 17, name: '1 Set Alat Masak', desc: 'Alat masak camping nesting aluminium', price: 25000, rating: 4.9, img: 'https://cdn.ruparupa.io/fit-in/400x400/filters:format(webp)/filters:quality(90)/ruparupa-com/image/upload/Products/10633006_1.jpg', category: 'memasak', categoryLabel: 'Memasak' },
    { id: 18, name: 'Tracking Pole', desc: 'Tongkat gunung lipat', price: 10000, rating: 5.0, img: 'https://down-id.img.susercontent.com/file/id-11134207-7r98p-llg29197258y2f', category: 'aksesori', categoryLabel: 'Aksesori' },
    { id: 19, name: 'HeadLamp', desc: 'Untuk menerangi saat perjalanan', price: 10000, rating: 4.9, img: 'https://contents.mediadecathlon.com/p3083296/k$814f655de896c3f1f3df7af6aa9e4558/headlamp-rechargeable-hl900-usb-v3-600-lumen-simond-8978236.jpg', category: 'aksesori', categoryLabel: 'Aksesori' },
    { id: 20, name: 'Kacamata', desc: 'Untuk pelindung mata', price: 5000, rating: 4.9, img: 'https://sg-test-11.slatic.net/p/3a5ec1fcb7d9a5cfda355a91d97c1e2d.jpg', category: 'aksesori', categoryLabel: 'Aksesori' },
    { id: 21, name: 'Sarung Tangan', desc: 'Melindungi Tangan dari dingin dan panas', price: 7000, rating: 4.9, img: 'https://antarestar.com/wp-content/uploads/2022/08/Desain-tanpa-judul-3-5.png', category: 'aksesori', categoryLabel: 'Aksesori' },
    { id: 22, name: 'Matras', desc: 'Untuk alas tidur', price: 15000, rating: 4.9, img: 'https://down-id.img.susercontent.com/file/097eba2a30b1b724a67dd3585d93984a', category: 'aksesori', categoryLabel: 'Aksesori' },
    { id: 23, name: 'Meja Lipat', desc: 'Meja lipat dengan ukuran 70cm x 45cm', price: 15000, rating: 4.9, img: 'https://down-id.img.susercontent.com/file/id-11134207-7r98t-llf7oggv4l7b35', category: 'aksesori', categoryLabel: 'Aksesori' },
    { id: 24, name: 'Kursi Lipat', desc: 'Kursi lipat dengan ukuran 55 x 45 x 65 ', price: 15000, rating: 4.9, img: 'https://foresteradventure.com/cdn/shop/files/id-11134207-7rasa-m3himv8d600wd6.jpg?v=1756949098', category: 'aksesori', categoryLabel: 'Aksesori' },
    { id: 25, name: '1 Set Meja Kursi Lipat', desc: '1 Set meja kursi lipat untuk 4 orang', price: 30000, rating: 4.9, img: 'https://www.alltrekoutdoor.com/cdn/shop/files/id-11134207-81ztd-mdwzz816br427e_1800x1800.jpg?v=1756357025', category: 'aksesori', categoryLabel: 'Aksesori' },
    { id: 26, name: 'Tripod', desc: 'Tripod dengan panjang 60cm', price: 10000, rating: 4.9, img: 'https://jakartaberkamera.com/wp-content/uploads/2019/01/sewa-rental-tripod-jakarta.jpg', category: 'aksesori', categoryLabel: 'Aksesori' },
    { id: 27, name: 'Jas Hujan', desc: 'Untuk melindungi dari cuaca hujan', price: 5000, rating: 4.9, img: 'https://www.static-src.com/wcsstore/Indraprastha/images/catalog/full/catalog-image/95/MTA-155711741/no_brand_jas_hujan_plastik_bahan_tippis_sekali_pakai_-_disposable_raincoat_aneka_warna_full01_myw4ylno.jpg', category: 'aksesori', categoryLabel: 'Aksesori' },
    { id: 28, name: 'Emergency Blanked', desc: 'Untuk melindungi dari cuaca dingin dan mengatasi hipotermia', price: 10000, rating: 4.9, img: 'https://p16-oec-sg.ibyteimg.com/tos-alisg-i-aphluv4xwc-sg/9e0da2d231154e779ab59db288f4c592~tplv-aphluv4xwc-resize-jpeg:700:0.jpeg', category: 'aksesori', categoryLabel: 'Aksesori' },
    { id: 29, name: 'Sleeping Bag', desc: 'Untuk menghangatkan tubuh saat tidur', price: 20000, rating: 4.9, img: 'https://contents.mediadecathlon.com/p2816282/k$3ed2008ade6a7c4d3b1ed2a001bf8ab3/sleeping-bag-hiking-mt500-synthetic-15-c-biru-simond-8799895.jpg', category: 'aksesori', categoryLabel: 'Aksesori' },
    { id: 30, name: 'Topi Outdoor', desc: 'Untuk melindungi kepala dari paparan matahari', price: 5000, rating: 4.9, img: 'https://antarestar.com/wp-content/uploads/2020/07/Desain-tanpa-judul-1.png', category: 'aksesori', categoryLabel: 'Aksesori' },
    { id: 31, name: 'Power Bank', desc: 'Power Bank 10.000 MAH', price: 15000, rating: 4.9, img: 'https://images.philips.com/is/image/philipsconsumer/506144bc684c46e3a62fb0ce00a6d411?$pnglarge$&wid=960', category: 'aksesori', categoryLabel: 'Aksesori' },
    { id: 32, name: 'Sepatu Tracking', desc: 'Sepatu tracking all size', price: 25000, rating: 4.9, img: 'https://down-id.img.susercontent.com/file/id-11134207-7qul5-ljko3lraoduj07', category: 'pakaian', categoryLabel: 'Pakaian' },
    { id: 33, name: 'Flysheets', desc: 'Flysheets ukuran 3x4 meter', price: 15000, rating: 4.9, img: 'https://cdn.store.link/products/store8699/nwcp44-flysheet%203x3%20-%205mg%20blackcamp.jpg?versionId=5CsyB3dhdmvBDMzbOYPOTk3jUf9bKJaM', category: 'terpal', categoryLabel: 'Tenda' },
    { id: 34, name: 'Celana Cargo', desc: 'Celana cargo gunung unisex', price: 20000, rating: 4.9, img: 'https://img.lazcdn.com/g/p/e1184a5b984d9f76a4b2926fd4815aa2.jpg_720x720q80.jpg', category: 'pakaian', categoryLabel: 'Pakaian' },
    { id: 35, name: 'Celana Parasut', desc: 'Celana parasut all size', price: 15000, rating: 4.9, img: 'https://images.puma.com/image/upload/f_auto,q_auto,b_rgb:fafafa,w_2000,h_2000/global/633812/01/mod01/fnd/IDN/fmt/png/Celana-Parasut-Kerut-DARE-TO-Wanita', category: 'pakaian', categoryLabel: 'Pakaian' },
];


// Fungsi bantu format Rupiah
function formatRupiah(number) {
  return 'Rp' + number.toLocaleString('id-ID');
}
