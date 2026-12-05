import type { ImageMetadata } from "astro";
import cosmeticGuide from "../assets/images/service-cosmetic-shade-guide.jpg";
import cosmeticMatch from "../assets/images/service-cosmetic-tooth-shade.jpg";
import crownModel from "../assets/images/service-crowns-restoration.jpg";
import crownTreatment from "../assets/images/service-crowns-treatment.jpg";
import preventiveModel from "../assets/images/service-preventive-model.jpg";
import preventiveSmile from "../assets/images/service-preventive-smile.jpg";
import transitionalTeeth from "../assets/images/service-smile-aligner.jpg";
import transitionalSmile from "../assets/images/service-smile-result.jpg";
import clearGuard from "../assets/images/service-sports-clear-guard.jpg";
import sportsGuard from "../assets/images/service-sports-mouthguard.jpg";
import whiteningExam from "../assets/images/service-whitening-exam.jpg";
import whiteningKit from "../assets/images/service-whitening-kit.png";

import { serviceIds, type ServiceId } from "./services";

type ServiceImage = { src: ImageMetadata; alt: string };

export interface ServicePreview {
  title: string;
  id: ServiceId;
  description: string;
  images: readonly [ServiceImage, ServiceImage];
}

// Home design copy and imagery. Clinic publication approval is pending.
export const servicePreviews = [
  {
    id: serviceIds.preventive,
    title: "Preventative Care",
    description:
      "Preventative Dentistry provides a series of screenings and cleanings to help avoid future dental decay.",
    images: [
      {
        src: preventiveModel,
        alt: "Illustration of water rinsing a row of teeth",
      },
      {
        src: preventiveSmile,
        alt: "A person smiling with their hands framing their mouth",
      },
    ],
  },
  {
    id: serviceIds.cosmetic,
    title: "Cosmetic Dentistry",
    description:
      "Cosmetic Dentistry includes various treatments that improve the overall aesthetic of your mouth.",
    images: [
      {
        src: cosmeticMatch,
        alt: "A single tooth shade sample held next to a smile",
      },
      {
        src: cosmeticGuide,
        alt: "A fan of tooth shade samples held next to a smile",
      },
    ],
  },
  {
    id: serviceIds.crowns,
    title: "Same day crowns",
    description:
      "Same-day crowns restore damage teeth in just one visit. Your custom crown looks natural and protects your tooth without a temporary crown or a second appointment.",
    images: [
      {
        src: crownModel,
        alt: "Illustration of a crown positioned above a prepared tooth",
      },
      {
        src: crownTreatment,
        alt: "A dental professional treating a patient in a dental chair",
      },
    ],
  },
  {
    id: serviceIds.smile,
    title: "Smile transitions",
    description:
      "A transitional smile is a temporary set of teeth that helps you smile with confidence while your mouth health and your permanent teeth are being prepared.",
    images: [
      {
        src: transitionalTeeth,
        alt: "A person holding a removable set of teeth in front of their mouth",
      },
      { src: transitionalSmile, alt: "Close-up of a smiling mouth" },
    ],
  },
  {
    id: serviceIds.sports,
    title: "Sports Guard",
    description:
      "A sports guard is a custom mouthguard that helps protect your teeth and gums during sports. It fits comfortably and helps reduce the risk of dental injuries.",
    images: [
      {
        src: sportsGuard,
        alt: "A gloved hand holding a blue and white mouthguard beside a football",
      },
      { src: clearGuard, alt: "A clear mouthguard on a round display stand" },
    ],
  },
  {
    id: serviceIds.whitening,
    title: "Teeth whitening",
    description:
      "Teeth whitening helps remove stains and brighten your smile. Our professional treatments help your teeth look whiter and fresher.",
    images: [
      {
        src: whiteningKit,
        alt: "Whitening kit packaging, trays and gel pictured below a smile",
      },
      { src: whiteningExam, alt: "A dental mirror held beside a smile" },
    ],
  },
] satisfies readonly ServicePreview[];
