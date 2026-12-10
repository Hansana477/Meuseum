import { Metadata } from "next";
import { getMuseumById } from "@/lib/supabase/service";
import { MuseumClientContainer } from "@/components/museum/MuseumClientContainer";

interface MuseumPageProps {
  params: {
    id: string;
  };
}

// Generate privacy metadata to prevent search engine indexing of personal galleries
export async function generateMetadata({
  params,
}: MuseumPageProps): Promise<Metadata> {
  const museum = await getMuseumById(params.id);

  if (!museum) {
    return {
      title: "Exhibition Not Found | Virtual Museum",
      robots: {
        index: false,
        follow: false,
      },
    };
  }

  return {
    title: `${museum.recipient_name}'s Museum | ${museum.museum_title}`,
    description: `A personalized 3D virtual art exhibition created for ${museum.recipient_name}.`,
    robots: {
      index: false,
      follow: false,
      nocache: true,
      googleBot: {
        index: false,
        follow: false,
      },
    },
  };
}

export default async function MuseumPage({ params }: MuseumPageProps) {
  const museum = await getMuseumById(params.id);

  return (
    <MuseumClientContainer
      initialMuseum={museum}
      museumId={params.id}
    />
  );
}

