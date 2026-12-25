import type { BusinessDetails } from "../types";
import { safeExternalUrl } from "../urls.mjs";
import { verifiedSocialLinks } from "../../config/seo";

const VERIFIED_OFSTED_URN = "2821197";
const VERIFIED_OFSTED_URL = "https://reports.ofsted.gov.uk/provider/54/2821197";

export function buildBusinessSchema(businessDetails: BusinessDetails, siteUrl: string) {
  const url = siteUrl.replace(/\/$/, "");
  const rawUrn = businessDetails.ofstedUrn?.trim();
  const ofstedUrn =
    rawUrn && !/add later|tbd|todo|placeholder/i.test(rawUrn)
      ? rawUrn
      : VERIFIED_OFSTED_URN;
  const ofstedRecordUrl =
    safeExternalUrl(businessDetails.ofstedRecordUrl) ?? VERIFIED_OFSTED_URL;
  return {
    "@type": "ChildCare",
    "@id": `${url}/#childcare`,
    "name": businessDetails.organizationName,
    "legalName": businessDetails.legalName,
    "url": `${url}/`,
    "description": businessDetails.footerBusinessCopy,
    "logo": {
      "@type": "ImageObject",
      "url": `${url}/assets/logo.png`
    },
    "telephone": businessDetails.primaryPhone?.number,
    "email": businessDetails.publicEmail,
    "address": {
      "@type": "PostalAddress",
      "streetAddress": `${businessDetails.address?.line1}${businessDetails.address?.line2 ? ', ' + businessDetails.address.line2 : ''}`,
      "addressLocality": businessDetails.address?.city,
      "postalCode": businessDetails.address?.postcode,
      "addressCountry": "GB"
    },
    ...(businessDetails.latitude && businessDetails.longitude ? {
      "geo": {
        "@type": "GeoCoordinates",
        "latitude": businessDetails.latitude,
        "longitude": businessDetails.longitude
      }
    } : {}),
    ...(businessDetails.openingTime && businessDetails.closingTime ? {
      "openingHoursSpecification": [
        {
          "@type": "OpeningHoursSpecification",
          "dayOfWeek": [
            "https://schema.org/Monday",
            "https://schema.org/Tuesday",
            "https://schema.org/Wednesday",
            "https://schema.org/Thursday",
            "https://schema.org/Friday"
          ],
          "opens": businessDetails.openingTime,
          "closes": businessDetails.closingTime
        }
      ]
    } : {}),
    "sameAs": [
      safeExternalUrl(businessDetails.social?.facebookUrl) ?? verifiedSocialLinks.facebookUrl,
      safeExternalUrl(businessDetails.social?.instagramUrl) ?? verifiedSocialLinks.instagramUrl,
      ofstedRecordUrl
    ].filter(Boolean),
    "identifier": {
      "@type": "PropertyValue",
      "name": "Ofsted URN",
      "value": ofstedUrn
    },
    ...(businessDetails.address?.mapUrl ? { "hasMap": businessDetails.address.mapUrl } : {}),
    ...(businessDetails.approvedAreaServed && businessDetails.approvedAreaServed.length > 0 ? {
      "areaServed": businessDetails.approvedAreaServed.map(area => ({
        "@type": "Place",
        "name": area
      }))
    } : {})
  };
}
