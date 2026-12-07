/**
 * Arts section content component
 * Used in: Portfolio modal for Arts section
 */
import * as React from "react";
import { Palette } from "lucide-react";
import { ProjectCard } from "~/features/shared/components/ProjectCard";
import { ScrollArea } from "~/features/shared/components/ui/scroll-area";
import reverie1Image from "~/assets/images/projects/reverie_1.webp";
import reverie2Image from "~/assets/images/projects/reverie_2.webp";
import reverie3Image from "~/assets/images/projects/reverie_3.webp";
import reverie4BreakdownImage from "~/assets/images/projects/reverie_4_breakdown.webp";
import reverie5WireframeImage from "~/assets/images/projects/reverie_5_wireframe.webp";
import steampunkCityPlazaImage from "~/assets/images/projects/steampunk_city_plaza.webp";
import steampunkCityStreetsImage from "~/assets/images/projects/steampunk_city_streets.webp";
import steampunkCityFactoryImage from "~/assets/images/projects/steampunk_city_factory.webp";
import library1Image from "~/assets/images/projects/3DVis_Library_1.webp";
import library2Image from "~/assets/images/projects/3DVis_Library_2.webp";
import libraryWireframe1Image from "~/assets/images/projects/3DVis_Library_Wireframe_1.webp";
import libraryWireframe2Image from "~/assets/images/projects/3DVis_Library_Wireframe_2.webp";

export function ArtsContent() {
  const artworks = [
    {
      title: "Reverie - 3D Cinematic",
      description:
        "A 3D cinematic that drifts through a contemporary cityscape overtaken by nature and time, built to convey hyperfixation through a focus on the smaller details. Camerawork and framing make material detail itself the subject, constructing an often incomplete sense of nostalgia and tranquillity rather than relying on environmental storytelling.",
      details:
        "It treats hyperfixation not as an uncontrollable instinct but as something that can be intentionally directed, even within artificial spaces that hold no such feeling on their own. Built in Maya and UE5, Reverie is a piece I've wanted to make for a long time, and one I hope lets others feel that ethereal sensation from a similar perspective. Selected for exhibition at UNSW's The Annual 2026. Please contact me for the full cinematic! :)",
      attribution:
        "Vehicles, foliage and select tileable materials sourced under Fab/Quixel license; all other assets and textures self-authored.",
      images: [
        {
          src: reverie1Image,
          alt: "Reverie 3D cinematic Scene 2",
        },
        {
          src: reverie2Image,
          alt: "Reverie 3D cinematic Scene 5",
        },
        {
          src: reverie3Image,
          alt: "Reverie 3D cinematic Scene 8",
        },
        {
          src: reverie4BreakdownImage,
          caption: "Custom Asset Kit Breakdown",
          alt: "Reverie Asset Kit Breakdown",
        },
        {
          src: reverie5WireframeImage,
          caption: "Maya Low-poly Wireframes",
          alt: "Reverie Maya Low-poly Wireframes",
        },
      ],
      technologies: ["Maya", "Substance Painter", "Unreal Engine", "Premiere Pro"],
      links: [],
    },
    {
      title: "Steampunk Cityscape Environment",
      description:
        "A steampunk cityscape environment combining Victorian-era aesthetics with retro-futuristic steam-powered technology. The playable Unity map features a central winding street through a multi-story city with overhanging bridges and mechanical infrastructure, set at night with soft amber lighting guiding players toward a memorial plaza.",
      attribution: "Foliage sourced under Fab license.",
      images: [
        {
          src: steampunkCityPlazaImage,
          caption: "Plaza with animated globe showcasing the central memorial area",
          alt: "Steampunk Cityscape Plaza",
        },
        {
          src: steampunkCityStreetsImage,
          caption: "Winding streets through the multi-story steampunk city",
          alt: "Steampunk Cityscape Streets",
        },
        {
          src: steampunkCityFactoryImage,
          caption: "Factory district with mechanical infrastructure and steam-powered technology",
          alt: "Steampunk Cityscape Factory",
        },
      ],
      technologies: ["Maya", "Substance Painter", "Unity"],
      links: [],
    },
    {
      title: "Antique Library Environment",
      description:
        "A fully custom-modeled antique library room inspired by Gothic Revival and traditional European architecture. Set at a quiet 1800s-Europe sunset, books and materials lie strewn across tables, with rich wooden textures and yellow-hued lighting evoking warm, peaceful solitude.",
      images: [
        {
          src: library1Image,
          alt: "Antique Library Environment Render 1",
        },
        {
          src: library2Image,
          alt: "Antique Library Environment Render 2",
        },
        {
          src: libraryWireframe1Image,
          alt: "Antique Library Environment Wireframe 1",
        },
        {
          src: libraryWireframe2Image,
          alt: "Antique Library Environment Wireframe 2",
        },
      ],
      technologies: ["Maya", "Photoshop"],
      links: [],
    },
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center gap-2 justify-center">
        <h2
          className="text-2xl font-semibold mb-1"
          style={{
            color: "var(--foreground)",
            fontFamily: "var(--font-mono)",
            textShadow:
              "2px 2px 0px color-mix(in srgb, var(--primary) 50%, transparent)",
          }}
        >
          my artworks
        </h2>
        <Palette className="size-7 mb-2 ml-2 text-primary" />
      </div>

      {/* Artworks List */}
      <ScrollArea className="h-[60vh] md:h-[500px] w-full">
        <div className="space-y-2 pr-4">
          {artworks.map((artwork) => (
            <ProjectCard key={artwork.title} {...artwork} />
          ))}
        </div>
      </ScrollArea>
    </div>
  );
}

