# Figurlogik – träna inför Mensatestet

Interaktiv kurs på svenska: tio moduler, obegränsad träning, övningsprov på tid, fyraveckorsplan och Python-uppgifter.

## Publicera på GitHub Pages

1. Skapa ett nytt publikt repo, till exempel `Figurlogik`.
2. Välj **Add file > Upload files** och ladda upp alla filer i mappen direkt i repots rot.
3. Gå till **Settings > Pages**, välj **Deploy from a branch**, `main` och `/ (root)`. Spara.
4. Efter någon minut finns kursen på `https://<användarnamn>.github.io/Figurlogik/`.

Öppna adressen i mobilen och välj **Lägg till på hemskärmen** för att installera kursen som app. Allt utom Python-uppgifterna fungerar utan nät efter första besöket.

## Filer

- `gen.js` skapar uppgifterna och kontrollerar att svaret är entydigt
- `content.js` innehåller texter, quiz, plan och Python-uppgifter
- `lab.js` innehåller labbarna
- `app.js` innehåller sidor, träning och prov
- `sw.js` gör kursen tillgänglig utan nät. Höj versionsnumret när du ändrar något.

Kursen är fristående från Mensa. Alla uppgifter är egna.
