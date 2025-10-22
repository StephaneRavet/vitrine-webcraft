import Footer from "@/app/footer";
import Header from "@/app/header";

export default function FormationTypescriptPage({
  params,
}: {
  params: { link: string };
}) {
  return (
    <div>
      <Header />
      <main className="p-8">
        <h1 className="text-center font-bold mb-4 text-gray-400">
          Le contenue de la formation typescript sera bientot disponible!
        </h1>
      </main>
      <Footer />
    </div>
  );
}
