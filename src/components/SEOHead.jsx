"use client";

import { useEffect } from "react";
import { profile, siteUrl } from "@/data.js";
import { buildMeta, isKnownPath } from "@/lib/meta.js";

export function SEOHead({ pathname }) {
  const normalizedPath = pathname === "/" ? "/" : pathname.replace(/\/+$/, "") || "/";
  const canonicalUrl = `${siteUrl}${normalizedPath}`;
  const { title, desc, type, image, imageWidth, imageHeight } = buildMeta(normalizedPath);
  const isKnownRoute = isKnownPath(normalizedPath);

  const personEntity = {
    "@context": "https://schema.org",
    "@type": "Person",
    "@id": `${siteUrl}/#person`,
    name: "Mangalam Rajkeshkar Gaud",
    alternateName: [
      "Mangalam Gaud",
      "Manglam Gaud",
      "Mangalam Goud",
      "Mangalam Gond",
      "Mangalam Kandivali",
      "Mangalam Gaud Mumbai",
      "mangalam gaud kaun hai",
      "mangalam gaud ke bare me",
      "मंगलम गौड़",
      "मंगलम राजकेश्कर गौड़",
      "मंगलम गौड",
      "मंगलम राजकेशकर गौड",
    ],
    url: siteUrl,
    image: {
      "@type": "ImageObject",
      "@id": `${siteUrl}/#portrait`,
      url: `${siteUrl}/mangalam-gaud.webp`,
      contentUrl: `${siteUrl}/mangalam-gaud.webp`,
      encodingFormat: "image/webp",
      width: 600,
      height: 600,
      name: "Mangalam Rajkeshkar Gaud — Portrait",
      caption:
        "Mangalam Rajkeshkar Gaud (Manglam Gaud) — B.Sc. IT Systems & Security Engineer at K.E.S. Shroff College, Kandivali East, Mumbai",
      representativeOfPage: true,
      creator: { "@id": `${siteUrl}/#person` },
    },
    sameAs: [profile.github, profile.linkedin, profile.youtube, profile.instagram, profile.x],
    jobTitle: "Software Engineer & Security Researcher",
    address: {
      "@type": "PostalAddress",
      addressLocality: "Kandivali East, Mumbai",
      addressRegion: "Maharashtra",
      addressCountry: "IN",
    },
    alumniOf: {
      "@type": "CollegeOrUniversity",
      name: "K.E.S. Shroff College",
      alternateName: "KES Shroff College",
    },
    knowsAbout: [
      "Java", "Python", "C", "C++", "JavaScript", "SQL",
      "React", "Node.js", "Express.js", "PostgreSQL", "Redis",
      "AWS", "Linux", "ESP32", "LoRa", "Cybersecurity",
    ],
  };

  const isPersonRoute = ["/", "/about", "/contact", "/resume"].includes(normalizedPath);

  const schemaGraph = [
    personEntity,
    {
      "@context": "https://schema.org",
      "@type": type,
      name: title,
      description: desc,
      url: canonicalUrl,
      image: `${siteUrl}/mangalam-gaud.webp`,
      primaryImageOfPage: isPersonRoute ? { "@id": `${siteUrl}/#portrait` } : image,
      mainEntity: { "@id": `${siteUrl}/#person` },
      author: { "@id": `${siteUrl}/#person` },
    },
  ];

  const jsonLd = JSON.stringify(schemaGraph);

  useEffect(() => {
    document.title = title;

    const setMeta = (name, content, attr = "name") => {
      let el = document.querySelector(`meta[${attr}="${name}"]`);
      if (!el) {
        el = document.createElement("meta");
        el.setAttribute(attr, name);
        document.head.appendChild(el);
      }
      el.setAttribute("content", content);
    };

    setMeta("description", desc);
    setMeta("author", "Mangalam Rajkeshkar Gaud");
    setMeta("theme-color", "#f2efe9");
    setMeta("robots", isKnownRoute ? "index,follow" : "noindex,follow");
    setMeta("og:type", "website", "property");
    setMeta("og:site_name", "Mangalam Gaud", "property");
    setMeta("og:url", canonicalUrl, "property");
    setMeta("og:title", title, "property");
    setMeta("og:description", desc, "property");
    setMeta("og:image", image, "property");
    setMeta("og:image:width", String(imageWidth), "property");
    setMeta("og:image:height", String(imageHeight), "property");
    setMeta("og:image:alt", `${profile.name} — ${profile.title}`, "property");
    setMeta("twitter:card", "summary_large_image");
    setMeta("twitter:title", title);
    setMeta("twitter:description", desc);
    setMeta("twitter:image", image);
    setMeta("twitter:image:alt", `${profile.name} — ${profile.title}`);

    let canonical = document.querySelector('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement("link");
      canonical.rel = "canonical";
      document.head.appendChild(canonical);
    }
    canonical.href = canonicalUrl;

    let script = document.querySelector('script[type="application/ld+json"]');
    if (!script) {
      script = document.createElement("script");
      script.setAttribute("type", "application/ld+json");
      document.head.appendChild(script);
    }
    script.textContent = jsonLd;
  }, [canonicalUrl, title, desc, image, imageWidth, imageHeight, jsonLd, isKnownRoute]);

  return null;
}
