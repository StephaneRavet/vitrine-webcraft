import Footer from "@/app/footer";
import Header from "@/app/header";

export default function FormationReactPage({
  params,
}: {
  params: { link: string };
}) {
  return (
    <div>
      <Header />
      <main className="p-8">
        <h1 className="text-center font-bold mb-4 text-gray-400">
          Le contenue de la formation react sera bientot disponible!
        </h1>
      </main>
      <Footer />
    </div>
  );
}
