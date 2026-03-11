import React from 'react';

const Datenschutz: React.FC = () => {
  return (
    <main className="py-20 px-6 md:px-12 bg-gray-50 min-h-screen">
      <div className="max-w-4xl mx-auto bg-white p-8 md:p-12 rounded-2xl shadow-sm border border-gray-100">
        <h1 className="text-3xl md:text-4xl font-bold text-navy-900 mb-8">Datenschutzerklärung</h1>
        
        <section className="mb-8">
          <h2 className="text-xl font-bold text-navy-900 mb-4">1. Datenschutz auf einen Blick</h2>
          <h3 className="text-lg font-semibold text-navy-900 mb-2">Allgemeine Hinweise</h3>
          <p className="text-gray-600 leading-relaxed mb-4">
            Die folgenden Hinweise geben einen einfachen Überblick darüber, was mit Ihren personenbezogenen Daten passiert, wenn Sie diese Website besuchen. Personenbezogene Daten sind alle Daten, mit denen Sie persönlich identifiziert werden können.
          </p>
          <h3 className="text-lg font-semibold text-navy-900 mb-2">Datenerfassung auf dieser Website</h3>
          <p className="text-gray-600 leading-relaxed">
            <strong>Wer ist verantwortlich für die Datenerfassung auf dieser Website?</strong><br />
            Die Datenverarbeitung auf dieser Website erfolgt durch den Websitebetreiber. Dessen Kontaktdaten können Sie dem Impressum dieser Website entnehmen.
          </p>
        </section>

        <section className="mb-8">
          <h2 className="text-xl font-bold text-navy-900 mb-4">2. Hosting</h2>
          <p className="text-gray-600 leading-relaxed mb-4">
            Wir hosten die Inhalte unserer Website bei folgendem Anbieter:
          </p>
          <p className="text-gray-600 leading-relaxed">
            <strong>Netcup</strong><br />
            netcup GmbH, Daimlerstraße 25, 76185 Karlsruhe, Deutschland.<br />
            Details entnehmen Sie der Datenschutzerklärung von netcup: <a href="https://www.netcup.de/kontakt/datenschutzerklaerung.php" target="_blank" rel="noopener noreferrer" className="text-petrol-600 hover:underline">https://www.netcup.de/kontakt/datenschutzerklaerung.php</a>.
          </p>
        </section>

        <section className="mb-8">
          <h2 className="text-xl font-bold text-navy-900 mb-4">3. Allgemeine Hinweise und Pflichtinformationen</h2>
          <h3 className="text-lg font-semibold text-navy-900 mb-2">Datenschutz</h3>
          <p className="text-gray-600 leading-relaxed mb-4">
            Die Betreiber dieser Seiten nehmen den Schutz Ihrer persönlichen Daten sehr ernst. Wir behandeln Ihre personenbezogenen Daten vertraulich und entsprechend den gesetzlichen Datenschutzvorschriften sowie dieser Datenschutzerklärung.
          </p>
          <h3 className="text-lg font-semibold text-navy-900 mb-2">Hinweis zur verantwortlichen Stelle</h3>
          <p className="text-gray-600 leading-relaxed">
            Die verantwortliche Stelle für die Datenverarbeitung auf dieser Website ist:<br /><br />
            Konstantin Valasis<br />
            Musterstraße 123<br />
            70173 Stuttgart<br />
            Telefon: 0134 5554445<br />
            E-Mail: hallo@regio-digital.de
          </p>
        </section>

        <section className="mb-8">
          <h2 className="text-xl font-bold text-navy-900 mb-4">4. Datenerfassung auf dieser Website</h2>
          <h3 className="text-lg font-semibold text-navy-900 mb-2">Kontaktformular</h3>
          <p className="text-gray-600 leading-relaxed">
            Wenn Sie uns per Kontaktformular Anfragen zukommen lassen, werden Ihre Angaben aus dem Anfrageformular inklusive der von Ihnen dort angegebenen Kontaktdaten zwecks Bearbeitung der Anfrage und für den Fall von Anschlussfragen bei uns gespeichert. Diese Daten geben wir nicht ohne Ihre Einwilligung weiter.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-bold text-navy-900 mb-4">5. Plugins und Tools</h2>
          <h3 className="text-lg font-semibold text-navy-900 mb-2">Google Fonts</h3>
          <p className="text-gray-600 leading-relaxed">
            Diese Seite nutzt zur einheitlichen Darstellung von Schriftarten sogenannte Google Fonts. Diese werden lokal auf unserem Server eingebunden, sodass keine Verbindung zu Servern von Google hergestellt wird.
          </p>
        </section>
      </div>
    </main>
  );
};

export default Datenschutz;
