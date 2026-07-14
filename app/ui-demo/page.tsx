import Alert from "@/components/ui/alert";
import Button from "@/components/ui/button";
import Card from "@/components/ui/card";

export default function UIPage() {
  return (
    <div className="max-w-2xl mx-auto p-8 space-y-6">
      <h1 className="text-2xl font-bold text-gray-900">
        Librairie UI — Documentation
      </h1>

      {/* ── CARD ── */}
      <section className="space-y-3">
        <h2 className="text-lg font-semibold text-gray-700">Card</h2>

        <Card
          header={<h3 className="font-bold">Titre de la carte</h3>}
          footer={
            <div className="flex justify-end gap-2">
              {/* isLoading désactive automatiquement le bouton */}
              <Button label="Confirmer" variant="primary" isLoading />
              <Button label="Annuler" variant="danger" size="sm" />
            </div>
          }
        >
          <p className="text-gray-600">
            {"Corps de la carte avec n'importe quel contenu."}
          </p>
        </Card>

        <Card variant="elevated">
          <p className="text-gray-600">
            Carte avec ombre, sans header ni footer.
          </p>
        </Card>
      </section>

      {/* ── BUTTONS ── */}
      <section className="space-y-3">
        <h2 className="text-lg font-semibold text-gray-700">Buttons</h2>
        <div className="flex flex-wrap gap-2">
          <Button label="Primary" variant="primary" />
          <Button label="Secondary" variant="secondary" />
          <Button label="Danger" variant="danger" />
          <Button label="Ghost" variant="ghost" />
          <Button label="Chargement" variant="primary" isLoading />
          <Button label="Désactivé" variant="primary" disabled />
        </div>
        <div className="flex items-center gap-2">
          <Button label="Small" variant="primary" size="sm" />
          <Button label="Medium" variant="primary" size="md" />
          <Button label="Large" variant="primary" size="lg" />
        </div>
      </section>

      {/* ── ALERTS ── */}
      <section className="space-y-3">
        <h2 className="text-lg font-semibold text-gray-700">Alerts</h2>

        <Alert variant="info">
          <Alert.Title>Information</Alert.Title>
          <Alert.Description>Une mise à jour est disponible.</Alert.Description>
        </Alert>

        <Alert variant="success">
          <Alert.Title>Succès</Alert.Title>
          <Alert.Description>
            Les données ont été sauvegardées.
          </Alert.Description>
        </Alert>

        <Alert variant="error">
          <Alert.Title>Une erreur est survenue.</Alert.Title>
        </Alert>

        <Alert variant="warning">
          <Alert.Description>
            Votre session expire dans 5 minutes.
          </Alert.Description>
        </Alert>
      </section>
    </div>
  );
}
