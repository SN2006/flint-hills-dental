export const serviceIds = {
  preventive: "preventive-dentistry",
  restorative: "restorative-dentistry",
  crowns: "same-day-crowns",
  cosmetic: "cosmetic-dentistry",
  smile: "smile-transitions",
  sports: "sports-guards",
  whitening: "teeth-whitening",
} as const;

export type ServiceId = (typeof serviceIds)[keyof typeof serviceIds];

export interface ServiceIntro {
  id: ServiceId;
  accent: string;
  rest: string;
  accentLast?: boolean;
  subtitle: string;
  paragraphs: readonly string[];
}

export interface ServiceDetail {
  title: string;
  paragraphs: readonly string[];
}

// Copy transcribed from the Services references. Clinic publication approval is pending.
export const preventive = {
  intro: {
    id: serviceIds.preventive,
    accent: "Preventative",
    rest: "Care",
    subtitle: "Keep Your Teeth and Gums Healthy",
    paragraphs: [
      "Regular dental care helps protect your smile and find problems before they become more difficult to treat. Checkups and professional cleanings are important even when your teeth feel comfortable.",
    ],
  },
  checkup: {
    title: "What Happens During a Checkup?",
    paragraphs: [
      "We examine your teeth, gums, and mouth for signs of cavities, gum disease, and other concerns. We also check existing dental work and screen for signs of oral cancer. X-rays may be recommended when we need to see areas that are not visible during an examination.",
    ],
  },
  details: [
    {
      title: "Professional Cleanings",
      paragraphs: [
        "A professional cleaning removes plaque and tartar that brushing alone cannot remove. Keeping this buildup under control helps maintain healthy teeth and gums.",
      ],
    },
    {
      title: "Gum Health and Periodontal Treatment",
      paragraphs: [
        "Periodontal care focuses on the gums and supporting tissues around your teeth. Bleeding, swelling, or persistent bad breath may be signs that your gums need attention.",
        "If gum disease is present, a routine cleaning may not be enough. Your dentist will assess your gum health and recommend an individual treatment and maintenance plan.",
      ],
    },
    {
      title: "Care Between Visits",
      paragraphs: [
        "We provide practical advice on brushing, cleaning between your teeth, and caring for your mouth at home. Many patients benefit from visits every six months, while others need more frequent care.",
      ],
    },
  ],
} satisfies {
  intro: ServiceIntro;
  checkup: ServiceDetail;
  details: readonly ServiceDetail[];
};

export const restorative = {
  intro: {
    id: serviceIds.restorative,
    accent: "Restorative",
    rest: "Dentistry",
    subtitle: "Restore Your Oral Health, Step by Step",
    paragraphs: [
      "Restorative dentistry treats cavities, repairs damaged teeth, and replaces missing teeth. We organize treatment around your needs, beginning with urgent concerns and working toward lasting oral health.",
    ],
  },
  steps: [
    {
      title: "Relieve Pain",
      paragraphs: [
        "First, we address urgent problems, including tooth pain and discomfort.",
      ],
    },
    {
      title: "Treat Decay and Infection",
      paragraphs: [
        "Next, we treat active disease affecting the teeth and gums. This may involve removing decay and placing fillings or providing periodontal treatment for gum infection.",
      ],
    },
    {
      title: "Restore Teeth with Crowns and Bridges",
      paragraphs: [
        "We repair and protect weakened teeth and restore suitable gaps with crown and bridge work.",
      ],
    },
    {
      title: "Replace Missing Teeth",
      paragraphs: [
        "When needed, we replace missing teeth with fixed or removable options.",
      ],
    },
  ],
  treatments: [
    {
      title: "Fillings",
      paragraphs: [
        "A filling repairs a tooth after decay has been removed. It restores the affected area so the tooth can function again.",
      ],
    },
    {
      title: "Inlays and Onlays",
      paragraphs: [
        "These custom restorations repair part of a tooth. They may be suitable when the damage is too extensive for a filling but does not require a full crown.",
      ],
    },
    {
      title: "Crowns",
      paragraphs: [
        "A crown covers and supports a weakened or damaged tooth. Suitable crowns can be made and placed in one visit using CEREC technology.",
      ],
    },
    {
      title: "Bridges",
      paragraphs: [
        "A bridge replaces one or more missing teeth. It is supported by neighboring teeth or dental implants, depending on the treatment plan.",
      ],
    },
    {
      title: "Dental Implants",
      paragraphs: [
        "An implant acts as an artificial tooth root in the jaw. It can support a replacement tooth and, in some cases, a bridge or denture. We can discuss whether implants may be an option for your missing teeth.",
      ],
    },
    {
      title: "Removable Appliances",
      paragraphs: [
        "Removable replacements, such as partial or complete dentures, can restore multiple missing teeth. We will explain how to use and care for the recommended appliance.",
      ],
    },
  ],
} satisfies {
  intro: ServiceIntro;
  steps: readonly ServiceDetail[];
  treatments: readonly ServiceDetail[];
};

export const crowns = {
  intro: {
    id: serviceIds.crowns,
    accent: "Same-Day",
    rest: "Crowns",
    subtitle: "Restore and Protect Your Tooth in One Visit",
    paragraphs: [
      "A crown is a custom covering that fits over a damaged or weakened tooth. It restores the tooth’s shape and helps protect it when a filling alone cannot provide enough support.",
    ],
  },
  indication: {
    title: "When Is a Crown Recommended?",
    paragraphs: [
      "A crown may be recommended for a broken, cracked, heavily filled, or worn tooth. Your dentist will examine the tooth and explain whether a crown is the best option.",
    ],
  },
  steps: [
    {
      title: "Examination and Preparation",
      paragraphs: ["We assess the tooth and prepare it for the restoration."],
    },
    {
      title: "Digital Design",
      paragraphs: [
        "Digital images are used to design a crown that fits the tooth and works with your bite.",
      ],
    },
    {
      title: "Creating Your Crown",
      paragraphs: [
        "CEREC technology allows the crown to be made in our office during your appointment.",
      ],
    },
    {
      title: "Fitting and Placement",
      paragraphs: [
        "We check its fit, appearance, and bite before securing it in place.",
      ],
    },
  ],
  details: [
    {
      title: "The Benefits of Same-Day Treatment",
      paragraphs: [
        "For suitable cases, treatment can be completed without a temporary crown or a separate placement visit.",
        "CEREC can also be used for certain veneers, inlays, and onlays. Your dentist will explain which restoration is appropriate and whether it can be completed in one appointment.",
      ],
    },
    {
      title: "Caring for Your Crown",
      paragraphs: [
        "Continue brushing, cleaning between your teeth, and attending regular checkups. Contact us if your bite feels uncomfortable or you notice a problem with the crown.",
      ],
    },
  ],
} satisfies {
  intro: ServiceIntro;
  indication: ServiceDetail;
  steps: readonly ServiceDetail[];
  details: readonly ServiceDetail[];
};

export const cosmetic = {
  intro: {
    id: serviceIds.cosmetic,
    accent: "Cosmetic",
    rest: "Dentistry",
    subtitle: "Explore Your Options for a Natural-Looking Smile",
    paragraphs: [
      "Cosmetic dentistry improves the appearance of your teeth. It can help address chips, small gaps, discoloration, and uneven shapes while taking your overall dental health into account.",
    ],
  },
  details: [
    {
      title: "Dental Bonding",
      paragraphs: [
        "Bonding uses tooth-colored material to repair small chips or reshape a tooth. The material is carefully shaped and polished to blend with your smile.",
      ],
    },
    {
      title: "Dental Veneers",
      paragraphs: [
        "Veneers are thin coverings placed over the front of teeth. They can improve tooth color and shape and cover certain gaps. Treatment may require removing enamel, so we will explain what is involved before you decide.",
      ],
    },
    {
      title: "Dental Crowns",
      paragraphs: [
        "A crown covers a tooth to improve its appearance and provide support. It may be suitable when a tooth is too damaged or weakened for a smaller restoration.",
      ],
    },
    {
      title: "Inlays and Onlays",
      paragraphs: [
        "Inlays and onlays restore part of a damaged tooth. An inlay fits within the chewing surface, while an onlay also covers one or more raised points of the tooth. They may be appropriate when a filling is not enough but a full crown is unnecessary.",
      ],
    },
    {
      title: "Teeth Whitening",
      paragraphs: [
        "Professional whitening lightens natural teeth. You can explore our Teeth Whitening page for more information about in-office and take-home options.",
      ],
    },
    {
      title: "Planning Your Smile",
      paragraphs: [
        "We start by discussing your goals and examining your teeth and gums. We then explain suitable options, including any dental treatment needed before cosmetic work begins.",
      ],
    },
  ],
} satisfies { intro: ServiceIntro; details: readonly ServiceDetail[] };

export const smile = {
  intro: {
    id: serviceIds.smile,
    accent: "Smile",
    rest: "Transitions",
    subtitle: "Discover Snap-On Smile",
    paragraphs: [
      "Snap-On Smile is a custom-made, removable dental appliance that fits over your existing teeth. It changes the appearance of your smile without permanently attaching individual restorations to your teeth.",
    ],
  },
  uses: {
    title: "What Can It Help With?",
    paragraphs: [
      "It may cover the appearance of stains, gaps, uneven teeth, or certain spaces left by missing teeth. For some patients, it can serve as a temporary cosmetic option while they consider other treatment.",
    ],
  },
  steps: [
    {
      title: "Consultation",
      paragraphs: [
        "We examine your mouth and discuss what you would like to change.",
      ],
    },
    {
      title: "Custom Design",
      paragraphs: [
        "If the appliance is suitable, we take impressions and select its appearance with you.",
      ],
    },
    {
      title: "Fitting",
      paragraphs: [
        "Once it is ready, we check the fit and explain how to wear, remove, and clean it.",
      ],
    },
  ],
  suitability: {
    title: "Is It Right for You?",
    paragraphs: [
      "Snap-On Smile does not straighten teeth or treat cavities and gum disease. Its suitability depends on your dental health, bite, and goals.",
    ],
  },
  comparison:
    "We will help you understand how it compares with other options, such as veneers, crowns, or treatment to replace missing teeth.",
} satisfies {
  intro: ServiceIntro;
  uses: ServiceDetail;
  steps: readonly ServiceDetail[];
  suitability: ServiceDetail;
  comparison: string;
};

export const sports = {
  intro: {
    id: serviceIds.sports,
    accent: "Custom",
    rest: "Sports Guards",
    subtitle: "Protect Your Smile While You Play",
    paragraphs: [
      "A sports guard helps cushion an impact to the mouth and reduce the risk of broken teeth and injuries to the lips, tongue, and cheeks.",
      "It is useful for sports and activities where contact, collisions, or falls may occur.",
    ],
  },
  benefits: [
    "Custom guards are made by a dental professional to fit your teeth.",
    "A custom fit helps the guard stay securely and comfortably in place during activity.",
  ],
  fitting: {
    title: "Getting Your Guard",
    paragraphs: [
      "We assess your teeth and record their shape so the guard can be made for your mouth. At the fitting, we check its comfort and explain how to use it.",
    ],
  },
  care: {
    title: "Caring for Your Guard",
    paragraphs: [
      "Clean it after each use as instructed, let it dry, and store it in a ventilated case. Avoid hot water and excessive heat, which can change its shape.",
      "Bring your guard to dental visits so we can check its fit and condition. Growing children and patients whose teeth or bite have changed may need a replacement.",
    ],
  },
} satisfies {
  intro: ServiceIntro;
  benefits: readonly string[];
  fitting: ServiceDetail;
  care: ServiceDetail;
};

export const whitening = {
  intro: {
    id: serviceIds.whitening,
    accent: "Whitening",
    rest: "Teeth",
    accentLast: true,
    subtitle: "Brighten Your Natural Smile",
    paragraphs: [
      "Natural teeth can become darker or stained over time. Coffee, tea, tobacco, and other habits may contribute to discoloration.",
      "Professional whitening uses whitening gel to lighten natural teeth. We help you choose an option based on your dental health and the results you hope to achieve.",
    ],
  },
  options: [
    {
      title: "In-Office Whitening",
      paragraphs: [
        "Treatment takes place in our office with guidance from the dental team. We explain the procedure and what results you can reasonably expect.",
      ],
    },
    {
      title: "Take-Home Whitening with Custom Trays",
      paragraphs: [
        "Custom upper and lower trays fit over your teeth and hold whitening gel in place. You use them at home according to our instructions.",
        "Our take-home options include Opalescence whitening kits. We will explain how much gel to use, how long to wear the trays, and how to clean and store them.",
      ],
    },
  ],
  steps: [
    {
      title: "Before Treatment",
      paragraphs: [
        "We examine your teeth and gums and identify any concerns that need attention before whitening.",
        "Crowns, veneers, and fillings do not lighten like natural teeth. We take existing dental work into account when discussing the likely result.",
      ],
    },
    {
      title: "Results and Sensitivity",
      paragraphs: [
        "Results vary depending on your starting tooth color and the type of discoloration. Temporary sensitivity or gum irritation can occur. Contact us if you experience discomfort so we can advise you.",
      ],
    },
    {
      title: "Maintaining Your Results",
      paragraphs: [
        "Good home care, regular cleanings, and reducing staining habits can help maintain your brighter smile. Use additional whitening only as recommended by your dental team.",
      ],
    },
  ],
} satisfies {
  intro: ServiceIntro;
  options: readonly ServiceDetail[];
  steps: readonly ServiceDetail[];
};

export const serviceOverview = [
  preventive.intro,
  restorative.intro,
  crowns.intro,
  cosmetic.intro,
  smile.intro,
  sports.intro,
  whitening.intro,
] satisfies readonly ServiceIntro[];
