// Photo registry for the whole site.
//
// Every photograph is a licensed stock photo from Pexels, used for illustration only.
// To swap in the salon's own photograph: upload it as an asset, then point the entry's
// `src` / `srcSmall` at the new files and update `alt`, `width`, `height` and `credit`
// (use credit: "Kamso Beauty Salon" for the salon's own pictures). Pages only refer to
// photos by key, so nothing else needs to change.

import a0 from "@/assets/photos/hero-braids.webp.asset.json";
import b0 from "@/assets/photos/hero-braids-sm.webp.asset.json";
import a1 from "@/assets/photos/box-braids-smile.webp.asset.json";
import b1 from "@/assets/photos/box-braids-smile-sm.webp.asset.json";
import a2 from "@/assets/photos/knotless-long.webp.asset.json";
import b2 from "@/assets/photos/knotless-long-sm.webp.asset.json";
import a3 from "@/assets/photos/ghana-weaving.webp.asset.json";
import b3 from "@/assets/photos/ghana-weaving-sm.webp.asset.json";
import a4 from "@/assets/photos/butterfly-locs.webp.asset.json";
import b4 from "@/assets/photos/butterfly-locs-sm.webp.asset.json";
import a5 from "@/assets/photos/mini-locs.webp.asset.json";
import b5 from "@/assets/photos/mini-locs-sm.webp.asset.json";
import a6 from "@/assets/photos/dreadlocks.webp.asset.json";
import b6 from "@/assets/photos/dreadlocks-sm.webp.asset.json";
import a7 from "@/assets/photos/kinky-twists.webp.asset.json";
import b7 from "@/assets/photos/kinky-twists-sm.webp.asset.json";
import a8 from "@/assets/photos/curls.webp.asset.json";
import b8 from "@/assets/photos/curls-sm.webp.asset.json";
import a9 from "@/assets/photos/natural-afro.webp.asset.json";
import b9 from "@/assets/photos/natural-afro-sm.webp.asset.json";
import a10 from "@/assets/photos/afro-glam.webp.asset.json";
import b10 from "@/assets/photos/afro-glam-sm.webp.asset.json";
import a11 from "@/assets/photos/afro-makeup.webp.asset.json";
import b11 from "@/assets/photos/afro-makeup-sm.webp.asset.json";
import a12 from "@/assets/photos/curly-afro.webp.asset.json";
import b12 from "@/assets/photos/curly-afro-sm.webp.asset.json";
import a13 from "@/assets/photos/afro-outdoor.webp.asset.json";
import b13 from "@/assets/photos/afro-outdoor-sm.webp.asset.json";
import a14 from "@/assets/photos/afro-studio.webp.asset.json";
import b14 from "@/assets/photos/afro-studio-sm.webp.asset.json";
import a15 from "@/assets/photos/bantu-knots.webp.asset.json";
import b15 from "@/assets/photos/bantu-knots-sm.webp.asset.json";
import a16 from "@/assets/photos/bantu-back.webp.asset.json";
import b16 from "@/assets/photos/bantu-back-sm.webp.asset.json";
import a17 from "@/assets/photos/braids-dark.webp.asset.json";
import b17 from "@/assets/photos/braids-dark-sm.webp.asset.json";
import a18 from "@/assets/photos/braids-grey.webp.asset.json";
import b18 from "@/assets/photos/braids-grey-sm.webp.asset.json";
import a19 from "@/assets/photos/braids-beads.webp.asset.json";
import b19 from "@/assets/photos/braids-beads-sm.webp.asset.json";
import a20 from "@/assets/photos/braids-outdoor.webp.asset.json";
import b20 from "@/assets/photos/braids-outdoor-sm.webp.asset.json";
import a21 from "@/assets/photos/braids-sky.webp.asset.json";
import b21 from "@/assets/photos/braids-sky-sm.webp.asset.json";
import a22 from "@/assets/photos/cornrows-studio.webp.asset.json";
import b22 from "@/assets/photos/cornrows-studio-sm.webp.asset.json";
import a23 from "@/assets/photos/braids-blonde.webp.asset.json";
import b23 from "@/assets/photos/braids-blonde-sm.webp.asset.json";
import a24 from "@/assets/photos/braids-updo.webp.asset.json";
import b24 from "@/assets/photos/braids-updo-sm.webp.asset.json";
import a25 from "@/assets/photos/long-curls.webp.asset.json";
import b25 from "@/assets/photos/long-curls-sm.webp.asset.json";
import a26 from "@/assets/photos/ponytail.webp.asset.json";
import b26 from "@/assets/photos/ponytail-sm.webp.asset.json";
import a27 from "@/assets/photos/wig-making.webp.asset.json";
import b27 from "@/assets/photos/wig-making-sm.webp.asset.json";
import a28 from "@/assets/photos/wig-comb.webp.asset.json";
import b28 from "@/assets/photos/wig-comb-sm.webp.asset.json";
import a29 from "@/assets/photos/wig-curly.webp.asset.json";
import b29 from "@/assets/photos/wig-curly-sm.webp.asset.json";
import a30 from "@/assets/photos/wig-afro.webp.asset.json";
import b30 from "@/assets/photos/wig-afro-sm.webp.asset.json";
import a31 from "@/assets/photos/wig-afro-2.webp.asset.json";
import b31 from "@/assets/photos/wig-afro-2-sm.webp.asset.json";
import a32 from "@/assets/photos/wig-mannequin.webp.asset.json";
import b32 from "@/assets/photos/wig-mannequin-sm.webp.asset.json";
import a33 from "@/assets/photos/nails-acrylic.webp.asset.json";
import b33 from "@/assets/photos/nails-acrylic-sm.webp.asset.json";
import a34 from "@/assets/photos/nails-gel.webp.asset.json";
import b34 from "@/assets/photos/nails-gel-sm.webp.asset.json";
import a35 from "@/assets/photos/nails-glitter.webp.asset.json";
import b35 from "@/assets/photos/nails-glitter-sm.webp.asset.json";
import a36 from "@/assets/photos/nails-rings.webp.asset.json";
import b36 from "@/assets/photos/nails-rings-sm.webp.asset.json";
import a37 from "@/assets/photos/nails-show.webp.asset.json";
import b37 from "@/assets/photos/nails-show-sm.webp.asset.json";
import a38 from "@/assets/photos/nails-tech.webp.asset.json";
import b38 from "@/assets/photos/nails-tech-sm.webp.asset.json";
import a39 from "@/assets/photos/nails-drill.webp.asset.json";
import b39 from "@/assets/photos/nails-drill-sm.webp.asset.json";
import a40 from "@/assets/photos/lashes-cluster.webp.asset.json";
import b40 from "@/assets/photos/lashes-cluster-sm.webp.asset.json";
import a41 from "@/assets/photos/lashes-ext.webp.asset.json";
import b41 from "@/assets/photos/lashes-ext-sm.webp.asset.json";
import a42 from "@/assets/photos/lashes-close.webp.asset.json";
import b42 from "@/assets/photos/lashes-close-sm.webp.asset.json";
import a43 from "@/assets/photos/lashes-apply.webp.asset.json";
import b43 from "@/assets/photos/lashes-apply-sm.webp.asset.json";
import a44 from "@/assets/photos/brows.webp.asset.json";
import b44 from "@/assets/photos/brows-sm.webp.asset.json";
import a45 from "@/assets/photos/microblading.webp.asset.json";
import b45 from "@/assets/photos/microblading-sm.webp.asset.json";
import a46 from "@/assets/photos/makeup-artist.webp.asset.json";
import b46 from "@/assets/photos/makeup-artist-sm.webp.asset.json";
import a47 from "@/assets/photos/makeup-lesson.webp.asset.json";
import b47 from "@/assets/photos/makeup-lesson-sm.webp.asset.json";
import a48 from "@/assets/photos/makeup-mirror.webp.asset.json";
import b48 from "@/assets/photos/makeup-mirror-sm.webp.asset.json";
import a49 from "@/assets/photos/makeup-trad.webp.asset.json";
import b49 from "@/assets/photos/makeup-trad-sm.webp.asset.json";
import a50 from "@/assets/photos/salon-pink.webp.asset.json";
import b50 from "@/assets/photos/salon-pink-sm.webp.asset.json";
import a51 from "@/assets/photos/salon-bright.webp.asset.json";
import b51 from "@/assets/photos/salon-bright-sm.webp.asset.json";
import a52 from "@/assets/photos/braiding-salon.webp.asset.json";
import b52 from "@/assets/photos/braiding-salon-sm.webp.asset.json";
import a53 from "@/assets/photos/braiding-hands.webp.asset.json";
import b53 from "@/assets/photos/braiding-hands-sm.webp.asset.json";
import a54 from "@/assets/photos/braiding-client.webp.asset.json";
import b54 from "@/assets/photos/braiding-client-sm.webp.asset.json";
import a55 from "@/assets/photos/stylist-africa.webp.asset.json";
import b55 from "@/assets/photos/stylist-africa-sm.webp.asset.json";
import a56 from "@/assets/photos/hair-bundles.webp.asset.json";
import b56 from "@/assets/photos/hair-bundles-sm.webp.asset.json";
import a57 from "@/assets/photos/hair-bundles-2.webp.asset.json";
import b57 from "@/assets/photos/hair-bundles-2-sm.webp.asset.json";
import a58 from "@/assets/photos/hair-food.webp.asset.json";
import b58 from "@/assets/photos/hair-food-sm.webp.asset.json";
import a59 from "@/assets/photos/shampoo.webp.asset.json";
import b59 from "@/assets/photos/shampoo-sm.webp.asset.json";
import a60 from "@/assets/photos/hair-oil.webp.asset.json";
import b60 from "@/assets/photos/hair-oil-sm.webp.asset.json";
import a61 from "@/assets/photos/hair-bottles.webp.asset.json";
import b61 from "@/assets/photos/hair-bottles-sm.webp.asset.json";
import a62 from "@/assets/photos/hair-care-min.webp.asset.json";
import b62 from "@/assets/photos/hair-care-min-sm.webp.asset.json";
import a63 from "@/assets/photos/hair-growth.webp.asset.json";
import b63 from "@/assets/photos/hair-growth-sm.webp.asset.json";

export type Photo = {
  src: string;
  srcSmall: string;
  width: number;
  height: number;
  alt: string;
  /** Photographer (Pexels) or "Kamso Beauty Salon" for the salon's own pictures. */
  credit: string;
};

export const photos = {
  "hero-braids": { src: a0.url, srcSmall: b0.url, width: 1280, height: 1920, alt: "Woman with long knotless braids resting her chin on her hands", credit: "Speak Media Uganda" },
  "box-braids-smile": { src: a1.url, srcSmall: b1.url, width: 1280, height: 1920, alt: "Smiling woman with long beaded box braids", credit: "Farouk Animashaun" },
  "knotless-long": { src: a2.url, srcSmall: b2.url, width: 1280, height: 1920, alt: "Smiling woman with waist-length knotless braids", credit: "Curtis Loy" },
  "ghana-weaving": { src: a3.url, srcSmall: b3.url, width: 1280, height: 1601, alt: "Woman showing neat Ghana weaving cornrows", credit: "_brunovisual" },
  "butterfly-locs": { src: a4.url, srcSmall: b4.url, width: 1280, height: 1920, alt: "Smiling woman with shoulder-length butterfly locs", credit: "davidowaga" },
  "mini-locs": { src: a5.url, srcSmall: b5.url, width: 1280, height: 1866, alt: "Profile of a woman with slim locs styled in an updo", credit: "Jaycee300s" },
  "dreadlocks": { src: a6.url, srcSmall: b6.url, width: 1280, height: 1920, alt: "Woman with long locs decorated with cowrie shells", credit: "James Gana" },
  "kinky-twists": { src: a7.url, srcSmall: b7.url, width: 1280, height: 1620, alt: "Joyful woman with long kinky twists", credit: "Wundef Media" },
  "curls": { src: a8.url, srcSmall: b8.url, width: 1280, height: 1920, alt: "Smiling woman with soft, defined curls", credit: "Monstera Production" },
  "natural-afro": { src: a9.url, srcSmall: b9.url, width: 1280, height: 1920, alt: "Woman with a full, healthy natural afro", credit: "Boko Shots" },
  "afro-glam": { src: a10.url, srcSmall: b10.url, width: 1280, height: 1600, alt: "Woman with a rounded afro and soft glam makeup", credit: "alameen .ng" },
  "afro-makeup": { src: a11.url, srcSmall: b11.url, width: 1280, height: 1600, alt: "Woman with natural hair and elegant evening makeup", credit: "alameen .ng" },
  "curly-afro": { src: a12.url, srcSmall: b12.url, width: 1280, height: 1024, alt: "Woman with a voluminous curly afro", credit: "Oscar Steiner" },
  "afro-outdoor": { src: a13.url, srcSmall: b13.url, width: 1280, height: 1792, alt: "Woman with a natural afro posing outdoors", credit: "Ante Emmanuel" },
  "afro-studio": { src: a14.url, srcSmall: b14.url, width: 1280, height: 1920, alt: "Studio portrait of a woman with a natural afro", credit: "Praise Nnadozie" },
  "bantu-knots": { src: a15.url, srcSmall: b15.url, width: 1280, height: 1646, alt: "Woman with braided Bantu knots", credit: "Olerato Motshebe" },
  "bantu-back": { src: a16.url, srcSmall: b16.url, width: 1280, height: 1792, alt: "Back view of braided Bantu knots in warm sunlight", credit: "Mustapha Damilola" },
  "braids-dark": { src: a17.url, srcSmall: b17.url, width: 1280, height: 1600, alt: "Woman with fine cornrow braids and jewellery", credit: "Stephen Tettey Atsu" },
  "braids-grey": { src: a18.url, srcSmall: b18.url, width: 1280, height: 1933, alt: "Young woman with long grey and brown braids", credit: "The Oluseyi" },
  "braids-beads": { src: a19.url, srcSmall: b19.url, width: 1280, height: 1792, alt: "Woman with braids decorated with colourful beads", credit: "Kold Shots" },
  "braids-outdoor": { src: a20.url, srcSmall: b20.url, width: 1280, height: 1706, alt: "Woman with long braids styled in a high ponytail", credit: "Khaya Motsa" },
  "braids-sky": { src: a21.url, srcSmall: b21.url, width: 1280, height: 854, alt: "Woman with shoulder-length box braids and hoop earrings", credit: "Chibili Mugala" },
  "cornrows-studio": { src: a22.url, srcSmall: b22.url, width: 1280, height: 1918, alt: "Young woman with straight-back cornrows and hoop earrings", credit: "islod media world" },
  "braids-blonde": { src: a23.url, srcSmall: b23.url, width: 1280, height: 1920, alt: "Woman with chunky blonde braids", credit: "KATRIN BOLOVTSOVA" },
  "braids-updo": { src: a24.url, srcSmall: b24.url, width: 1280, height: 1792, alt: "Woman with braids wrapped in a high bun", credit: "Ante Emmanuel" },
  "long-curls": { src: a25.url, srcSmall: b25.url, width: 1280, height: 1920, alt: "Woman with long flowing curly hair", credit: "MD Photography" },
  "ponytail": { src: a26.url, srcSmall: b26.url, width: 1280, height: 1920, alt: "Woman with a long braided ponytail", credit: "Nemrac's Photos" },
  "wig-making": { src: a27.url, srcSmall: b27.url, width: 1280, height: 1920, alt: "Wig being brushed on a mannequin head", credit: "RDNE Stock project" },
  "wig-comb": { src: a28.url, srcSmall: b28.url, width: 1280, height: 1920, alt: "Stylist combing a wavy wig", credit: "RDNE Stock project" },
  "wig-curly": { src: a29.url, srcSmall: b29.url, width: 1280, height: 1920, alt: "Woman fitting a curly wig", credit: "RDNE Stock project" },
  "wig-afro": { src: a30.url, srcSmall: b30.url, width: 1280, height: 1759, alt: "Woman wearing a statement afro wig", credit: "Brian Jr Asare" },
  "wig-afro-2": { src: a31.url, srcSmall: b31.url, width: 1280, height: 1920, alt: "Woman wearing a voluminous white afro wig", credit: "Brian Jr Asare" },
  "wig-mannequin": { src: a32.url, srcSmall: b32.url, width: 1280, height: 854, alt: "Stylist fitting a wig on a mannequin", credit: "RDNE Stock project" },
  "nails-acrylic": { src: a33.url, srcSmall: b33.url, width: 1280, height: 1920, alt: "Long nude acrylic nails with glitter accents", credit: "Melih Can" },
  "nails-gel": { src: a34.url, srcSmall: b34.url, width: 1280, height: 1918, alt: "Gel polish curing under a nail lamp", credit: "Leeloo The First" },
  "nails-glitter": { src: a35.url, srcSmall: b35.url, width: 1280, height: 1920, alt: "Hands with glossy glitter nails on pink fabric", credit: "Oswal Darks" },
  "nails-rings": { src: a36.url, srcSmall: b36.url, width: 1280, height: 1920, alt: "Manicured hands with rings", credit: "Esra Afşar" },
  "nails-show": { src: a37.url, srcSmall: b37.url, width: 1280, height: 854, alt: "Smiling woman showing her fresh manicure", credit: "REAFON GATES" },
  "nails-tech": { src: a38.url, srcSmall: b38.url, width: 1280, height: 854, alt: "Nail technician shaping a client's nails", credit: "José Antonio Otegui Auzmendi" },
  "nails-drill": { src: a39.url, srcSmall: b39.url, width: 1280, height: 1280, alt: "Nail technician working with pink gloves", credit: "Larysa Stratiichuk" },
  "lashes-cluster": { src: a40.url, srcSmall: b40.url, width: 1280, height: 1942, alt: "Lash clusters being applied with tweezers", credit: "Joice Rivas" },
  "lashes-ext": { src: a41.url, srcSmall: b41.url, width: 1280, height: 854, alt: "Eyelash extensions being applied", credit: "Екатерина Мясоед" },
  "lashes-close": { src: a42.url, srcSmall: b42.url, width: 1280, height: 1926, alt: "Close-up of an eyelash extension appointment", credit: "Visen Group" },
  "lashes-apply": { src: a43.url, srcSmall: b43.url, width: 1280, height: 1927, alt: "Lash technician applying extensions", credit: "Layla Luany" },
  "brows": { src: a44.url, srcSmall: b44.url, width: 1280, height: 854, alt: "Smiling woman having her eyebrows shaped", credit: "Gustavo Fring" },
  "microblading": { src: a45.url, srcSmall: b45.url, width: 1280, height: 854, alt: "Close-up of an eyebrow microblading procedure", credit: "Roberto Colatosti" },
  "makeup-artist": { src: a46.url, srcSmall: b46.url, width: 1280, height: 862, alt: "Makeup artist applying powder to a client", credit: "ishola S.Oladimeji" },
  "makeup-lesson": { src: a47.url, srcSmall: b47.url, width: 1280, height: 854, alt: "Makeup artist working with a client at a mirror", credit: "George Milton" },
  "makeup-mirror": { src: a48.url, srcSmall: b48.url, width: 1280, height: 1918, alt: "Woman applying makeup in a mirror", credit: "Wayne Fotografias" },
  "makeup-trad": { src: a49.url, srcSmall: b49.url, width: 1280, height: 912, alt: "Makeup artist preparing a woman in traditional attire", credit: "oyebade michael" },
  "salon-pink": { src: a50.url, srcSmall: b50.url, width: 1280, height: 854, alt: "Bright beauty salon interior with pink walls and styling stations", credit: "Atikah Akhtar" },
  "salon-bright": { src: a51.url, srcSmall: b51.url, width: 1280, height: 835, alt: "Elegant salon with round mirrors and styling chairs", credit: "Max Vakhtbovych" },
  "braiding-salon": { src: a52.url, srcSmall: b52.url, width: 1280, height: 1811, alt: "Stylist braiding a client's hair in a salon", credit: "Nasiru othman" },
  "braiding-hands": { src: a53.url, srcSmall: b53.url, width: 1280, height: 1920, alt: "Hands braiding natural hair", credit: "Muhammad-Taha Ibrahim" },
  "braiding-client": { src: a54.url, srcSmall: b54.url, width: 1280, height: 960, alt: "Young woman having her hair braided", credit: "Vurzie Kim" },
  "stylist-africa": { src: a55.url, srcSmall: b55.url, width: 1280, height: 854, alt: "Hairdresser styling a client beside packs of braiding hair", credit: "illustrate Digital Ug" },
  "hair-bundles": { src: a56.url, srcSmall: b56.url, width: 1280, height: 1918, alt: "Bundles of hair extensions on a pink background", credit: "Alina Skazka" },
  "hair-bundles-2": { src: a57.url, srcSmall: b57.url, width: 1280, height: 1918, alt: "Close-up of hair extension bundles", credit: "Alina Skazka" },
  "hair-food": { src: a58.url, srcSmall: b58.url, width: 1280, height: 720, alt: "Hair creams, oils and a wide-tooth comb", credit: "Roselène de Koning" },
  "shampoo": { src: a59.url, srcSmall: b59.url, width: 1280, height: 854, alt: "Shampoo and conditioner bottles with green leaves", credit: "Doğu Tuncer" },
  "hair-oil": { src: a60.url, srcSmall: b60.url, width: 1280, height: 1920, alt: "Hair oils and treatments with a dropper bottle", credit: "Наталья Маркина" },
  "hair-bottles": { src: a61.url, srcSmall: b61.url, width: 1280, height: 1280, alt: "Row of hair care bottles", credit: "Vilvah Store" },
  "hair-care-min": { src: a62.url, srcSmall: b62.url, width: 1280, height: 1920, alt: "Minimal hair care bottles and spray", credit: "Nataliya Vaitkevich" },
  "hair-growth": { src: a63.url, srcSmall: b63.url, width: 1280, height: 854, alt: "Hands holding hair strengthening shampoo and treatment", credit: "Jessica Keli Alves" },
} satisfies Record<string, Photo>;

export type PhotoKey = keyof typeof photos;
