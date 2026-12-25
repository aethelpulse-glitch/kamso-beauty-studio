// Photo registry for the whole site.
//
// Every photograph is a licensed stock photo from Pexels, used for illustration only.
// The files live in public/images/photos, so they ship with the code on any host.
// To swap in the salon's own photograph: add a 1280px and a 640px WebP there, then point the
// entry's `src` / `srcSmall` at the new files and update `alt`, `width`, `height` and `credit`
// (use credit: "Kamso Beauty Salon" for the salon's own pictures). Pages only refer to
// photos by key, so nothing else needs to change.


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
  "hero-braids": { src: "/images/photos/hero-braids.webp", srcSmall: "/images/photos/hero-braids-sm.webp", width: 1280, height: 1920, alt: "Woman with long knotless braids resting her chin on her hands", credit: "Speak Media Uganda" },
  "box-braids-smile": { src: "/images/photos/box-braids-smile.webp", srcSmall: "/images/photos/box-braids-smile-sm.webp", width: 1280, height: 1920, alt: "Smiling woman with long beaded box braids", credit: "Farouk Animashaun" },
  "knotless-long": { src: "/images/photos/knotless-long.webp", srcSmall: "/images/photos/knotless-long-sm.webp", width: 1280, height: 1920, alt: "Smiling woman with waist-length knotless braids", credit: "Curtis Loy" },
  "ghana-weaving": { src: "/images/photos/ghana-weaving.webp", srcSmall: "/images/photos/ghana-weaving-sm.webp", width: 1280, height: 1601, alt: "Woman showing neat Ghana weaving cornrows", credit: "_brunovisual" },
  "butterfly-locs": { src: "/images/photos/butterfly-locs.webp", srcSmall: "/images/photos/butterfly-locs-sm.webp", width: 1280, height: 1920, alt: "Smiling woman with shoulder-length butterfly locs", credit: "davidowaga" },
  "mini-locs": { src: "/images/photos/mini-locs.webp", srcSmall: "/images/photos/mini-locs-sm.webp", width: 1280, height: 1866, alt: "Profile of a woman with slim locs styled in an updo", credit: "Jaycee300s" },
  "dreadlocks": { src: "/images/photos/dreadlocks.webp", srcSmall: "/images/photos/dreadlocks-sm.webp", width: 1280, height: 1920, alt: "Woman with long locs decorated with cowrie shells", credit: "James Gana" },
  "kinky-twists": { src: "/images/photos/kinky-twists.webp", srcSmall: "/images/photos/kinky-twists-sm.webp", width: 1280, height: 1620, alt: "Joyful woman with long kinky twists", credit: "Wundef Media" },
  "curls": { src: "/images/photos/curls.webp", srcSmall: "/images/photos/curls-sm.webp", width: 1280, height: 1920, alt: "Smiling woman with soft, defined curls", credit: "Monstera Production" },
  "natural-afro": { src: "/images/photos/natural-afro.webp", srcSmall: "/images/photos/natural-afro-sm.webp", width: 1280, height: 1920, alt: "Woman with a full, healthy natural afro", credit: "Boko Shots" },
  "afro-glam": { src: "/images/photos/afro-glam.webp", srcSmall: "/images/photos/afro-glam-sm.webp", width: 1280, height: 1600, alt: "Woman with a rounded afro and soft glam makeup", credit: "alameen .ng" },
  "afro-makeup": { src: "/images/photos/afro-makeup.webp", srcSmall: "/images/photos/afro-makeup-sm.webp", width: 1280, height: 1600, alt: "Woman with natural hair and elegant evening makeup", credit: "alameen .ng" },
  "curly-afro": { src: "/images/photos/curly-afro.webp", srcSmall: "/images/photos/curly-afro-sm.webp", width: 1280, height: 1024, alt: "Woman with a voluminous curly afro", credit: "Oscar Steiner" },
  "afro-outdoor": { src: "/images/photos/afro-outdoor.webp", srcSmall: "/images/photos/afro-outdoor-sm.webp", width: 1280, height: 1792, alt: "Woman with a natural afro posing outdoors", credit: "Ante Emmanuel" },
  "afro-studio": { src: "/images/photos/afro-studio.webp", srcSmall: "/images/photos/afro-studio-sm.webp", width: 1280, height: 1920, alt: "Studio portrait of a woman with a natural afro", credit: "Praise Nnadozie" },
  "bantu-knots": { src: "/images/photos/bantu-knots.webp", srcSmall: "/images/photos/bantu-knots-sm.webp", width: 1280, height: 1646, alt: "Woman with braided Bantu knots", credit: "Olerato Motshebe" },
  "bantu-back": { src: "/images/photos/bantu-back.webp", srcSmall: "/images/photos/bantu-back-sm.webp", width: 1280, height: 1792, alt: "Back view of braided Bantu knots in warm sunlight", credit: "Mustapha Damilola" },
  "braids-dark": { src: "/images/photos/braids-dark.webp", srcSmall: "/images/photos/braids-dark-sm.webp", width: 1280, height: 1600, alt: "Woman with fine cornrow braids and jewellery", credit: "Stephen Tettey Atsu" },
  "braids-grey": { src: "/images/photos/braids-grey.webp", srcSmall: "/images/photos/braids-grey-sm.webp", width: 1280, height: 1933, alt: "Young woman with long grey and brown braids", credit: "The Oluseyi" },
  "braids-beads": { src: "/images/photos/braids-beads.webp", srcSmall: "/images/photos/braids-beads-sm.webp", width: 1280, height: 1792, alt: "Woman with braids decorated with colourful beads", credit: "Kold Shots" },
  "braids-outdoor": { src: "/images/photos/braids-outdoor.webp", srcSmall: "/images/photos/braids-outdoor-sm.webp", width: 1280, height: 1706, alt: "Woman with long braids styled in a high ponytail", credit: "Khaya Motsa" },
  "braids-sky": { src: "/images/photos/braids-sky.webp", srcSmall: "/images/photos/braids-sky-sm.webp", width: 1280, height: 854, alt: "Woman with shoulder-length box braids and hoop earrings", credit: "Chibili Mugala" },
  "cornrows-studio": { src: "/images/photos/cornrows-studio.webp", srcSmall: "/images/photos/cornrows-studio-sm.webp", width: 1280, height: 1918, alt: "Young woman with straight-back cornrows and hoop earrings", credit: "islod media world" },
  "braids-blonde": { src: "/images/photos/braids-blonde.webp", srcSmall: "/images/photos/braids-blonde-sm.webp", width: 1280, height: 1920, alt: "Woman with chunky blonde braids", credit: "KATRIN BOLOVTSOVA" },
  "braids-updo": { src: "/images/photos/braids-updo.webp", srcSmall: "/images/photos/braids-updo-sm.webp", width: 1280, height: 1792, alt: "Woman with braids wrapped in a high bun", credit: "Ante Emmanuel" },
  "long-curls": { src: "/images/photos/long-curls.webp", srcSmall: "/images/photos/long-curls-sm.webp", width: 1280, height: 1920, alt: "Woman with long flowing curly hair", credit: "MD Photography" },
  "ponytail": { src: "/images/photos/ponytail.webp", srcSmall: "/images/photos/ponytail-sm.webp", width: 1280, height: 1920, alt: "Woman with a long braided ponytail", credit: "Nemrac's Photos" },
  "wig-making": { src: "/images/photos/wig-making.webp", srcSmall: "/images/photos/wig-making-sm.webp", width: 1280, height: 1920, alt: "Wig being brushed on a mannequin head", credit: "RDNE Stock project" },
  "wig-comb": { src: "/images/photos/wig-comb.webp", srcSmall: "/images/photos/wig-comb-sm.webp", width: 1280, height: 1920, alt: "Stylist combing a wavy wig", credit: "RDNE Stock project" },
  "wig-curly": { src: "/images/photos/wig-curly.webp", srcSmall: "/images/photos/wig-curly-sm.webp", width: 1280, height: 1920, alt: "Woman fitting a curly wig", credit: "RDNE Stock project" },
  "wig-afro": { src: "/images/photos/wig-afro.webp", srcSmall: "/images/photos/wig-afro-sm.webp", width: 1280, height: 1759, alt: "Woman wearing a statement afro wig", credit: "Brian Jr Asare" },
  "wig-afro-2": { src: "/images/photos/wig-afro-2.webp", srcSmall: "/images/photos/wig-afro-2-sm.webp", width: 1280, height: 1920, alt: "Woman wearing a voluminous white afro wig", credit: "Brian Jr Asare" },
  "wig-mannequin": { src: "/images/photos/wig-mannequin.webp", srcSmall: "/images/photos/wig-mannequin-sm.webp", width: 1280, height: 854, alt: "Stylist fitting a wig on a mannequin", credit: "RDNE Stock project" },
  "nails-acrylic": { src: "/images/photos/nails-acrylic.webp", srcSmall: "/images/photos/nails-acrylic-sm.webp", width: 1280, height: 1920, alt: "Long nude acrylic nails with glitter accents", credit: "Melih Can" },
  "nails-gel": { src: "/images/photos/nails-gel.webp", srcSmall: "/images/photos/nails-gel-sm.webp", width: 1280, height: 1918, alt: "Gel polish curing under a nail lamp", credit: "Leeloo The First" },
  "nails-glitter": { src: "/images/photos/nails-glitter.webp", srcSmall: "/images/photos/nails-glitter-sm.webp", width: 1280, height: 1920, alt: "Hands with glossy glitter nails on pink fabric", credit: "Oswal Darks" },
  "nails-rings": { src: "/images/photos/nails-rings.webp", srcSmall: "/images/photos/nails-rings-sm.webp", width: 1280, height: 1920, alt: "Manicured hands with rings", credit: "Esra Afşar" },
  "nails-show": { src: "/images/photos/nails-show.webp", srcSmall: "/images/photos/nails-show-sm.webp", width: 1280, height: 854, alt: "Smiling woman showing her fresh manicure", credit: "REAFON GATES" },
  "nails-tech": { src: "/images/photos/nails-tech.webp", srcSmall: "/images/photos/nails-tech-sm.webp", width: 1280, height: 854, alt: "Nail technician shaping a client's nails", credit: "José Antonio Otegui Auzmendi" },
  "nails-drill": { src: "/images/photos/nails-drill.webp", srcSmall: "/images/photos/nails-drill-sm.webp", width: 1280, height: 1280, alt: "Nail technician working with pink gloves", credit: "Larysa Stratiichuk" },
  "lashes-cluster": { src: "/images/photos/lashes-cluster.webp", srcSmall: "/images/photos/lashes-cluster-sm.webp", width: 1280, height: 1942, alt: "Lash clusters being applied with tweezers", credit: "Joice Rivas" },
  "lashes-ext": { src: "/images/photos/lashes-ext.webp", srcSmall: "/images/photos/lashes-ext-sm.webp", width: 1280, height: 854, alt: "Eyelash extensions being applied", credit: "Екатерина Мясоед" },
  "lashes-close": { src: "/images/photos/lashes-close.webp", srcSmall: "/images/photos/lashes-close-sm.webp", width: 1280, height: 1926, alt: "Close-up of an eyelash extension appointment", credit: "Visen Group" },
  "lashes-apply": { src: "/images/photos/lashes-apply.webp", srcSmall: "/images/photos/lashes-apply-sm.webp", width: 1280, height: 1927, alt: "Lash technician applying extensions", credit: "Layla Luany" },
  "brows": { src: "/images/photos/brows.webp", srcSmall: "/images/photos/brows-sm.webp", width: 1280, height: 854, alt: "Smiling woman having her eyebrows shaped", credit: "Gustavo Fring" },
  "microblading": { src: "/images/photos/microblading.webp", srcSmall: "/images/photos/microblading-sm.webp", width: 1280, height: 854, alt: "Close-up of an eyebrow microblading procedure", credit: "Roberto Colatosti" },
  "makeup-artist": { src: "/images/photos/makeup-artist.webp", srcSmall: "/images/photos/makeup-artist-sm.webp", width: 1280, height: 862, alt: "Makeup artist applying powder to a client", credit: "ishola S.Oladimeji" },
  "makeup-lesson": { src: "/images/photos/makeup-lesson.webp", srcSmall: "/images/photos/makeup-lesson-sm.webp", width: 1280, height: 854, alt: "Makeup artist working with a client at a mirror", credit: "George Milton" },
  "makeup-mirror": { src: "/images/photos/makeup-mirror.webp", srcSmall: "/images/photos/makeup-mirror-sm.webp", width: 1280, height: 1918, alt: "Woman applying makeup in a mirror", credit: "Wayne Fotografias" },
  "makeup-trad": { src: "/images/photos/makeup-trad.webp", srcSmall: "/images/photos/makeup-trad-sm.webp", width: 1280, height: 912, alt: "Makeup artist preparing a woman in traditional attire", credit: "oyebade michael" },
  "salon-pink": { src: "/images/photos/salon-pink.webp", srcSmall: "/images/photos/salon-pink-sm.webp", width: 1280, height: 854, alt: "Bright beauty salon interior with pink walls and styling stations", credit: "Atikah Akhtar" },
  "salon-bright": { src: "/images/photos/salon-bright.webp", srcSmall: "/images/photos/salon-bright-sm.webp", width: 1280, height: 835, alt: "Elegant salon with round mirrors and styling chairs", credit: "Max Vakhtbovych" },
  "braiding-salon": { src: "/images/photos/braiding-salon.webp", srcSmall: "/images/photos/braiding-salon-sm.webp", width: 1280, height: 1811, alt: "Stylist braiding a client's hair in a salon", credit: "Nasiru othman" },
  "braiding-hands": { src: "/images/photos/braiding-hands.webp", srcSmall: "/images/photos/braiding-hands-sm.webp", width: 1280, height: 1920, alt: "Hands braiding natural hair", credit: "Muhammad-Taha Ibrahim" },
  "braiding-client": { src: "/images/photos/braiding-client.webp", srcSmall: "/images/photos/braiding-client-sm.webp", width: 1280, height: 960, alt: "Young woman having her hair braided", credit: "Vurzie Kim" },
  "stylist-africa": { src: "/images/photos/stylist-africa.webp", srcSmall: "/images/photos/stylist-africa-sm.webp", width: 1280, height: 854, alt: "Hairdresser styling a client beside packs of braiding hair", credit: "illustrate Digital Ug" },
  "hair-bundles": { src: "/images/photos/hair-bundles.webp", srcSmall: "/images/photos/hair-bundles-sm.webp", width: 1280, height: 1918, alt: "Bundles of hair extensions on a pink background", credit: "Alina Skazka" },
  "hair-bundles-2": { src: "/images/photos/hair-bundles-2.webp", srcSmall: "/images/photos/hair-bundles-2-sm.webp", width: 1280, height: 1918, alt: "Close-up of hair extension bundles", credit: "Alina Skazka" },
  "hair-food": { src: "/images/photos/hair-food.webp", srcSmall: "/images/photos/hair-food-sm.webp", width: 1280, height: 720, alt: "Hair creams, oils and a wide-tooth comb", credit: "Roselène de Koning" },
  "shampoo": { src: "/images/photos/shampoo.webp", srcSmall: "/images/photos/shampoo-sm.webp", width: 1280, height: 854, alt: "Shampoo and conditioner bottles with green leaves", credit: "Doğu Tuncer" },
  "hair-oil": { src: "/images/photos/hair-oil.webp", srcSmall: "/images/photos/hair-oil-sm.webp", width: 1280, height: 1920, alt: "Hair oils and treatments with a dropper bottle", credit: "Наталья Маркина" },
  "hair-bottles": { src: "/images/photos/hair-bottles.webp", srcSmall: "/images/photos/hair-bottles-sm.webp", width: 1280, height: 1280, alt: "Row of hair care bottles", credit: "Vilvah Store" },
  "hair-care-min": { src: "/images/photos/hair-care-min.webp", srcSmall: "/images/photos/hair-care-min-sm.webp", width: 1280, height: 1920, alt: "Minimal hair care bottles and spray", credit: "Nataliya Vaitkevich" },
  "hair-growth": { src: "/images/photos/hair-growth.webp", srcSmall: "/images/photos/hair-growth-sm.webp", width: 1280, height: 854, alt: "Hands holding hair strengthening shampoo and treatment", credit: "Jessica Keli Alves" },
} satisfies Record<string, Photo>;

export type PhotoKey = keyof typeof photos;
