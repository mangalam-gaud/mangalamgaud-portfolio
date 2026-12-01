"use client";

import { useEffect } from "react";
import { profile, siteUrl, faqItems } from "@/data.js";
import { buildMeta, isKnownPath } from "@/lib/meta.js";

export function SEOHead({ pathname }) {
  const { title, desc, type, image, imageWidth, imageHeight } = buildMeta(pathname);
  const isKnownRoute = isKnownPath(pathname);

  const personEntity = {
    "@context": "https://schema.org",
    "@type": "Person",
    "@id": `${siteUrl}/#person`,
    name: "Mangalam Rajkeshkar Gaud",
    alternateName: ["Mangalam Gaud", "मंगलम गौड़"],
    url: siteUrl,
    image: {
      "@type": "ImageObject",
      url: `${siteUrl}/mangalam-gaud.webp`,
      width: 600,
      height: 600,
    },
    sameAs: [profile.github, profile.linkedin, profile.youtube, profile.instagram, profile.x],
    jobTitle: "Software Engineer & Security Researcher",
    address: {
      "@type": "PostalAddress",
      addressLocality: "Mumbai",
      addressRegion: "Maharashtra",
      addressCountry: "IN",
    },
    alumniOf: {
      "@type": "CollegeOrUniversity",
      name: "K.E.S. Shroff College",
    },
    knowsAbout: [
      "Java", "Python", "C", "C++", "JavaScript", "SQL",
      "React", "Node.js", "Express.js", "PostgreSQL", "Redis",
      "AWS", "Linux", "ESP32", "LoRa", "Cybersecurity",
    ],
  };

  const schemaGraph = [
    personEntity,
    {
      "@context": "https://schema.org",
      "@type": type,
      name: title,
      description: desc,
      url: `${siteUrl}${pathname}`,
      image: `${siteUrl}/mangalam-gaud.webp`,
      primaryImageOfPage: image,
      mainEntity: { "@id": `${siteUrl}/#person` },
      author: { "@id": `${siteUrl}/#person` },
    },
  ];

  if (pathname === "/" || pathname === "/about") {
    schemaGraph.push({
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: faqItems.map((item) => ({
        "@type": "Question",
        name: item.q,
        acceptedAnswer: {
          "@type": "Answer",
          text: item.a,
        },
      })),
    });
  }

  const jsonLd = JSON.stringify(schemaGraph.length === 1 ? schemaGraph[0] : schemaGraph);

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
    setMeta("og:url", `${siteUrl}${pathname}`, "property");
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
    canonical.href = `${siteUrl}${pathname === "/" ? "/" : pathname}`;

    let script = document.querySelector('script[type="application/ld+json"]');
    if (!script) {
      script = document.createElement("script");
      script.setAttribute("type", "application/ld+json");
      document.head.appendChild(script);
    }
    script.textContent = jsonLd;
  }, [pathname, title, desc, image, imageWidth, imageHeight, jsonLd, isKnownRoute]);

  return null;
}
